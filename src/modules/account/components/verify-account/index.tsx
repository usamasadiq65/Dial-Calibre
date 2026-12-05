"use client"

import { useEffect, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { BadgeCheck, MailCheck, Loader2 } from "lucide-react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { confirmEmailVerification, resendVerificationEmail } from "@lib/data/customer"
import { AuthShell } from "../auth-shell"
import { FormMessage } from "../account-ui"

type VerificationState = "idle" | "verifying" | "verified" | "error"

const VerifyAccount = () => {
  const searchParams = useSearchParams()
  const tokenFromUrl = searchParams.get("token") || searchParams.get("code")
  const email = searchParams.get("email")

  const [state, setState] = useState<VerificationState>("idle")
  const [error, setError] = useState<string | null>(null)
  const [resendStatus, setResendStatus] = useState<{ tone: "success" | "error"; message: string } | null>(null)
  const [isResending, setIsResending] = useState(false)
  const confirmedRef = useRef(false)

  const handleResend = async () => {
    if (!email || isResending) return
    setIsResending(true)
    setResendStatus(null)
    try {
      const res = await resendVerificationEmail(email)
      if (res.success) {
        setResendStatus({
          tone: "success",
          message: "A new verification email has been dispatched. Please check your inbox.",
        })
      } else {
        setResendStatus({
          tone: "error",
          message: res.error || "Failed to dispatch verification email.",
        })
      }
    } catch {
      setResendStatus({
        tone: "error",
        message: "Failed to dispatch verification email. Please try again later.",
      })
    } finally {
      setIsResending(false)
    }
  }

  useEffect(() => {
    if (tokenFromUrl && !confirmedRef.current) {
      confirmedRef.current = true
      setState("verifying")

      confirmEmailVerification(tokenFromUrl, email || undefined).then(({ success, error: err }) => {
        if (success) {
          setState("verified")
          setError(null)
        } else {
          setState("error")
          setError(err || "This verification link is no longer valid or has expired.")
        }
      })
    }
  }, [tokenFromUrl, email])

  const isVerified = state === "verified"

  return (
    <AuthShell
      eyebrow="Email verification"
      title={isVerified ? "Email confirmed" : state === "error" ? "Link expired" : "Check your email"}
      intro={
        isVerified
          ? "Thank you. Your email address has been confirmed and your account is active."
          : state === "error"
            ? "This verification link is no longer valid or has expired."
            : email
              ? `We have sent a verification email to ${email}. Open the email and click the button to activate your account.`
              : "We have sent a verification email to your address. Please click the button in your email to activate your account."
      }
      aside={{
        heading: "Why we verify",
        points: [
          "Order confirmations and dispatch notices reach the right inbox.",
          "Correspondence about your acquisitions stays private to you.",
          "Verified accounts recover access faster if a password is lost.",
        ],
      }}
      footer={
        <p>
          Need help?{" "}
          <a href="mailto:orders@dialcalibre.pk" className="link-underline text-foreground font-medium">
            orders@dialcalibre.pk
          </a>
        </p>
      }
    >
      <div className="space-y-8" data-testid="verify-account">
        <div
          className={`flex items-start gap-4 border px-5 py-5 ${
            isVerified ? "border-foreground bg-paper/60" : "border-border"
          }`}
        >
          <span
            className={`grid size-10 shrink-0 place-items-center border ${
              isVerified ? "border-foreground bg-foreground text-background" : "border-border text-signal"
            }`}
          >
            {state === "verifying" ? (
              <Loader2 className="size-4 animate-spin text-muted-foreground" />
            ) : isVerified ? (
              <BadgeCheck className="size-4" strokeWidth={1.5} />
            ) : (
              <MailCheck className="size-4" strokeWidth={1.5} />
            )}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium">
              {isVerified
                ? "Verified"
                : state === "verifying"
                  ? "Verifying your email..."
                  : "Awaiting confirmation"}
            </p>
            <p className="mt-1.5 break-words text-xs leading-relaxed text-muted-foreground">
              {isVerified
                ? "Your email address is confirmed. Sign in to access your account."
                : email
                  ? `Sent to ${email}`
                  : "Click the verification button inside your email."}
            </p>
          </div>
        </div>

        {error && <FormMessage tone="error">{error}</FormMessage>}
        {resendStatus && <FormMessage tone={resendStatus.tone}>{resendStatus.message}</FormMessage>}

        <div className="flex flex-wrap items-center gap-5 pt-2">
          {isVerified ? (
            <LocalizedClientLink
              href="/account"
              className="inline-flex items-center justify-center bg-foreground px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-background transition hover:bg-signal font-medium"
            >
              Sign in to your account
            </LocalizedClientLink>
          ) : (
            <>
              {email && (
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={isResending}
                  className="inline-flex items-center justify-center bg-foreground px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] text-background transition hover:bg-signal font-medium disabled:opacity-50"
                >
                  {isResending ? "Sending link…" : "Resend verification email"}
                </button>
              )}
              <LocalizedClientLink href="/account" className="link-underline text-sm text-muted-foreground hover:text-foreground">
                Back to sign in
              </LocalizedClientLink>
            </>
          )}
        </div>

        <p className="border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground">
          Verification links are single use and expire after 24 hours for your security.
        </p>
      </div>
    </AuthShell>
  )
}

export default VerifyAccount
