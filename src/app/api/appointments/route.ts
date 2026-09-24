import { NextRequest, NextResponse } from "next/server"
import fs from "fs/promises"
import path from "path"
import { Resend } from "resend"
import { DIAL_CALIBRE_EMAIL_HEADER } from "@lib/util/email-logo"
import { getBaseURL } from "@lib/util/env"

// Rate-limiting: Max 5 appointment bookings per 10 minutes per IP in production (relaxed to 50 on localhost/dev for testing)
const rateLimitMap = new Map<string, { count: number; expiresAt: number }>()
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const PROD_MAX_REQUESTS = 5
const DEV_MAX_REQUESTS = 50

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)

  const isLocalhost = ip === "127.0.0.1" || ip === "::1" || ip === "localhost"
  const isDev = process.env.NODE_ENV !== "production" || isLocalhost
  const maxAllowed = isDev ? DEV_MAX_REQUESTS : PROD_MAX_REQUESTS

  if (!entry || now > entry.expiresAt) {
    rateLimitMap.set(ip, { count: 1, expiresAt: now + RATE_LIMIT_WINDOW_MS })
    return false
  }

  if (entry.count >= maxAllowed) {
    return true
  }

  entry.count += 1
  return false
}

export type StoredAppointment = {
  bookingId: string
  name: string
  phone: string
  email: string
  watchHandle: string
  watchTitle: string
  watchImage: string
  watchPrice: string
  appointmentType: string
  date: string
  time: string
  notes: string
  createdAt: string
  status: "confirmed" | "completed" | "canceled"
}

const DATA_DIR = path.join(process.cwd(), "data")
const APPOINTMENTS_FILE = path.join(DATA_DIR, "appointments.json")

async function readAppointments(): Promise<StoredAppointment[]> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
    const content = await fs.readFile(APPOINTMENTS_FILE, "utf-8")
    const parsed = JSON.parse(content)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

async function saveAppointment(appointment: StoredAppointment): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true })
  const existing = await readAppointments()
  existing.push(appointment)

  // Atomic write via temp file
  const tempFile = path.join(DATA_DIR, `appointments.${Date.now()}.${Math.random().toString(36).substring(7)}.tmp`)
  await fs.writeFile(tempFile, JSON.stringify(existing, null, 2), "utf-8")
  await fs.rename(tempFile, APPOINTMENTS_FILE)
}

export async function POST(request: NextRequest) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for")
    const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1"

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Too many appointment requests. Please wait a few moments before trying again." },
        { status: 429 }
      )
    }

    let body: Record<string, unknown>
    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ error: "Invalid JSON request payload." }, { status: 400 })
    }

    const name = typeof body.name === "string" ? body.name.trim() : ""
    const phone = typeof body.phone === "string" ? body.phone.trim() : ""
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : ""
    const date = typeof body.date === "string" ? body.date.trim() : ""
    const time = typeof body.time === "string" ? body.time.trim() : ""
    const watchHandle = typeof body.watchHandle === "string" ? body.watchHandle.trim() : "general"
    const watchTitle = typeof body.watchTitle === "string" ? body.watchTitle.trim() : "General Horological Consultation"
    const watchImage = typeof body.watchImage === "string" ? body.watchImage.trim() : "/assets/editorial-watchmaker.jpg"
    const watchPrice = typeof body.watchPrice === "string" ? body.watchPrice.trim() : ""
    const appointmentType = typeof body.appointmentType === "string" ? body.appointmentType.trim() : "video"
    const notes = typeof body.notes === "string" ? body.notes.trim() : ""

    // 1. Validation: Required fields
    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please provide your full name (minimum 2 characters)." },
        { status: 400 }
      )
    }

    // Pakistani / International phone validation: digits, optional leading +, spaces or hyphens (7-20 chars)
    const phoneRegex = /^\+?[0-9\s-]{7,20}$/
    if (!phone || !phoneRegex.test(phone)) {
      return NextResponse.json(
        { error: "Please provide a valid phone number (e.g. +92 300 1234567)." },
        { status: 400 }
      )
    }

    // Email validation if provided
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        return NextResponse.json(
          { error: "Please provide a valid email address or leave blank." },
          { status: 400 }
        )
      }
    }

    // Date validation: must be valid ISO date and not in the past
    if (!date) {
      return NextResponse.json(
        { error: "Please select an appointment date." },
        { status: 400 }
      )
    }

    const appointmentDate = new Date(`${date}T00:00:00`)
    if (isNaN(appointmentDate.getTime())) {
      return NextResponse.json(
        { error: "Invalid appointment date format." },
        { status: 400 }
      )
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (appointmentDate < today) {
      return NextResponse.json(
        { error: "Appointment date cannot be in the past." },
        { status: 400 }
      )
    }

    if (!time) {
      return NextResponse.json(
        { error: "Please select an appointment time slot." },
        { status: 400 }
      )
    }

    // 2. Duplicate Detection: Same phone + date + time
    const existingAppointments = await readAppointments()
    const isDuplicate = existingAppointments.some(
      (apt) => apt.phone === phone && apt.date === date && apt.time === time && apt.status !== "canceled"
    )

    if (isDuplicate) {
      return NextResponse.json(
        { error: "You already have an active appointment scheduled for this date and time slot." },
        { status: 409 }
      )
    }

    // 3. Generate unique Booking Reference
    const randomSuffix = Math.floor(1000 + Math.random() * 9000)
    const bookingId = `DC-APT-${randomSuffix}`
    const createdAt = new Date().toISOString()

    const appointmentRecord: StoredAppointment = {
      bookingId,
      name,
      phone,
      email,
      watchHandle,
      watchTitle,
      watchImage,
      watchPrice,
      appointmentType,
      date,
      time,
      notes,
      createdAt,
      status: "confirmed",
    }

    // 4. Persist to durable store
    await saveAppointment(appointmentRecord)

    // Diagnostic logging without sensitive personal data
    console.log(
      `[Appointments] Booked: ${bookingId} | Type: ${appointmentType} | Date: ${date} ${time} | Watch: ${watchHandle}`
    )

    // 5. Email Notification via Resend (if configured and valid non-dummy email)
    const apiKey = process.env.RESEND_API_KEY
    if (apiKey && email && !email.endsWith("@example.com") && !email.endsWith("@test.com")) {
      try {
        const resend = new Resend(apiKey)
        const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev"
        const consultationLabel = appointmentType === "video" ? "HD Video Inspection" : "In-Person Showroom Consultation"
        const baseUrl = getBaseURL()
        const storeUrl = `${baseUrl}/pk/store`

        await resend.emails.send({
          from: fromEmail,
          to: email,
          subject: `Appointment Confirmed: ${watchTitle} — Dial Calibre (${bookingId})`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 24px; border: 2px solid #000000; background-color: #ffffff; color: #000000;">
              ${DIAL_CALIBRE_EMAIL_HEADER}

              <h2 style="font-size: 16px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 12px; color: #000000;">Appointment Confirmed</h2>
              <p style="font-size: 14px; color: #000000; line-height: 1.6; margin: 0 0 24px; font-weight: 500;">
                Dear ${name}, thank you for reserving a private horological consultation with Dial Calibre. Your appointment request has been confirmed and our watchmakers have scheduled your time slot.
              </p>

              <div style="background-color: #f5f5f5; padding: 18px 20px; margin-bottom: 28px; border-left: 4px solid #000000; border: 1px solid #000000;">
                <p style="font-size: 13px; font-weight: 800; margin: 0 0 6px; color: #000000; text-transform: uppercase; letter-spacing: 0.05em;">Consultation Format: ${consultationLabel}</p>
                <p style="font-size: 13px; color: #000000; margin: 0; line-height: 1.5; font-weight: 500;">
                  Scheduled for <strong style="color: #000000; font-weight: 800;">${date} at ${time}</strong>. Our specialist will connect directly with you via WhatsApp or phone.
                </p>
              </div>

              <h3 style="font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.12em; margin: 0 0 12px; color: #000000;">Appointment Details</h3>
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 28px;">
                <tbody>
                  <tr style="border-bottom: 1px solid #e5e5e5;">
                    <td style="padding: 10px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #666666; width: 38%;">Booking Reference</td>
                    <td style="padding: 10px 0; font-size: 13px; font-weight: 800; color: #000000; text-align: right;">${bookingId}</td>
                  </tr>
                  <tr style="border-bottom: 1px solid #e5e5e5;">
                    <td style="padding: 10px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #666666;">Timepiece to Review</td>
                    <td style="padding: 10px 0; font-size: 13px; font-weight: 800; color: #000000; text-align: right;">${watchTitle}</td>
                  </tr>
                  <tr style="border-bottom: 1px solid #e5e5e5;">
                    <td style="padding: 10px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #666666;">Format</td>
                    <td style="padding: 10px 0; font-size: 13px; font-weight: 700; color: #000000; text-align: right;">${consultationLabel}</td>
                  </tr>
                  <tr style="border-bottom: 1px solid #e5e5e5;">
                    <td style="padding: 10px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #666666;">Date &amp; Time</td>
                    <td style="padding: 10px 0; font-size: 13px; font-weight: 700; color: #000000; text-align: right;">${date} at ${time}</td>
                  </tr>
                  <tr style="border-bottom: 1px solid #e5e5e5;">
                    <td style="padding: 10px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #666666;">Client Contact</td>
                    <td style="padding: 10px 0; font-size: 13px; font-weight: 700; color: #000000; text-align: right;">${phone}</td>
                  </tr>
                  ${notes ? `
                  <tr style="border-bottom: 1px solid #e5e5e5;">
                    <td style="padding: 10px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #666666;">Client Inquiries</td>
                    <td style="padding: 10px 0; font-size: 12px; color: #000000; text-align: right; line-height: 1.4;">${notes}</td>
                  </tr>
                  ` : ''}
                </tbody>
              </table>

              <div style="text-align: center; margin: 32px 0;">
                <a href="${storeUrl}" style="background-color: #000000; color: #ffffff; padding: 14px 32px; text-decoration: none; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.15em; display: inline-block;">
                  Explore The Vault &amp; Timepieces
                </a>
              </div>

              <hr style="border: none; border-top: 1px solid #000000; margin: 32px 0 20px;" />
              <p style="font-size: 12px; color: #000000; line-height: 1.5; margin: 0 0 8px; font-weight: 600;">
                Questions regarding your consultation? Contact us anytime:
              </p>
              <p style="font-size: 12px; color: #000000; margin: 0; font-weight: 500;">
                WhatsApp: <strong style="color: #000000; font-weight: 800;">+92 300 204 4400</strong> | Email: <strong style="color: #000000; font-weight: 800;">clients@dialcalibre.com</strong>
              </p>
            </div>
          `,
        })
      } catch (emailErr) {
        console.warn("[Appointments] Resend notification error:", emailErr)
      }
    }

    return NextResponse.json({
      success: true,
      bookingId,
      appointment: appointmentRecord,
      message: "Appointment scheduled successfully.",
    })
  } catch (error: unknown) {
    console.error("[Appointments] Booking error:", error)
    return NextResponse.json(
      { error: "Internal server error while scheduling appointment." },
      { status: 500 }
    )
  }
}
