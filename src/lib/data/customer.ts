"use server"

import { cache } from "react"
import { sdk } from "@lib/config"
import medusaError from "@lib/util/medusa-error"
import { HttpTypes } from "@medusajs/types"
import { revalidateTag } from "next/cache"
import { redirect } from "next/navigation"
import {
  getAuthHeaders,
  getCacheOptions,
  getCacheTag,
  getCartId,
  getPendingCustomer,
  isEmailVerified,
  removeAuthToken,
  removeCartId,
  removePendingCustomer,
  setAuthToken,
  setEmailVerified,
  setPendingCustomer,
} from "./cookies"
import {
  getAuthClientIp,
  checkLoginLockout,
  recordFailedLogin,
  recordSuccessfulLogin,
  checkPasswordResetRate,
} from "@lib/util/auth-rate-limit"
import { sendSuspiciousLoginAlertEmail } from "./email"

export type CustomerAuthState =
  | { state: "error"; error: string }
  | { state: "verification_required"; email: string }
  | { state: "success" }
  | null

// Requests a verification email for the given customer using the direct synchronous endpoint.
async function requestVerificationEmail(
  email: string,
  token?: string
): Promise<{ success: boolean; error?: string }> {
  const backendUrl =
    process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "https://dial-calibre-backend.vercel.app"
  const publishableKey = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || ""

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "x-publishable-api-key": publishableKey,
  }
  if (token) {
    headers["Authorization"] = `Bearer ${token}`
  }

  try {
    const response = await fetch(`${backendUrl}/store/custom/verification-request`, {
      method: "POST",
      headers,
      body: JSON.stringify({ email }),
      cache: "no-store",
    })

    if (!response.ok) {
      const data = await response.json().catch(() => ({}))
      const errorMsg =
        data.message || `Failed to dispatch verification email (HTTP ${response.status})`
      return { success: false, error: errorMsg }
    }

    return { success: true }
  } catch (err) {
    const errorMsg =
      err instanceof Error ? err.message : "Network error requesting verification email"
    return { success: false, error: errorMsg }
  }
}

// Explicitly resends an account verification email for an unverified customer.
export async function resendVerificationEmail(
  email: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  if (!email || typeof email !== "string" || !email.includes("@")) {
    return { success: false, error: "Please provide a valid email address." }
  }

  const res = await requestVerificationEmail(email.trim().toLowerCase())
  if (!res.success) {
    return {
      success: false,
      error: res.error || "Failed to dispatch verification email. Please try again later.",
    }
  }

  return {
    success: true,
    message: "A verification link has been dispatched to your email address.",
  }
}

export const retrieveCustomer = cache(
  async (): Promise<HttpTypes.StoreCustomer | null> => {
    const authHeaders = await getAuthHeaders()

    if (!authHeaders || !("authorization" in authHeaders)) return null

    const headers = {
      ...authHeaders,
    }

    const next = {
      ...(await getCacheOptions("customers")),
    }

    return await sdk.client
      .fetch<{ customer: HttpTypes.StoreCustomer }>(`/store/customers/me`, {
        method: "GET",
        query: {
          fields: "*orders",
        },
        headers,
        next,
        cache: "no-store",
      })
      .then(({ customer }) => customer)
      .catch(async () => {
        try {
          await removeAuthToken()
        } catch {
          // Ignore if called in non-action context
        }
        return null
      })
  }
)

export const updateCustomer = async (body: HttpTypes.StoreUpdateCustomer) => {
  const headers = {
    ...(await getAuthHeaders()),
  }

  const updateRes = await sdk.store.customer
    .update(body, {}, headers)
    .then(({ customer }) => customer)
    .catch(medusaError)

  const cacheTag = await getCacheTag("customers")
  revalidateTag(cacheTag)

  return updateRes
}

export async function parseSignupError(error: unknown): Promise<string> {
  if (!error) return "Failed to create account. Please try again."

  const err = error as {
    message?: string
    statusText?: string
    status?: number
    data?: { message?: string }
    response?: { data?: { message?: string } | string; status?: number }
  }

  const rawMessage =
    err.data?.message ||
    (typeof err.response?.data === "object" ? err.response?.data?.message : err.response?.data) ||
    err.message ||
    err.statusText ||
    String(error)

  const lower = String(rawMessage).toLowerCase()

  if (
    lower.includes("already exists") ||
    lower.includes("identity with email") ||
    lower.includes("customer_id already exists")
  ) {
    return "An account with this email address already exists. Please sign in instead."
  }

  if (lower.includes("password")) {
    return "Password must be at least 6 characters long."
  }

  return "Failed to create account. Please check your information and try again."
}

export async function parseLoginError(error: unknown): Promise<string> {
  if (!error) return "An unexpected error occurred. Please try again."

  return "Invalid email or password. Please check your credentials and try again."
}

export async function signup(
  _currentState: unknown,
  formData: FormData
): Promise<CustomerAuthState> {
  const password = formData.get("password") as string
  const customerForm = {
    email: formData.get("email") as string,
    password,
    first_name: formData.get("first_name") as string,
    last_name: formData.get("last_name") as string,
    phone: formData.get("phone") as string,
  }

  if (!password || password.length < 6) {
    return { state: "error", error: "Password must be at least 6 characters long." }
  }

  let regResult: unknown
  try {
    regResult = await sdk.auth.register("customer", "emailpass", {
      email: customerForm.email,
      password,
    })
  } catch (error) {
    return { state: "error", error: await parseSignupError(error) }
  }

  let token = typeof regResult === "string" ? regResult : (regResult as { token?: string })?.token
  if (!token) {
    token = (await sdk.auth
      .login("customer", "emailpass", {
        email: customerForm.email,
        password,
      })
      .catch(() => null)) as string
  }

  const emailRes = await requestVerificationEmail(customerForm.email, token || undefined)
  if (!emailRes.success) {
    return {
      state: "error",
      error:
        emailRes.error ||
        "Account created, but failed to send verification email. Please try again or contact support.",
    }
  }

  await setPendingCustomer(customerForm)

  // Redirect to verify-account page so the customer can confirm their email
  redirect(`/verify-account?email=${encodeURIComponent(customerForm.email)}`)
}

export async function login(
  _currentState: unknown,
  formData: FormData
): Promise<CustomerAuthState> {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  return completeLogin(email, password)
}

// Logs the customer in and reconciles the customer record. The behavior is
// driven entirely by the backend's login response, so it works whether or not
// email verification is enabled.
async function completeLogin(
  email: string,
  password: string
): Promise<CustomerAuthState> {
  const clientIp = await getAuthClientIp()
  const lockout = checkLoginLockout(clientIp, email)
  if (lockout.isLocked) {
    return { state: "error", error: lockout.message! }
  }

  let result: Awaited<ReturnType<typeof sdk.auth.login>>

  try {
    result = await sdk.auth.login("customer", "emailpass", { email, password })
  } catch (_error) {
    const failure = recordFailedLogin(clientIp, email)
    return { state: "error", error: failure.message }
  }

  // A `location` is returned by third-party auth providers, which this flow
  // doesn't support.
  if (typeof result === "object" && "location" in result) {
    return {
      state: "error",
      error: "This login method isn't supported by the storefront.",
    }
  }

  // The backend requires email verification and the customer hasn't verified yet.
  if (
    typeof result === "object" &&
    "verification_required" in result &&
    result.verification_required
  ) {
    const loginAudit = recordSuccessfulLogin(clientIp, email)
    if (loginAudit.notifySuspiciousLogin) {
      sendSuspiciousLoginAlertEmail({
        to: email,
        clientIp,
        failedAttempts: loginAudit.previousFailures,
      }).catch(() => {})
    }
    // Do NOT automatically send verification email during sign-in.
    // Verification emails are only sent upon registration or explicit resend request.
    return { state: "verification_required", email }
  }

  if (typeof result !== "string") {
    return {
      state: "error",
      error: "Authentication requires additional steps that aren't supported.",
    }
  }

  let token = result

  // The token may not be tied to a customer record yet — right after
  // registration, or after verifying a brand-new account. Ask the backend:
  // `/store/customers/me` rejects tokens without a registered actor, so a
  // failed retrieve means we still need to create the customer, then log in
  // again to obtain a customer-bound token.
  const customerExists = await sdk.store.customer
    .retrieve({}, { authorization: `Bearer ${token}` })
    .then(() => true)
    .catch(() => false)

  if (!customerExists) {
    const pending = await getPendingCustomer()
    const customerData = pending?.email?.toLowerCase() === email.toLowerCase() ? pending : { email }

    const verified = await isEmailVerified(email)
    if (!verified) {
      // Do NOT automatically send verification email during sign-in.
      // Verification emails are only sent upon registration or explicit resend request.
      return { state: "verification_required", email }
    }

    try {
      await sdk.store.customer.create(
        {
          email,
          first_name: customerData?.first_name || "",
          last_name: customerData?.last_name || "",
          phone: customerData?.phone || "",
        },
        {},
        { authorization: `Bearer ${token}` }
      )

      token = (await sdk.auth.login("customer", "emailpass", {
        email,
        password,
      })) as string
    } catch (error) {
      return { state: "error", error: await parseSignupError(error) }
    }

    if (pending?.email?.toLowerCase() === email.toLowerCase()) {
      await removePendingCustomer()
    }
  }

  await setAuthToken(token)

  const customerCacheTag = await getCacheTag("customers")
  revalidateTag(customerCacheTag)

  try {
    await transferCart()
  } catch (error) {
    return { state: "error", error: String(error) }
  }

  const loginAudit = recordSuccessfulLogin(clientIp, email)
  if (loginAudit.notifySuspiciousLogin) {
    sendSuspiciousLoginAlertEmail({
      to: email,
      clientIp,
      failedAttempts: loginAudit.previousFailures,
    }).catch(() => {})
  }

  return { state: "success" }
}

// Confirms a customer's email using the token from the verification link.
//
// The confirm route doesn't require authentication, so this works even when the
// customer opens the link on a different device than the one they signed up on.
export async function confirmEmailVerification(
  token: string,
  email?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    await sdk.auth.verification.confirm({ code: token })

    const pending = await getPendingCustomer()
    const targetEmail = email || pending?.email

    if (targetEmail) {
      await setEmailVerified(targetEmail)
    }

    if (pending && pending.email && pending.password) {
      await completeLogin(pending.email, pending.password)
    }

    return { success: true }
  } catch (error) {
    return { success: false, error: String(error) }
  }
}

export async function requestPasswordReset(
  _currentState: unknown,
  formData: FormData
): Promise<{ success: boolean; email?: string; error?: string }> {
  const rawEmail = formData.get("email") as string
  if (!rawEmail || !rawEmail.includes("@")) {
    return { success: false, error: "Please enter a valid email address." }
  }

  const email = rawEmail.trim().toLowerCase()

  const clientIp = await getAuthClientIp()
  const rateLimit = checkPasswordResetRate(clientIp, email)
  if (!rateLimit.allowed) {
    return { success: false, error: rateLimit.message }
  }

  // Attempt 1: Call direct custom endpoint for synchronous token generation & Resend dispatch
  try {
    const backendUrl = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "https://dial-calibre-backend.vercel.app"
    const publishableKey = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || ""
    
    const response = await fetch(`${backendUrl}/store/custom/password-reset`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-publishable-api-key": publishableKey,
      },
      body: JSON.stringify({ email }),
      cache: "no-store",
    })

    if (response.ok) {
      return { success: true, email }
    }
  } catch (err) {
    console.warn("[requestPasswordReset] Direct endpoint attempt exception:", err)
  }

  // Attempt 2: Standard Medusa auth resetPassword call
  try {
    await sdk.auth.resetPassword("customer", "emailpass", { identifier: email })
  } catch (error) {
    console.log("Medusa resetPassword call:", error)
  }

  return { success: true, email }
}

export async function resetPasswordWithToken(
  _currentState: unknown,
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  const password = formData.get("password") as string
  const token = formData.get("token") as string
  const email = formData.get("email") as string

  if (!password || password.trim().length < 6) {
    return { success: false, error: "Password must be at least 6 characters." }
  }

  try {
    if (token) {
      await sdk.auth.updateProvider("customer", "emailpass", { password }, token)
      if (email) {
        await setEmailVerified(email)
      }
    }
    return { success: true }
  } catch (error) {
    return { success: false, error: String(error) }
  }
}


export async function signout(countryCode: string) {
  await sdk.auth.logout()

  await removeAuthToken()

  const customerCacheTag = await getCacheTag("customers")
  revalidateTag(customerCacheTag)

  await removeCartId()

  const cartCacheTag = await getCacheTag("carts")
  revalidateTag(cartCacheTag)

  redirect(`/${countryCode}/account`)
}

export async function transferCart() {
  const cartId = await getCartId()

  if (!cartId) {
    return
  }

  const headers = await getAuthHeaders()

  await sdk.store.cart.transferCart(cartId, {}, headers)

  const cartCacheTag = await getCacheTag("carts")
  revalidateTag(cartCacheTag)
}

export const addCustomerAddress = async (
  currentState: Record<string, unknown>,
  formData: FormData
): Promise<{ success: boolean; error: string | null }> => {
  const isDefaultBilling = (currentState.isDefaultBilling as boolean) || false
  const isDefaultShipping = (currentState.isDefaultShipping as boolean) || false

  const address = {
    first_name: formData.get("first_name") as string,
    last_name: formData.get("last_name") as string,
    company: formData.get("company") as string,
    address_1: formData.get("address_1") as string,
    address_2: formData.get("address_2") as string,
    city: formData.get("city") as string,
    postal_code: formData.get("postal_code") as string,
    province: formData.get("province") as string,
    country_code: formData.get("country_code") as string,
    phone: formData.get("phone") as string,
    is_default_billing: isDefaultBilling,
    is_default_shipping: isDefaultShipping,
  }

  const headers = {
    ...(await getAuthHeaders()),
  }

  return sdk.store.customer
    .createAddress(address, {}, headers)
    .then(async () => {
      const customerCacheTag = await getCacheTag("customers")
      revalidateTag(customerCacheTag)
      return { success: true, error: null }
    })
    .catch((err) => {
      return { success: false, error: err.toString() }
    })
}

export const deleteCustomerAddress = async (
  addressId: string
): Promise<void> => {
  const headers = {
    ...(await getAuthHeaders()),
  }

  await sdk.store.customer
    .deleteAddress(addressId, headers)
    .then(async () => {
      const customerCacheTag = await getCacheTag("customers")
      revalidateTag(customerCacheTag)
      return { success: true, error: null }
    })
    .catch((err) => {
      return { success: false, error: err.toString() }
    })
}

export const updateCustomerAddress = async (
  currentState: Record<string, unknown>,
  formData: FormData
): Promise<{ success: boolean; error: string | null }> => {
  const addressId =
    (currentState.addressId as string) || (formData.get("addressId") as string)

  if (!addressId) {
    return { success: false, error: "Address ID is required" }
  }

  const address = {
    first_name: formData.get("first_name") as string,
    last_name: formData.get("last_name") as string,
    company: formData.get("company") as string,
    address_1: formData.get("address_1") as string,
    address_2: formData.get("address_2") as string,
    city: formData.get("city") as string,
    postal_code: formData.get("postal_code") as string,
    province: formData.get("province") as string,
    country_code: formData.get("country_code") as string,
  } as HttpTypes.StoreUpdateCustomerAddress

  const phone = formData.get("phone") as string

  if (phone) {
    address.phone = phone
  }

  const headers = {
    ...(await getAuthHeaders()),
  }

  return sdk.store.customer
    .updateAddress(addressId, address, {}, headers)
    .then(async () => {
      const customerCacheTag = await getCacheTag("customers")
      revalidateTag(customerCacheTag)
      return { success: true, error: null }
    })
    .catch((err) => {
      return { success: false, error: err.toString() }
    })
}
