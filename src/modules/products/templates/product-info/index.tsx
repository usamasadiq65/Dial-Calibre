import { HttpTypes } from "@medusajs/types"

import { adaptMedusaToWatch } from "@lib/util/watch-adapter"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

function safeString(val: unknown, fallback = ""): string {
  if (typeof val === "string") return val
  if (typeof val === "number") return String(val)
  return fallback
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  const watch = adaptMedusaToWatch(product)
  const isSold = watch.isSold

  const metaRecord = (product.metadata as Record<string, unknown> | null) || {}
  const maison = (safeString(metaRecord.brand) || safeString(metaRecord.maison) || product.collection?.title || "").trim()
  const reference = safeString(metaRecord.reference) || safeString(metaRecord.ref) || product.subtitle || ""
  const rawYear = safeString(metaRecord.year)
  const formattedYear = rawYear ? (rawYear.startsWith("c.") ? rawYear : `c. ${rawYear}`) : ""
  const caseSize = safeString(metaRecord.caseSize)

  // Strip brand name from title if title starts with brand name (e.g. "Aurelian Meridian Diver 300" -> "Meridian Diver 300")
  let displayTitle = product.title || ""
  if (maison && displayTitle.toLowerCase().startsWith(maison.toLowerCase())) {
    displayTitle = displayTitle.substring(maison.length).trim()
  }

  const tags: string[] = []
  if (metaRecord.material) {
    let mat = safeString(metaRecord.material) || ""
    if (mat.toLowerCase().includes("stainless steel")) mat = "STEEL"
    else if (mat.toLowerCase().includes("steel")) mat = "STEEL"
    tags.push(mat)
  }
  if (metaRecord.movement) {
    const mov = safeString(metaRecord.movement) || ""
    if (mov.toLowerCase().includes("automatic")) tags.push("AUTOMATIC")
    else if (mov.toLowerCase().includes("manual")) tags.push("MANUAL WIND")
    else tags.push(mov.toUpperCase())
  }
  if (metaRecord.boxAndPapers) {
    tags.push(safeString(metaRecord.boxAndPapers)!.toUpperCase())
  }

  const cleanTags = Array.from(new Set(tags.filter(Boolean)))

  return (
    <div id="product-info" className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2.5">
        <p className="eyebrow text-[11px] tracking-[0.18em] uppercase font-bold text-black">
          {maison}
        </p>
        {isSold && (
          <span className="bg-black text-white px-2.5 py-0.5 text-[10px] font-extrabold tracking-[0.2em] uppercase border border-black shadow-sm">
            SOLD
          </span>
        )}
      </div>

      <h1
        className="font-sans text-[34px] md:text-[44px] font-bold tracking-tight text-black leading-[1.1] mt-0.5"
        data-testid="product-title"
      >
        {displayTitle}
      </h1>

      <p className="text-xs md:text-sm text-black font-medium mt-1 font-sans">
        {reference ? `Ref. ${reference}` : ""}
        {formattedYear ? ` · ${formattedYear}` : ""}
        {caseSize ? ` · ${caseSize}` : ""}
      </p>

      {cleanTags.length > 0 ? (
        <ul className="mt-3 flex flex-wrap gap-2">
          {cleanTags.map((t) => (
            <li
              key={t}
              className="border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-[10px] tracking-[0.14em] uppercase text-black font-bold"
            >
              {t}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export default ProductInfo

