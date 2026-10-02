import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Product from "../product-preview"

type RelatedProductsProps = {
  product: HttpTypes.StoreProduct
  countryCode: string
}

function getProductBrand(p: HttpTypes.StoreProduct): string {
  const meta = (p.metadata || {}) as Record<string, unknown>
  const safeString = (val: unknown): string => (typeof val === "string" ? val.trim() : "")

  const fromMeta = safeString(meta.brand) || safeString(meta.maison)
  if (fromMeta) return fromMeta.toLowerCase()

  if (p.collection?.title) {
    return p.collection.title.trim().toLowerCase()
  }

  const title = (p.title || "").trim()
  if (title) {
    const lowerTitle = title.toLowerCase()
    if (lowerTitle.startsWith("tag heuer")) return "tag heuer"
    if (lowerTitle.startsWith("west end") || lowerTitle.startsWith("western")) return "western"
    if (lowerTitle.startsWith("louis vuitton")) return "louis vuitton"
    return title.split(" ")[0].toLowerCase()
  }

  return ""
}

const isWatch = (p: { handle?: string | null; title?: string | null }) =>
  !["sweatshirt", "t-shirt", "sweatpants", "shorts"].includes(
    p.handle?.toLowerCase() || ""
  ) && !p.title?.toLowerCase().includes("medusa")

export default async function RelatedProducts({
  product,
  countryCode,
}: RelatedProductsProps) {
  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  const targetBrand = getProductBrand(product)
  const targetCollectionId = product.collection_id

  // 1. If collection_id exists, fetch products from the same collection first
  let collectionProducts: HttpTypes.StoreProduct[] = []
  if (targetCollectionId) {
    try {
      const { response } = await listProducts({
        queryParams: {
          collection_id: [targetCollectionId],
          limit: 10,
          is_giftcard: false,
        },
        countryCode,
      })
      collectionProducts = response.products || []
    } catch {
      // Fallback to catalog search
    }
  }

  // 2. Fetch wider product catalog to find same-brand pieces or backfill
  const { response: { products: allCatalog } } = await listProducts({
    queryParams: {
      limit: 50,
      is_giftcard: false,
    },
    countryCode,
  })

  // Map to hold same-brand matches uniquely
  const brandMatchesMap = new Map<string, HttpTypes.StoreProduct>()
  const otherWatchesMap = new Map<string, HttpTypes.StoreProduct>()

  // Add same-collection products
  for (const p of collectionProducts) {
    if (p.id !== product.id && isWatch(p)) {
      brandMatchesMap.set(p.id, p)
    }
  }

  // Evaluate wider catalog
  for (const p of allCatalog || []) {
    if (p.id === product.id || !isWatch(p)) continue

    const sameCollection = targetCollectionId && p.collection_id === targetCollectionId
    const sameBrand = targetBrand && getProductBrand(p) === targetBrand

    if (sameCollection || sameBrand) {
      brandMatchesMap.set(p.id, p)
    } else if (!brandMatchesMap.has(p.id)) {
      otherWatchesMap.set(p.id, p)
    }
  }

  const brandMatches = Array.from(brandMatchesMap.values())
  const otherWatches = Array.from(otherWatchesMap.values())

  // Prioritize same-brand / same-collection timepieces first (up to 4)
  let related: HttpTypes.StoreProduct[] = brandMatches.slice(0, 4)

  // Smart backfill: if fewer than 4 brand matches exist, backfill remaining slots from other watches
  if (related.length < 4) {
    const needed = 4 - related.length
    const backfill = otherWatches.slice(0, needed)
    related = [...related, ...backfill]
  }

  if (!related.length) {
    return null
  }

  const viewAllHref = targetCollectionId && product.collection?.handle
    ? `/collections/${product.collection.handle}`
    : "/store"

  const collectionTitle = product.collection?.title || ""

  return (
    <div>
      <div className="flex items-end justify-between gap-6 mb-10">
        <div>
          <p className="eyebrow text-signal">You may also consider</p>
          <h2 className="mt-3 text-3xl md:text-[38px] font-sans tracking-tight font-medium">Related timepieces</h2>
        </div>
        <LocalizedClientLink
          href={viewAllHref}
          className="link-underline hidden text-xs uppercase tracking-widest md:inline-block font-medium"
        >
          {collectionTitle ? `View all ${collectionTitle}` : "View all"}
        </LocalizedClientLink>
      </div>

      <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((p) => (
          <li key={p.id}>
            <Product region={region} product={p} />
          </li>
        ))}
      </ul>
    </div>
  )
}
