import { Resend } from "resend"

const resendApiKey = process.env.RESEND_API_KEY
const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev"

export const resend = resendApiKey ? new Resend(resendApiKey) : null

export interface SendEmailOptions {
  to: string
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: SendEmailOptions) {
  if (!resend) {
    console.warn("sendEmail skipped: RESEND_API_KEY is not configured.")
    return { success: false, error: "RESEND_API_KEY is not configured" }
  }

  try {
    const response = await resend.emails.send({
      from: `Dial Calibre <${fromEmail}>`,
      to,
      subject,
      html,
    })
    return { success: true, data: response.data }
  } catch (error) {
    console.error("Failed to send email via Resend:", error)
    return { success: false, error }
  }
}

/**
 * Luxury HTML Email Template Generator for Dial Calibre
 */
export function buildDialCalibreEmailHtml({
  title,
  preheader,
  contentHtml,
}: {
  title: string
  preheader?: string
  contentHtml: string
}) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${title}</title>
  <style>
    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #0b0c0e; color: #e5e5e7; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 40px auto; background-color: #121316; border: 1px solid #24262b; border-radius: 8px; overflow: hidden; }
    .header { background-color: #0d0e10; padding: 32px 24px; text-align: center; border-bottom: 1px solid #1f2126; }
    .header h1 { margin: 0; font-size: 26px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; color: #ffffff; }
    .header p { margin: 6px 0 0 0; font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: #a1a1aa; }
    .body { padding: 32px 28px; line-height: 1.6; font-size: 15px; color: #d4d4d8; }
    .btn { display: inline-block; background-color: #ffffff; color: #000000; padding: 14px 28px; font-size: 12px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; text-decoration: none; border-radius: 4px; margin-top: 20px; }
    .footer { padding: 24px; text-align: center; font-size: 11px; color: #71717a; border-top: 1px solid #1f2126; background-color: #0b0c0e; }
  </style>
</head>
<body>
  ${preheader ? `<div style="display:none;font-size:1px;color:#333;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;">${preheader}</div>` : ""}
  <div class="container">
    <div class="header">
      <h1>Dial Calibre</h1>
      <p>Fine Watch Specialists</p>
    </div>
    <div class="body">
      ${contentHtml}
    </div>
    <div class="footer">
      <p>&copy; ${new Date().getFullYear()} Dial Calibre. All rights reserved.</p>
      <p>Insured Delivery Across Pakistan &bull; Verified Authenticity</p>
    </div>
  </div>
</body>
</html>
  `
}

/**
 * Dispatches an automated security alert email when a sign-in occurs following multiple failed attempts.
 */
export async function sendSuspiciousLoginAlertEmail({
  to,
  clientIp,
  failedAttempts,
}: {
  to: string
  clientIp: string
  failedAttempts: number
}): Promise<void> {
  const timeStr = new Date().toUTCString()
  const contentHtml = `
    <h2 style="color: #f87171; font-size: 18px; margin-top: 0; letter-spacing: 0.5px;">Security Notice: Sign-In After Multiple Failed Attempts</h2>
    <p style="margin-bottom: 16px;">A successful sign-in to your Dial Calibre account was detected following <strong>${failedAttempts} incorrect password attempts</strong>.</p>
    <div style="background-color: #1a1c23; border-left: 3px solid #f87171; padding: 14px 18px; margin: 20px 0; font-size: 13px; border-radius: 4px;">
      <p style="margin: 4px 0;"><strong>Date & Time (UTC):</strong> ${timeStr}</p>
      <p style="margin: 4px 0;"><strong>Network IP:</strong> ${clientIp}</p>
    </div>
    <p style="margin-bottom: 8px;">If you performed this sign-in, no further action is required.</p>
    <p style="color: #fca5a5; font-size: 14px;"><strong>If you did NOT authorize this access:</strong> Your account password may be compromised. We strongly recommend resetting your password immediately.</p>
    <div style="text-align: center; margin-top: 28px; margin-bottom: 12px;">
      <a href="${process.env.NEXT_PUBLIC_BASE_URL || "https://f-mulbscs-065--dialcalibre-store.us-east.modal.run"}/pk/account/forgot-password" class="btn" style="background-color: #ef4444; color: #ffffff;">Reset Password</a>
    </div>
  `

  await sendEmail({
    to,
    subject: "Dial Calibre Security Alert: Sign-in detected after multiple failed attempts",
    html: buildDialCalibreEmailHtml({
      title: "Dial Calibre Security Alert",
      preheader: "Security notice regarding your Dial Calibre account",
      contentHtml,
    }),
  }).catch((err) => {
    console.error("[sendSuspiciousLoginAlertEmail] Error dispatching security alert:", err)
  })
}
