"use client"

import React, { useState, useEffect } from "react"
import { X, Lock, ShieldCheck } from "lucide-react"
import { login, signup } from "@lib/data/customer"
import { AccountField, FormMessage, PrimaryButton } from "@modules/account/components/account-ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type AcquireAuthModalProps = {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => Promise<void>
  watchTitle: string
  countryCode: string
  productHandle: string
}

export default function AcquireAuthModal({
  isOpen,
  onClose,
  onSuccess,
  watchTitle,
  countryCode: _countryCode,
  productHandle,
}: AcquireAuthModalProps) {
  const [view, setView] = useState<"login" | "register">("login")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    if (isOpen) {
      document.body.style.overflow = "hidden"
      window.addEventListener("keydown", handleKeyDown)
    }
    return () => {
      document.body.style.overflow = "unset"
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage(null)
    setSuccessMessage(null)

    const formData = new FormData(e.currentTarget)
    try {
      const result = await login(null, formData)
      if (result?.state === "error") {
        setErrorMessage(result.error)
        setIsSubmitting(false)
      } else if (result?.state === "verification_required") {
        setErrorMessage(`Your account email (${result.email}) has not been verified yet. Please check your inbox for the verification link.`)
        setIsSubmitting(false)
      } else if (result?.state === "success") {
        setSuccessMessage("Authentication successful. Adding timepiece to your bag…")
        await onSuccess()
      }
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : "An unexpected error occurred during sign in.")
      setIsSubmitting(false)
    }
  }

  const handleRegisterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage(null)
    setSuccessMessage(null)

    const formData = new FormData(e.currentTarget)
    try {
      const result = await signup(null, formData)
      if (result?.state === "error") {
        setErrorMessage(result.error)
        setIsSubmitting(false)
      }
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : "An unexpected error occurred during registration.")
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto">
      <div
        className="relative w-full max-w-lg bg-background border border-border shadow-2xl p-5 sm:p-6 my-auto transition-all max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3.5 right-3.5 p-1.5 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="size-4 sm:size-5" />
        </button>

        {/* Modal Header */}
        <div className="border-b border-border pb-3.5 mb-4 text-center">
          <div className="mx-auto flex size-10 items-center justify-center rounded-full bg-paper border border-border mb-2">
            <Lock className="size-4 text-foreground stroke-[1.5]" />
          </div>
          <p className="eyebrow text-[9.5px] text-signal font-bold uppercase tracking-[0.2em]">
            Client Authentication Required
          </p>
          <h2 className="font-display text-xl sm:text-2xl mt-0.5 text-foreground">
            {view === "login" ? "Sign in to Acquire" : "Create Client Account"}
          </h2>
          <p className="mt-1 text-xs text-muted-foreground leading-relaxed max-w-md mx-auto">
            To reserve <span className="font-semibold text-foreground">&quot;{watchTitle}&quot;</span> and ensure insured delivery across Pakistan, please sign in to your client account.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex border border-border mb-4">
          <button
            type="button"
            onClick={() => {
              setView("login")
              setErrorMessage(null)
              setSuccessMessage(null)
            }}
            className={`flex-1 py-2 text-[10.5px] font-bold uppercase tracking-[0.16em] transition-colors ${
              view === "login"
                ? "bg-foreground text-background"
                : "bg-paper text-muted-foreground hover:text-foreground"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setView("register")
              setErrorMessage(null)
              setSuccessMessage(null)
            }}
            className={`flex-1 py-2 text-[10.5px] font-bold uppercase tracking-[0.16em] transition-colors ${
              view === "register"
                ? "bg-foreground text-background"
                : "bg-paper text-muted-foreground hover:text-foreground"
            }`}
          >
            Register
          </button>
        </div>

        {/* Messages */}
        {errorMessage && (
          <div className="mb-3">
            <FormMessage tone="error">{errorMessage}</FormMessage>
          </div>
        )}
        {successMessage && (
          <div className="mb-3">
            <FormMessage tone="success">{successMessage}</FormMessage>
          </div>
        )}

        {/* Form Body */}
        {view === "login" ? (
          <form onSubmit={handleLoginSubmit} className="space-y-3">
            <AccountField
              label="Email Address"
              type="email"
              name="email"
              autoComplete="email"
              required
              placeholder="client@dialcalibre.com"
            />

            <div>
              <AccountField
                label="Password"
                type="password"
                name="password"
                autoComplete="current-password"
                required
                placeholder="••••••••"
              />
              <div className="mt-1.5 text-right">
                <LocalizedClientLink
                  href="/forgot-password"
                  className="text-[11px] text-muted-foreground hover:text-foreground underline"
                >
                  Forgot password?
                </LocalizedClientLink>
              </div>
            </div>

            <PrimaryButton
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-1"
            >
              {isSubmitting ? "Authenticating…" : "Sign In & Acquire"}
            </PrimaryButton>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <AccountField
                label="First Name"
                type="text"
                name="first_name"
                required
                placeholder="Usama"
              />
              <AccountField
                label="Last Name"
                type="text"
                name="last_name"
                required
                placeholder="Khan"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <AccountField
                label="Email Address"
                type="email"
                name="email"
                required
                placeholder="client@dialcalibre.com"
              />

              <AccountField
                label="Phone Number"
                type="tel"
                name="phone"
                required
                placeholder="+92 300 1234567"
              />
            </div>

            <AccountField
              label="Password (min. 6 characters)"
              type="password"
              name="password"
              required
              minLength={6}
              placeholder="••••••••"
            />

            <PrimaryButton
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-1"
            >
              {isSubmitting ? "Creating Account…" : "Register & Acquire"}
            </PrimaryButton>
          </form>
        )}

        {/* Modal Footer */}
        <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-signal" />
            <span>Secure 256-bit encryption</span>
          </div>
          <LocalizedClientLink
            href={`/account?redirect=/products/${productHandle}`}
            className="hover:text-foreground underline"
          >
            Full Account Page →
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}
