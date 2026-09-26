"use client"

import { useActionState, useState } from "react"
import { useSearchParams } from "next/navigation"
import { BadgeCheck } from "lucide-react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { resetPasswordWithToken } from "@lib/data/customer"
import { AuthShell } from "../auth-shell"
import { AccountField, FormMessage, PrimaryButton } from "../account-ui"

export default function ResetPasswordForm() {
  const searchParams = useSearchParams()
  const token = searchParams.get("token") || ""
  const [result, formAction, isPending] = useActionState(resetPasswordWithToken, null)
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [localError, setLocalError] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (!token) {
      e.preventDefault()
      setLocalError("Invalid or missing password reset token. Please request a new reset link.")
      return
    }
    if (password.trim().length < 6) {
      e.preventDefault()
      setLocalError("Your password must be at least 6 characters.")
      return
    }
    if (password !== confirm) {
      e.preventDefault()
      setLocalError("The two passwords do not match.")
      return
    }
    setLocalError(null)
  }

  return (
    <AuthShell
      eyebrow="Account recovery"
      title="Choose a new password"
      intro="Set a fresh password for your account. For your security, other sessions will be signed out once it changes."
      aside={{
        heading: "A strong password",
        points: [
          "At least 6 characters — longer is always better.",
          "Unique to Dial Calibre, not reused from elsewhere.",
          "Kept private — our team will never ask for it.",
        ],
      }}
      footer={
        <p>
          Need a fresh link?{" "}
          <LocalizedClientLink href="/forgot-password" className="link-underline text-foreground font-medium">
            Request another reset
          </LocalizedClientLink>
        </p>
      }
    >
      {!token ? (
        <div className="space-y-6">
          <FormMessage tone="error">
            No valid reset token was found in the URL. Password reset links are unique single-use tokens sent directly to your registered email.
          </FormMessage>
          <div className="pt-2">
            <LocalizedClientLink
              href="/forgot-password"
              className="inline-flex items-center justify-center bg-foreground px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-background transition hover:bg-signal font-medium"
            >
              Request Password Reset
            </LocalizedClientLink>
          </div>
        </div>
      ) : result?.success ? (
        <div className="space-y-8" data-testid="reset-password-done">
          <div className="flex items-start gap-4 border border-foreground bg-paper/60 px-5 py-5">
            <span className="grid size-10 shrink-0 place-items-center border border-foreground bg-foreground text-background">
              <BadgeCheck className="size-4" strokeWidth={1.5} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium">Password updated</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Your new password is now active. Sign in with it to continue to your account.
              </p>
            </div>
          </div>
          <LocalizedClientLink
            href="/account"
            className="inline-flex items-center justify-center bg-foreground px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-background transition hover:bg-signal font-medium"
          >
            Continue to sign in
          </LocalizedClientLink>
        </div>
      ) : (
        <form action={formAction} onSubmit={handleSubmit} className="space-y-6" data-testid="reset-password-form">
          <input type="hidden" name="token" value={token} />
          <input type="hidden" name="email" value={searchParams.get("email") || ""} />
          {(localError || result?.error) && (
            <FormMessage tone="error">{localError || result?.error}</FormMessage>
          )}
          <AccountField
            label="New password"
            type="password"
            name="password"
            autoComplete="new-password"
            required
            data-testid="reset-password-new"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            hint="At least 6 characters."
          />
          <AccountField
            label="Confirm new password"
            type="password"
            name="confirm"
            autoComplete="new-password"
            required
            data-testid="reset-password-confirm"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="••••••••"
          />
          <PrimaryButton
            type="submit"
            disabled={isPending}
            data-testid="reset-password-submit"
            className="w-full"
          >
            {isPending ? "Updating password…" : "Update password"}
          </PrimaryButton>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Reset links are single use and expire after one hour for your security.
          </p>
        </form>
      )}
    </AuthShell>
  )
}
