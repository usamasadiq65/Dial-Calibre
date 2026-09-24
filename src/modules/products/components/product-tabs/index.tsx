"use client"

import { useState } from "react"
import { HttpTypes } from "@medusajs/types"
import { adaptMedusaToWatch } from "@lib/util/watch-adapter"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

function Spec({ label, value }: { label: string; value?: string | undefined }) {
  if (!value) return null
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-neutral-300 py-3">
      <dt className="text-[11px] tracking-[0.14em] uppercase text-black font-extrabold">{label}</dt>
      <dd className="text-right text-sm font-bold text-black">{value}</dd>
    </div>
  )
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const [tab, setTab] = useState<"info" | "details" | "shipping">("info")
  const watch = adaptMedusaToWatch(product)
  const meta = watch.metadata

  return (
    <div>
      <div className="flex flex-wrap gap-8 border-b-2 border-neutral-200">
        {(
          [
            ["info", "Product information"],
            ["details", "Watch details"],
            ["shipping", "Shipping & delivery"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`-mb-[2px] border-b-2 pb-4 text-[11px] tracking-[0.18em] uppercase transition ${
              tab === key
                ? "border-black text-black font-extrabold"
                : "border-transparent text-neutral-600 font-bold hover:text-black"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-12 pt-10 md:grid-cols-2 md:gap-20">
        {tab === "info" ? (
          <>
            <div>
              <h2 className="text-2xl md:text-3xl font-sans font-bold text-black tracking-tight">About this timepiece</h2>
              <p className="mt-5 text-sm leading-relaxed text-black font-medium whitespace-pre-line">
                {product.description || "A pristine timepiece examined and verified by our watch specialists."}
              </p>
            </div>
            <dl className="border-t border-neutral-300">
              <Spec label="Condition" value={meta.condition} />
              <Spec label="Known imperfections" value={meta.imperfections} />
              <Spec label="Box and papers" value={meta.boxAndPapers} />
            </dl>
          </>
        ) : null}

        {tab === "details" ? (
          <>
            <div>
              <h2 className="text-2xl md:text-3xl font-sans font-bold text-black tracking-tight">Specifications</h2>
              <p className="mt-5 text-sm leading-relaxed text-black font-medium">
                Recorded during our examination of this individual watch. Where a field is not listed, we have not been able to confirm it.
              </p>
            </div>
            <dl className="border-t border-neutral-300">
              <Spec label="Maison" value={watch.maison} />
              <Spec label="Reference" value={watch.reference} />
              <Spec label="Approximate year" value={meta.year} />
              <Spec label="Movement" value={meta.movement} />
              <Spec label="Case size" value={meta.caseSize} />
              <Spec label="Material" value={meta.material} />
              <Spec label="Origin" value={meta.origin} />
            </dl>
          </>
        ) : null}

        {tab === "shipping" ? (
          <>
            <div>
              <h2 className="text-2xl md:text-3xl font-sans font-bold text-black tracking-tight">Shipping &amp; delivery</h2>
              <p className="mt-5 text-sm leading-relaxed text-black font-medium">
                Timepieces are dispatched with insured courier across Pakistan (3 to 7 working days) with doorstep Cash on Delivery (COD).
              </p>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-black font-medium">
              <p>
                Every watch is individually timed, examined, and photographed before dispatch. You inspect the parcel at your doorstep and settle payment via cash with the courier representative.
              </p>
              <p>
                Each piece is offered as an authenticated pre-owned timepiece in the condition described. To ensure complete confidence prior to placing an order, clients can book a live 1-on-1 video inspection with our horological team. All sales are final upon delivery acceptance.
              </p>
            </div>
          </>
        ) : null}
      </div>
    </div>
  )
}

export default ProductTabs
