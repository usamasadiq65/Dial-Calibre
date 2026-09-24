import React from "react"
import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ArrowUpRight } from "lucide-react"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { EmptyState, SectionHeading } from "../account-ui"

type OverviewProps = {
  customer: HttpTypes.StoreCustomer | null
  orders: HttpTypes.StoreOrder[] | null
}

const Overview = ({ customer, orders }: OverviewProps) => {
  const latestOrder = orders && orders.length > 0 ? orders[0] : null
  const addresses = customer?.addresses ?? []
  const defaultAddress = addresses.find((a) => a.is_default_shipping) ?? addresses[0]

  const clientSince = customer?.created_at
    ? new Date(customer.created_at).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })
    : "—"

  return (
    <div className="space-y-14" data-testid="account-overview">
      <SectionHeading
        eyebrow="Overview"
        title="Your account"
        description="Everything concerning your acquisitions, kept in one place."
      />

      {/* 3 Metric Cards */}
      <div className="grid gap-6 sm:grid-cols-3">
        <div className="border border-border p-6">
          <p className="eyebrow text-[10px] text-muted-foreground uppercase tracking-[0.14em] font-medium">Orders placed</p>
          <p className="mt-3 font-display text-3xl leading-none">{orders?.length || 0}</p>
        </div>
        <div className="border border-border p-6">
          <p className="eyebrow text-[10px] text-muted-foreground uppercase tracking-[0.14em] font-medium">Saved addresses</p>
          <p className="mt-3 font-display text-3xl leading-none">{addresses.length}</p>
        </div>
        <div className="border border-border p-6">
          <p className="eyebrow text-[10px] text-muted-foreground uppercase tracking-[0.14em] font-medium">Client since</p>
          <p className="mt-3 font-display text-3xl leading-none">{clientSince}</p>
        </div>
      </div>

      {/* Most Recent Order */}
      <section>
        <div className="flex items-end justify-between border-b border-border pb-4">
          <h2 className="text-2xl font-sans font-medium">Most recent order</h2>
          <LocalizedClientLink href="/account/orders" className="link-underline text-sm text-muted-foreground hover:text-foreground">
            All orders
          </LocalizedClientLink>
        </div>

        {latestOrder ? (
          <LocalizedClientLink
            href={`/account/orders/details/${latestOrder.id}`}
            className="group mt-6 block border border-border transition hover:border-foreground"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-5 py-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
                <span className="text-sm font-medium">Order #{latestOrder.display_id}</span>
                <span className="text-xs text-muted-foreground">
                  {new Date(latestOrder.created_at).toDateString()}
                </span>
              </div>
              {(() => {
                const isCanceled = latestOrder.status === "canceled" || Boolean((latestOrder as unknown as { canceled_at?: string }).canceled_at)
                let statusLabel = latestOrder.status
                let badgeClass = "border-black bg-neutral-100 text-black"
                let dotClass = "bg-neutral-600"

                if (isCanceled) {
                  statusLabel = "CANCELED"
                  badgeClass = "border-red-300 bg-red-50 text-red-700"
                  dotClass = "bg-red-600"
                } else if (latestOrder.fulfillment_status === "delivered") {
                  statusLabel = "DELIVERED"
                  badgeClass = "border-emerald-300 bg-emerald-50 text-emerald-800"
                  dotClass = "bg-emerald-600"
                } else if (latestOrder.fulfillment_status === "shipped") {
                  statusLabel = "DISPATCHED"
                  badgeClass = "border-blue-300 bg-blue-50 text-blue-800"
                  dotClass = "bg-blue-600"
                } else if (latestOrder.fulfillment_status === "partially_shipped") {
                  statusLabel = "PARTIALLY DISPATCHED"
                  badgeClass = "border-blue-300 bg-blue-50 text-blue-800"
                  dotClass = "bg-blue-600"
                } else if (latestOrder.status === "completed") {
                  statusLabel = "COMPLETED"
                  badgeClass = "border-emerald-300 bg-emerald-50 text-emerald-800"
                  dotClass = "bg-emerald-600"
                } else {
                  statusLabel = "PROCESSING"
                  badgeClass = "border-amber-300 bg-amber-50 text-amber-800"
                  dotClass = "bg-amber-600"
                }

                return (
                  <span
                    className={`inline-flex items-center gap-2 border px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] font-bold ${badgeClass}`}
                  >
                    <span className={`size-2 rounded-full ${dotClass}`} />
                    {statusLabel}
                  </span>
                )
              })()}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-6 px-5 py-5">
              <div className="flex items-center gap-3">
                {latestOrder.items?.slice(0, 3).map((item) => (
                  <Image
                    key={item.id}
                    src={item.thumbnail || "/placeholder.png"}
                    alt={item.title || "Watch thumbnail"}
                    width={64}
                    height={64}
                    className="size-16 border border-border bg-paper object-cover"
                  />
                ))}
                <div className="ml-1">
                  <p className="text-sm font-medium">
                    {latestOrder.items?.length === 1
                      ? latestOrder.items[0].title
                      : `${latestOrder.items?.length || 0} timepieces`}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Ref. #{latestOrder.display_id}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="eyebrow text-[10px] text-muted-foreground uppercase tracking-[0.14em] font-medium">Total</p>
                <p className="mt-1 font-display text-2xl">
                  {convertToLocale({
                    amount: latestOrder.total,
                    currency_code: latestOrder.currency_code,
                  })}
                </p>
                <span className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                  View order
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </LocalizedClientLink>
        ) : (
          <div className="mt-6">
            <EmptyState
              title="No orders yet"
              body="When you acquire a piece, its order and delivery record will appear here."
              cta={{ label: "Browse the collection", to: "/store" }}
            />
          </div>
        )}
      </section>

      {/* Default Address & Personal Details Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="border border-border p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-sans font-bold text-black">Default address</h2>
            <LocalizedClientLink
              href="/account/addresses"
              className="inline-flex items-center gap-1.5 border-2 border-black bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-black hover:text-white"
            >
              Manage
            </LocalizedClientLink>
          </div>
          {defaultAddress ? (
            <address className="mt-4 space-y-0.5 text-sm not-italic leading-relaxed text-black">
              <p className="text-black font-bold">
                {defaultAddress.first_name} {defaultAddress.last_name}
              </p>
              <p className="text-black font-medium">{defaultAddress.address_1}</p>
              {defaultAddress.address_2 ? <p className="text-black font-medium">{defaultAddress.address_2}</p> : null}
              <p className="text-black font-medium">
                {defaultAddress.city} {defaultAddress.postal_code}
              </p>
              <p className="uppercase text-black font-semibold">{defaultAddress.country_code}</p>
            </address>
          ) : (
            <p className="mt-4 text-sm text-black">
              No address saved yet. Add one for a faster checkout.
            </p>
          )}
        </section>

        <section className="border border-border p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-sans font-bold text-black">Personal details</h2>
            <LocalizedClientLink
              href="/account/profile"
              className="inline-flex items-center gap-1.5 border-2 border-black bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-black hover:text-white"
            >
              Edit
            </LocalizedClientLink>
          </div>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-black font-bold uppercase text-xs tracking-wider">Name</dt>
              <dd className="font-semibold text-black">{`${customer?.first_name ?? ""} ${customer?.last_name ?? ""}`.trim() || "—"}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-black font-bold uppercase text-xs tracking-wider">Email</dt>
              <dd className="truncate font-semibold text-black">{customer?.email || "—"}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-black font-bold uppercase text-xs tracking-wider">Phone</dt>
              <dd className="font-semibold text-black">{customer?.phone || "—"}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  )
}

export default Overview
