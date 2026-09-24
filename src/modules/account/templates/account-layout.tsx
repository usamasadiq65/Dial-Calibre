"use client"

import React from "react"
import { useParams } from "next/navigation"
import { LogOut } from "lucide-react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import AccountNav, { customerInitials } from "../components/account-nav"
import { signout } from "@lib/data/customer"
import { HttpTypes } from "@medusajs/types"

interface AccountLayoutProps {
  customer: HttpTypes.StoreCustomer | null
  children: React.ReactNode
}

const AccountLayout: React.FC<AccountLayoutProps> = ({
  customer,
  children,
}) => {
  const { countryCode } = useParams() as { countryCode: string }

  const handleLogout = async () => {
    await signout(countryCode)
  }

  const fullName = customer
    ? customer.first_name || customer.last_name
      ? `${customer.first_name ?? ""} ${customer.last_name ?? ""}`.trim()
      : customer.email
    : "No client signed in"

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col" data-testid="account-page">
      {/* Top Header Hero Banner */}
      <div className="border-b border-border bg-paper/60">
        <div className="container-dc max-w-7xl flex flex-wrap items-center justify-between gap-6 py-10 md:py-14">
          <div className="flex min-w-0 items-center gap-5">
            <span className="grid size-14 shrink-0 place-items-center border border-foreground font-display text-lg md:size-16 md:text-xl">
              {customerInitials(customer)}
            </span>
            <div className="min-w-0">
              <p className="eyebrow text-black text-xs uppercase tracking-[0.16em] font-bold">Client account</p>
              <p className="mt-1.5 font-display text-2xl font-bold text-black leading-tight md:text-3xl">
                {fullName}
              </p>
              <p className="mt-1 text-xs tracking-[0.06em] font-medium text-black">
                {customer
                  ? `${customer.email}`
                  : "Preview of the client account area — sign in to see your own details."}
              </p>
            </div>
          </div>
          {customer ? (
            <button
              type="button"
              data-testid="logout-button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 border-2 border-black bg-white px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-black transition hover:bg-black hover:text-white"
            >
              <LogOut className="size-3.5 stroke-[2.5]" />
              Sign out
            </button>
          ) : (
            <LocalizedClientLink
              href="/account"
              className="inline-flex items-center gap-2 border-2 border-black bg-white px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-black transition hover:bg-black hover:text-white"
            >
              Sign in
            </LocalizedClientLink>
          )}
        </div>
      </div>

      {/* Main Grid Content */}
      <main className="flex-1 container-dc max-w-7xl py-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[240px_1fr] lg:gap-16">
          <AccountNav customer={customer} />
          <div className="min-w-0">{children}</div>
        </div>

        {/* Bottom Assistance Banner */}
        <div className="mt-20 border-t border-border pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl">Need assistance with your holdings?</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Our specialists are available for private consultations and valuation inquiries.
            </p>
          </div>
          <LocalizedClientLink href="/contact" className="link-underline text-sm text-signal font-medium shrink-0">
            Contact Client Care
          </LocalizedClientLink>
        </div>
      </main>
    </div>
  )
}

export default AccountLayout
