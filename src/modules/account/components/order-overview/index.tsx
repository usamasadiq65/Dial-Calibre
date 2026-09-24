"use client"

import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ArrowUpRight } from "lucide-react"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { EmptyState, SectionHeading } from "../account-ui"

const OrderOverview = ({ orders }: { orders: HttpTypes.StoreOrder[] }) => {
  return (
    <div className="space-y-12" data-testid="account-orders">
      <SectionHeading
        eyebrow="Orders"
        title="Order history"
        description="Each acquisition is recorded here with its authentication, servicing and delivery detail."
      />

      {orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          body="Your order record will appear here as soon as you acquire your first piece with us."
          cta={{ label: "Browse the collection", to: "/store" }}
        />
      ) : (
        <ul className="space-y-6">
          {orders.map((order) => {
            const units = order.items?.reduce((n, l) => n + l.quantity, 0) || 0
            return (
              <li key={order.id} data-testid="order-card" className="border border-border">
                {/* Header Info Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-paper/50 px-5 py-4">
                  <dl className="flex flex-wrap items-center gap-x-10 gap-y-2">
                    <div>
                      <dt className="eyebrow text-[9px] text-black font-semibold uppercase tracking-[0.14em]">Order</dt>
                      <dd className="mt-1 text-sm font-bold text-black">#{order.display_id}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-[9px] text-black font-semibold uppercase tracking-[0.14em]">Placed</dt>
                      <dd className="mt-1 text-sm font-medium text-black">{new Date(order.created_at).toDateString()}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-[9px] text-black font-semibold uppercase tracking-[0.14em]">
                        {units === 1 ? "Timepiece" : "Timepieces"}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-black">{units}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-[9px] text-black font-semibold uppercase tracking-[0.14em]">Total</dt>
                      <dd className="mt-1 text-sm font-bold text-black">
                        {convertToLocale({
                          amount: order.total,
                          currency_code: order.currency_code,
                        })}
                      </dd>
                    </div>
                  </dl>
                  {(() => {
                    const isCanceled = order.status === "canceled" || Boolean((order as unknown as { canceled_at?: string }).canceled_at)
                    let statusLabel = order.status
                    let badgeClass = "border-black bg-neutral-100 text-black"
                    let dotClass = "bg-neutral-600"

                    if (isCanceled) {
                      statusLabel = "CANCELED"
                      badgeClass = "border-red-300 bg-red-50 text-red-700"
                      dotClass = "bg-red-600"
                    } else if (order.fulfillment_status === "delivered") {
                      statusLabel = "DELIVERED"
                      badgeClass = "border-emerald-300 bg-emerald-50 text-emerald-800"
                      dotClass = "bg-emerald-600"
                    } else if (order.fulfillment_status === "shipped") {
                      statusLabel = "DISPATCHED"
                      badgeClass = "border-blue-300 bg-blue-50 text-blue-800"
                      dotClass = "bg-blue-600"
                    } else if (order.fulfillment_status === "partially_shipped") {
                      statusLabel = "PARTIALLY DISPATCHED"
                      badgeClass = "border-blue-300 bg-blue-50 text-blue-800"
                      dotClass = "bg-blue-600"
                    } else if (order.status === "completed") {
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

                {/* Line Items List */}
                <ul className="divide-y divide-border">
                  {order.items?.map((item) => (
                    <li key={item.id} className="flex items-center gap-5 px-5 py-5">
                      <Image
                        src={item.thumbnail || "/placeholder.png"}
                        alt={item.title || "Watch thumbnail"}
                        width={96}
                        height={96}
                        className="size-20 shrink-0 border border-border bg-paper object-cover md:size-24"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="eyebrow text-[9px] text-black font-semibold uppercase tracking-[0.14em]">Acquisition</p>
                        <p className="mt-1 font-display text-lg font-bold text-black leading-snug md:text-xl">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-black">
                          {item.variant_title !== "Default Variant" ? item.variant_title : ""}
                          {item.quantity > 1 ? ` · Qty ${item.quantity}` : ""}
                        </p>
                      </div>
                      <p className="shrink-0 text-sm font-bold text-black">
                        {convertToLocale({
                          amount: item.unit_price * item.quantity,
                          currency_code: order.currency_code,
                        })}
                      </p>
                    </li>
                  ))}
                </ul>

                {/* Card Footer */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border px-5 py-4">
                  <p className="text-xs font-medium text-black">
                    {order.shipping_methods?.[0]?.name || "Insured Express Delivery"}
                  </p>
                  <div className="flex items-center gap-3">
                    <LocalizedClientLink
                      href={`/order/${order.id}/confirmed`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-black border border-black px-3 py-1.5 hover:bg-neutral-100 transition-colors"
                    >
                      Receipt Page
                      <ArrowUpRight className="size-3.5" />
                    </LocalizedClientLink>
                    <LocalizedClientLink
                      href={`/account/orders/details/${order.id}`}
                      data-testid="order-details-link"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white bg-black px-3.5 py-1.5 hover:bg-neutral-800 transition-colors"
                    >
                      {order.fulfillment_status === "delivered" || order.fulfillment_status === "shipped" || order.status === "canceled"
                        ? "Order Details"
                        : "Order Details & Cancel"}
                      <ArrowUpRight className="size-3.5" />
                    </LocalizedClientLink>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default OrderOverview
