"use client"

import { useActionState, useState } from "react"
import { MailCheck } from "lucide-react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { requestPasswordReset } from "@lib/data/customer"
import { AuthShell } from "../auth-shell"
import { AccountField, FormMessage, PrimaryButton } from "../account-ui"

export default function ForgotPasswordForm() {
  const [result, formAction, isPending] = useActionState(requestPasswordReset, null)
  const [resetEmail, setResetEmail] = useState("")

  return (
    <AuthShell
      eyebrow="Account recovery"
      title="Forgot your password"
      intro="Enter the email address on your account and we will send a secure link to choose a new password."
      aside={{
        heading: "Keeping your account safe",
        points: [
          "Reset links are single use and expire after one hour.",
          "Your password is never shared with our specialists.",
          "Sign-in sessions on other devices end once a password changes.",
        ],
      }}
      footer={
        <p>
          Remembered it after all?{" "}
          <LocalizedClientLink href="/account" className="link-underline text-foreground font-medium">
            Back to sign in
          </LocalizedClientLink>
        </p>
      }
    >
      {result?.success ? (
        <div className="space-y-6" data-testid="forgot-password-sent">
          <div className="flex items-start gap-4 border border-foreground bg-paper/60 px-5 py-5">
            <span className="grid size-10 shrink-0 place-items-center border border-foreground bg-foreground text-background">
              <MailCheck className="size-4" strokeWidth={1.5} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium">Reset link sent</p>
              <p className="mt-1.5 break-words text-xs leading-relaxed text-muted-foreground">
                If an account exists for <strong>{result.email || resetEmail}</strong>, a secure one-time password reset link has been dispatched to your inbox. Please open the link in your email to choose a new password.
              </p>
            </div>
          </div>
          <div className="pt-2">
            <LocalizedClientLink
              href="/account"
              className="inline-flex items-center justify-center bg-foreground px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-background transition hover:bg-signal font-medium"
            >
              Return to sign in
            </LocalizedClientLink>
          </div>
        </div>
      ) : (
        <form action={formAction} className="space-y-6" data-testid="forgot-password-form">
          {result?.error && <FormMessage tone="error">{result.error}</FormMessage>}
          <AccountField
            label="Email"
            type="email"
            name="email"
            autoComplete="email"
            required
            data-testid="forgot-password-email"
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
            placeholder="you@example.com"
          />
          <PrimaryButton
            type="submit"
            disabled={isPending}
            data-testid="forgot-password-submit"
            className="w-full"
          >
            {isPending ? "Sending link…" : "Send reset link"}
          </PrimaryButton>
        </form>
      )}
    </AuthShell>
  )
}
