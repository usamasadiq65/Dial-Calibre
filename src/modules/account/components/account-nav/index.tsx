"use client"

import { usePathname, useParams } from "next/navigation"
import { CircleUserRound, MapPin, Receipt, UserRound } from "lucide-react"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const NAV = [
  { href: "/account", label: "Overview", short: "Overview", icon: CircleUserRound, exact: true },
  { href: "/account/orders", label: "Orders", short: "Orders", icon: Receipt, exact: false },
  { href: "/account/addresses", label: "Addresses", short: "Addresses", icon: MapPin, exact: false },
  { href: "/account/profile", label: "Profile", short: "Profile", icon: UserRound, exact: false },
] as const

export function customerInitials(customer: HttpTypes.StoreCustomer | null) {
  if (!customer) return "—"
  const first = customer.first_name?.[0] ?? ""
  const last = customer.last_name?.[0] ?? ""
  const initials = (first + last).toUpperCase()
  return initials || customer.email[0].toUpperCase()
}

export default function AccountNav({
  customer: _customer,
}: {
  customer?: HttpTypes.StoreCustomer | null
}) {
  const pathname = usePathname()
  const { countryCode } = useParams() as { countryCode: string }

  const isActive = (item: (typeof NAV)[number]) => {
    const target = `/${countryCode}${item.href}`
    return item.exact ? pathname === target : pathname.startsWith(target)
  }

  return (
    <>
      {/* Mobile: compact horizontal nav */}
      <nav className="border-b border-border lg:hidden mb-8">
        <ul className="no-scrollbar flex gap-1 overflow-x-auto py-2">
          {NAV.map((item) => {
            const active = isActive(item)
            return (
              <li key={item.href}>
                <LocalizedClientLink
                  href={item.href}
                  className={`flex items-center gap-2 whitespace-nowrap px-3.5 py-2.5 text-[11px] uppercase tracking-[0.16em] transition ${
                    active
                      ? "bg-foreground text-background font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <item.icon className="size-3.5" strokeWidth={1.5} />
                  {item.short}
                </LocalizedClientLink>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Desktop: refined vertical nav */}
      <aside className="hidden lg:block">
        <nav className="sticky top-32">
          <p className="eyebrow text-[10px] text-black uppercase tracking-[0.16em] font-bold">Navigation</p>
          <ul className="mt-5 border-t border-border">
            {NAV.map((item) => {
              const active = isActive(item)
              return (
                <li key={item.href} className="border-b border-border">
                  <LocalizedClientLink
                    href={item.href}
                    className={`group flex items-center justify-between py-3.5 text-sm font-semibold transition ${
                      active ? "text-black font-bold" : "text-neutral-800 hover:text-black"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <item.icon className="size-4" strokeWidth={1.75} />
                      {item.label}
                    </span>
                    <span
                      className={`h-px w-6 transition-all ${
                        active ? "bg-black" : "bg-transparent group-hover:bg-black"
                      }`}
                    />
                  </LocalizedClientLink>
                </li>
              )
            })}
          </ul>

          <div className="mt-10 border border-border bg-paper/60 p-5">
            <p className="eyebrow text-[10px] text-black uppercase tracking-[0.16em] font-bold">Client care</p>
            <p className="mt-2.5 text-xs text-black font-medium leading-relaxed">
              Our specialists are available 24/7 for any question about your order or collection.
            </p>
            <a
              href="mailto:orders@dialcalibre.pk"
              className="link-underline mt-4 inline-block text-xs font-bold text-black"
            >
              orders@dialcalibre.pk
            </a>
          </div>
        </nav>
      </aside>
    </>
  )
}
