import { Metadata } from "next"
import ForgotPasswordForm from "@modules/account/components/forgot-password"

export const metadata: Metadata = {
  title: "Reset your password — Dial Calibre",
  description: "Request a password reset link for your Dial Calibre account.",
}

export default function AccountForgotPasswordPage() {
  return <ForgotPasswordForm />
}
