import { Metadata } from "next"
import { Suspense } from "react"
import ResetPasswordForm from "@modules/account/components/reset-password"

export const metadata: Metadata = {
  title: "Choose a new password — Dial Calibre",
  description: "Set a new password for your Dial Calibre account using your secure reset link.",
}

export default function AccountResetPasswordPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading reset form...</div>}>
      <ResetPasswordForm />
    </Suspense>
  )
}
