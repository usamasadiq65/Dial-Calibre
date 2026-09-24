import "server-only"
import { headers as nextHeaders } from "next/headers"

interface AccountSecurityProfile {
  consecutiveFailures: number
  lockoutCountIn24h: number
  flappingCycleCount: number
  lastFailureAt: number
  lockedUntil?: number
  dailyFailureTimestamps: number[]
}

interface IpVelocityRecord {
  failedAttempts: number[]
  quarantinedUntil?: number
}

interface PasswordResetRecord {
  timestamps: number[]
}

const IS_PROD = process.env.NODE_ENV === "production"

// Production vs Development thresholds
export const LOGIN_CONFIG = {
  maxAttempts: IS_PROD ? 5 : 20,
  attemptWindowMs: IS_PROD ? 15 * 60 * 1000 : 5 * 60 * 1000,
  maxDailyFailures: IS_PROD ? 15 : 50,
  dailyWindowMs: 24 * 60 * 60 * 1000, // 24 hours
}

export const IP_VELOCITY_CONFIG = {
  maxFailuresPerHour: IS_PROD ? 25 : 100,
  windowMs: 60 * 60 * 1000, // 1 hour
  quarantineMs: IS_PROD ? 60 * 60 * 1000 : 2 * 60 * 1000, // 1 hour in prod, 2 mins in dev
}

export const RESET_CONFIG = {
  maxRequests: IS_PROD ? 3 : 10,
  windowMs: 10 * 60 * 1000, // 10 minutes
}

// In-memory sliding window stores
const accountProfileMap = new Map<string, AccountSecurityProfile>()
const ipVelocityMap = new Map<string, IpVelocityRecord>()
const passwordResetMap = new Map<string, PasswordResetRecord>()

export function getEscalatedLockoutDurationMs(lockoutCount: number): number {
  if (!IS_PROD) {
    if (lockoutCount <= 1) return 60 * 1000 // 1 min in dev
    if (lockoutCount === 2) return 2 * 60 * 1000 // 2 mins
    return 5 * 60 * 1000 // 5 mins
  }
  if (lockoutCount <= 1) return 15 * 60 * 1000 // 15 mins in prod
  if (lockoutCount === 2) return 60 * 60 * 1000 // 1 hour in prod
  return 24 * 60 * 60 * 1000 // 24 hours in prod
}

// Periodic garbage collection
if (typeof setInterval !== "undefined") {
  const cleanupTimer = setInterval(() => {
    const now = Date.now()

    accountProfileMap.forEach((profile, key) => {
      // Filter daily timestamps older than 24h
      profile.dailyFailureTimestamps = profile.dailyFailureTimestamps.filter(
        (ts: number) => now - ts < LOGIN_CONFIG.dailyWindowMs
      )
      if (
        profile.dailyFailureTimestamps.length === 0 &&
        (!profile.lockedUntil || profile.lockedUntil < now) &&
        now - profile.lastFailureAt > LOGIN_CONFIG.attemptWindowMs
      ) {
        accountProfileMap.delete(key)
      }
    })

    ipVelocityMap.forEach((record, ip) => {
      record.failedAttempts = record.failedAttempts.filter(
        (ts: number) => now - ts < IP_VELOCITY_CONFIG.windowMs
      )
      if (
        record.failedAttempts.length === 0 &&
        (!record.quarantinedUntil || record.quarantinedUntil < now)
      ) {
        ipVelocityMap.delete(ip)
      }
    })

    passwordResetMap.forEach((record, key) => {
      record.timestamps = record.timestamps.filter((ts: number) => now - ts < RESET_CONFIG.windowMs)
      if (record.timestamps.length === 0) {
        passwordResetMap.delete(key)
      }
    })
  }, 10 * 60 * 1000)

  if (cleanupTimer.unref) {
    cleanupTimer.unref()
  }
}

/**
 * Extracts normalized client IP address from Next.js request headers.
 */
export async function getAuthClientIp(): Promise<string> {
  try {
    const h = await nextHeaders()
    const forwarded = h.get("x-forwarded-for")
    if (forwarded) {
      return forwarded.split(",")[0].trim()
    }
    const realIp = h.get("x-real-ip")
    if (realIp) {
      return realIp.trim()
    }
    return "127.0.0.1"
  } catch {
    return "127.0.0.1"
  }
}

function getLoginKey(ip: string, email: string): string {
  return `${ip}:${email.trim().toLowerCase()}`
}

/**
 * Checks whether the client IP or account is currently locked out or quarantined.
 */
export function checkLoginLockout(ip: string, email: string): {
  isLocked: boolean
  message?: string
} {
  const now = Date.now()

  // 1. Check Global IP Quarantine
  const ipRecord = ipVelocityMap.get(ip)
  if (ipRecord?.quarantinedUntil && ipRecord.quarantinedUntil > now) {
    const remainingMins = Math.ceil((ipRecord.quarantinedUntil - now) / 60000)
    return {
      isLocked: true,
      message: `Too many authentication attempts from this network. Access is temporarily restricted for ${remainingMins} minute${remainingMins > 1 ? "s" : ""}. Please try again later.`,
    }
  }

  // 2. Check Account Security Profile
  const key = getLoginKey(ip, email)
  const profile = accountProfileMap.get(key)
  if (!profile) return { isLocked: false }

  if (profile.lockedUntil && profile.lockedUntil > now) {
    const remainingMins = Math.ceil((profile.lockedUntil - now) / 60000)
    return {
      isLocked: true,
      message: `Too many failed login attempts. For security reasons, your account is temporarily locked for ${remainingMins} minute${remainingMins > 1 ? "s" : ""}. Please try again later or reset your password.`,
    }
  }

  if (profile.lockedUntil && profile.lockedUntil <= now) {
    profile.lockedUntil = undefined
  }

  return { isLocked: false }
}

/**
 * Records a failed login attempt with multi-tier checks:
 * 1. Global IP velocity limit across all accounts.
 * 2. Cumulative 24-hour daily failure budget (prevents counter-reset flapping).
 * 3. Escalating lockout penalty (15m -> 1h -> 24h).
 */
export function recordFailedLogin(ip: string, email: string): {
  isLocked: boolean
  message: string
  remainingAttempts: number
} {
  const now = Date.now()

  // Tier 3: Record in Global IP Velocity Tracker
  let ipRecord = ipVelocityMap.get(ip)
  if (!ipRecord) {
    ipRecord = { failedAttempts: [now] }
    ipVelocityMap.set(ip, ipRecord)
  } else {
    ipRecord.failedAttempts = ipRecord.failedAttempts.filter(
      (ts: number) => now - ts < IP_VELOCITY_CONFIG.windowMs
    )
    ipRecord.failedAttempts.push(now)
  }

  if (ipRecord.failedAttempts.length >= IP_VELOCITY_CONFIG.maxFailuresPerHour) {
    ipRecord.quarantinedUntil = now + IP_VELOCITY_CONFIG.quarantineMs
    ipVelocityMap.set(ip, ipRecord)
    const qMins = Math.ceil(IP_VELOCITY_CONFIG.quarantineMs / 60000)
    return {
      isLocked: true,
      remainingAttempts: 0,
      message: `Too many authentication attempts from this network. Access is temporarily restricted for ${qMins} minute${qMins > 1 ? "s" : ""}. Please try again later.`,
    }
  }

  // Tier 1 & 2: Update Account Security Profile
  const key = getLoginKey(ip, email)
  let profile = accountProfileMap.get(key)

  if (!profile) {
    profile = {
      consecutiveFailures: 1,
      lockoutCountIn24h: 0,
      flappingCycleCount: 0,
      lastFailureAt: now,
      dailyFailureTimestamps: [now],
    }
  } else {
    // Clean daily timestamps
    profile.dailyFailureTimestamps = profile.dailyFailureTimestamps.filter(
      (ts: number) => now - ts < LOGIN_CONFIG.dailyWindowMs
    )
    profile.dailyFailureTimestamps.push(now)

    // Check consecutive failure window
    if (
      now - profile.lastFailureAt > LOGIN_CONFIG.attemptWindowMs &&
      !profile.lockedUntil
    ) {
      profile.consecutiveFailures = 1
    } else {
      profile.consecutiveFailures += 1
    }
    profile.lastFailureAt = now
  }

  // Tier 1: Check 24-Hour Cumulative Daily Failure Budget
  if (profile.dailyFailureTimestamps.length >= LOGIN_CONFIG.maxDailyFailures) {
    profile.lockoutCountIn24h += 1
    const duration = getEscalatedLockoutDurationMs(Math.max(3, profile.lockoutCountIn24h))
    profile.lockedUntil = now + duration
    accountProfileMap.set(key, profile)
    return {
      isLocked: true,
      remainingAttempts: 0,
      message: `Excessive authentication activity detected on this account over the last 24 hours. For your security, this account has been quarantined. Please contact concierge or reset your password.`,
    }
  }

  // Tier 2: Check Immediate Threshold with Escalating Lockout (factoring in prior flapping cycles)
  if (profile.consecutiveFailures >= LOGIN_CONFIG.maxAttempts) {
    profile.lockoutCountIn24h += 1
    const effectiveOffenseTier = profile.lockoutCountIn24h + (profile.flappingCycleCount || 0)
    const duration = getEscalatedLockoutDurationMs(effectiveOffenseTier)
    profile.lockedUntil = now + duration
    accountProfileMap.set(key, profile)
    const lockoutMinutes = Math.ceil(duration / 60000)
    return {
      isLocked: true,
      remainingAttempts: 0,
      message: `Too many failed login attempts. For security reasons, your account is temporarily locked for ${lockoutMinutes} minute${lockoutMinutes > 1 ? "s" : ""}. Please try again later or reset your password.`,
    }
  }

  accountProfileMap.set(key, profile)
  const remaining = LOGIN_CONFIG.maxAttempts - profile.consecutiveFailures

  if (remaining <= 2) {
    return {
      isLocked: false,
      remainingAttempts: remaining,
      message: `Invalid email or password. Warning: ${remaining} attempt${remaining > 1 ? "s" : ""} remaining before temporary lockout.`,
    }
  }

  return {
    isLocked: false,
    remainingAttempts: remaining,
    message: "Invalid email or password. Please check your credentials and try again.",
  }
}

/**
 * Handles successful login:
 * - Resets immediate consecutive failure counter so legitimate users can proceed.
 * - RETAINS 24-hour historical failure log and lockout count (defeats counter-reset flapping).
 * - Identifies if this login followed multiple failed attempts (triggers Tier 4 security notification).
 */
export function recordSuccessfulLogin(
  ip: string,
  email: string
): {
  notifySuspiciousLogin: boolean
  previousFailures: number
} {
  const key = getLoginKey(ip, email)
  const profile = accountProfileMap.get(key)
  if (!profile) {
    return { notifySuspiciousLogin: false, previousFailures: 0 }
  }

  const previousFailures = profile.consecutiveFailures
  const hadSubstantialFailures = previousFailures >= (IS_PROD ? 3 : 3)

  if (hadSubstantialFailures) {
    profile.flappingCycleCount = (profile.flappingCycleCount || 0) + 1
  }

  // Reset immediate consecutive failures, but PRESERVE daily history and lockoutCountIn24h!
  profile.consecutiveFailures = 0
  profile.lockedUntil = undefined
  accountProfileMap.set(key, profile)

  return {
    notifySuspiciousLogin: hadSubstantialFailures,
    previousFailures,
  }
}

/**
 * Checks and records a password reset request rate limit.
 */
export function checkPasswordResetRate(
  ip: string,
  email: string
): {
  allowed: boolean
  message?: string
} {
  const key = getLoginKey(ip, email)
  const now = Date.now()
  let record = passwordResetMap.get(key)

  if (!record) {
    record = { timestamps: [now] }
    passwordResetMap.set(key, record)
    return { allowed: true }
  }

  // Filter timestamps to current window
  record.timestamps = record.timestamps.filter((ts: number) => now - ts < RESET_CONFIG.windowMs)

  if (record.timestamps.length >= RESET_CONFIG.maxRequests) {
    const oldest = record.timestamps[0]
    const waitMinutes = Math.ceil((RESET_CONFIG.windowMs - (now - oldest)) / 60000)
    return {
      allowed: false,
      message: `Too many password reset requests. Please check your inbox or wait ${waitMinutes} minute${waitMinutes > 1 ? "s" : ""} before requesting another link.`,
    }
  }

  record.timestamps.push(now)
  passwordResetMap.set(key, record)
  return { allowed: true }
}
