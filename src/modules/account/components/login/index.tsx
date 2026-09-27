"use client"

import { useActionState, useEffect } from "react"
import { useRouter, useSearchParams, useParams } from "next/navigation"
import { login } from "@lib/data/customer"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { AuthShell } from "../auth-shell"
import { AccountField, FormMessage, PrimaryButton } from "../account-ui"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Login = ({ setCurrentView }: Props) => {
  const [message, formAction, isPending] = useActionState(login, null)
  const router = useRouter()
  const searchParams = useSearchParams()
  const countryCode = (useParams().countryCode as string) || "pk"

  useEffect(() => {
    if (message?.state === "success") {
      const redirectParam = searchParams.get("redirect")
      if (redirectParam) {
        const target = redirectParam.startsWith("/") ? `/${countryCode}${redirectParam}` : redirectParam
        router.push(target)
      } else {
        router.push(`/${countryCode}/account`)
      }
    }
  }, [message, router, searchParams, countryCode])

  return (
    <AuthShell
      eyebrow="Client account"
      title="Sign in"
      intro="Follow the progress of your order, keep your delivery details current and revisit the pieces you have acquired."
      aside={{
        heading: "Why hold an account",
        points: [
          "Track every order from authentication through to insured delivery.",
          "Store delivery addresses for a faster, discreet checkout.",
          "Keep a private record of the references in your collection.",
        ],
      }}
      footer={
        <p>
          New to Dial Calibre?{" "}
          <button
            type="button"
            onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
            className="link-underline text-foreground font-medium"
            data-testid="register-button"
          >
            Create an account
          </button>
        </p>
      }
    >
      <form action={formAction} className="space-y-6" data-testid="login-form">
        {message?.state === "verification_required" && (
          <FormMessage tone="error">
            Your account email (<strong>{message.email}</strong>) has not been verified yet. Please check your inbox or{" "}
            <LocalizedClientLink
              href={`/verify-account?email=${encodeURIComponent(message.email)}`}
              className="underline font-semibold hover:text-foreground"
            >
              verify your account
            </LocalizedClientLink>
            .
          </FormMessage>
        )}
        {message?.state === "error" && (
          <FormMessage tone="error">{message.error}</FormMessage>
        )}

        <AccountField
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          required
          data-testid="login-email"
          placeholder="you@example.com"
        />

        <div>
          <AccountField
            label="Password"
            type="password"
            name="password"
            autoComplete="current-password"
            required
            data-testid="login-password"
            placeholder="••••••••"
          />
          <div className="mt-2.5 text-right">
            <LocalizedClientLink
              href="/forgot-password"
              className="link-underline text-xs text-muted-foreground hover:text-foreground"
            >
              Forgot your password?
            </LocalizedClientLink>
          </div>
        </div>

        <PrimaryButton type="submit" disabled={isPending} data-testid="sign-in-button" className="w-full">
          {isPending ? "Signing in…" : "Sign in"}
        </PrimaryButton>
      </form>
    </AuthShell>
  )
}

export default Login
