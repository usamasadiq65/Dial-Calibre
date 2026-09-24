"use client"

import { useActionState, useState } from "react"
import { signup } from "@lib/data/customer"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import { AuthShell } from "../auth-shell"
import { AccountField, FormMessage, PrimaryButton } from "../account-ui"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Register = ({ setCurrentView }: Props) => {
  const [message, formAction, isPending] = useActionState(signup, null)
  const [localError, setLocalError] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const formData = new FormData(e.currentTarget)
    const password = formData.get("password") as string
    if (!password || password.length < 6) {
      e.preventDefault()
      setLocalError("Password must be at least 6 characters.")
      return
    }
    setLocalError(null)
  }

  return (
    <AuthShell
      eyebrow="Client account"
      title="Create an account"
      intro="A few details is all we need. Your account keeps your orders, addresses and correspondence in one discreet place."
      aside={{
        heading: "Included with every account",
        points: [
          "A named specialist for each acquisition you make.",
          "Insured delivery, signature required.",
          "Servicing reminders and provenance records kept on file.",
        ],
      }}
      footer={
        <p>
          Already registered?{" "}
          <button
            type="button"
            onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
            className="link-underline text-foreground font-medium"
          >
            Sign in
          </button>
        </p>
      }
    >
      <form action={formAction} onSubmit={handleSubmit} className="space-y-6" data-testid="register-form">
        {message?.state === "verification_required" && (
          <FormMessage tone="success">
            We sent a verification link to <strong>{message.email}</strong>. Please check your inbox.
          </FormMessage>
        )}
        {(localError || message?.state === "error") && (
          <FormMessage tone="error">{localError || (message?.state === "error" ? message.error : "")}</FormMessage>
        )}

        <div className="grid gap-6 sm:grid-cols-2">
          <AccountField
            label="First name"
            name="first_name"
            autoComplete="given-name"
            required
            data-testid="register-first-name"
          />
          <AccountField
            label="Last name"
            name="last_name"
            autoComplete="family-name"
            required
            data-testid="register-last-name"
          />
        </div>

        <AccountField
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          required
          data-testid="register-email"
          placeholder="you@example.com"
        />

        <AccountField
          label="Phone (optional)"
          name="phone"
          type="tel"
          autoComplete="tel"
          data-testid="register-phone"
        />

        <AccountField
          label="Password"
          type="password"
          name="password"
          autoComplete="new-password"
          required
          minLength={6}
          data-testid="register-password"
          hint="At least 6 characters."
        />

        <PrimaryButton type="submit" disabled={isPending} data-testid="register-button" className="w-full">
          {isPending ? "Creating account…" : "Create account"}
        </PrimaryButton>

        <p className="text-xs leading-relaxed text-muted-foreground">
          We will send a verification link to your email address to confirm it belongs to you.
        </p>
      </form>
    </AuthShell>
  )
}

export default Register
