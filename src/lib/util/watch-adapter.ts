import { HttpTypes } from "@medusajs/types"
import { getProductPrice } from "./get-product-price"

export type WatchMetadata = {
  condition?: string
  year?: string
  movement?: string
  caseSize?: string
  material?: string
  origin?: string
  boxAndPapers?: string
  imperfections?: string
}

export type WatchProduct = {
  id: string
  slug: string
  maison: string
  name: string
  reference: string
  amount: number
  currency: string
  price: string
  image: string
  images: string[]
  tag?: string
  collection: string
  collectionTitle: string
  category: string
  tags: string[]
  description: string
  metadata: WatchMetadata
  addedAt: string
  inventoryQuantity: number
  inStock: boolean
  isSold: boolean
  rawProduct: HttpTypes.StoreProduct
}

function safeString(val: unknown): string | undefined {
  if (typeof val === "string" && val.trim().length > 0) {
    return val.trim()
  }
  if (typeof val === "number") {
    return String(val)
  }
  return undefined
}

/**
 * Normalizes a Medusa StoreProduct into a WatchProduct format for Dial Calibre UI components.
 * STRICT RULE: Maps only real backend data. Never fabricates missing watch specs (years, movements, case sizes, etc.).
 */
export function adaptMedusaToWatch(
  product: HttpTypes.StoreProduct,
  variantId?: string
): WatchProduct {
  const { cheapestPrice, variantPrice } = getProductPrice({
    product,
    variantId,
  })

  const priceObj = variantPrice || cheapestPrice

  const metaRecord = (product.metadata as Record<string, unknown> | null) || {}

  // 1. Maison / Brand mapping
  const maison =
    safeString(metaRecord.maison) ||
    safeString(metaRecord.brand) ||
    safeString(product.collection?.title) ||
    ""

  // 2. Reference Number mapping
  const reference =
    safeString(metaRecord.reference) ||
    safeString(metaRecord.ref) ||
    safeString(product.subtitle) ||
    ""

  // 3. Watch Metadata - ONLY include properties if real data exists in backend metadata
  const watchMeta: WatchMetadata = {}
  
  const condition = safeString(metaRecord.condition)
  if (condition) watchMeta.condition = condition

  const year = safeString(metaRecord.year)
  if (year) watchMeta.year = year

  const movement = safeString(metaRecord.movement)
  if (movement) watchMeta.movement = movement

  const caseSize = safeString(metaRecord.caseSize)
  if (caseSize) watchMeta.caseSize = caseSize

  const material = safeString(metaRecord.material)
  if (material) watchMeta.material = material

  const origin = safeString(metaRecord.origin)
  if (origin) watchMeta.origin = origin

  const boxAndPapers = safeString(metaRecord.boxAndPapers)
  if (boxAndPapers) watchMeta.boxAndPapers = boxAndPapers

  const imperfections = safeString(metaRecord.imperfections)
  if (imperfections) watchMeta.imperfections = imperfections

  // 4. Image gallery normalization
  const imageList: string[] = []
  if (product.thumbnail) {
    imageList.push(product.thumbnail)
  }
  if (product.images && Array.isArray(product.images)) {
    product.images.forEach((img) => {
      if (img?.url && !imageList.includes(img.url)) {
        imageList.push(img.url)
      }
    })
  }

  const primaryImage = imageList[0] || "/assets/product-1.jpg"

  // 5. Tag / Badge mapping
  const tag = safeString(metaRecord.tag) || watchMeta.condition

  // 6. Inventory calculation across variants (1 stock per unique luxury timepiece)
  let inventoryQuantity = 0
  let isManaged = false
  let allowBackorder = false

  if (product.variants && Array.isArray(product.variants)) {
    product.variants.forEach((v) => {
      if (typeof v.inventory_quantity === "number") {
        inventoryQuantity += v.inventory_quantity
      } else if (!v.manage_inventory) {
        inventoryQuantity += 1 // unmanaged fallback
      }
      if (v.manage_inventory) isManaged = true
      if (v.allow_backorder) allowBackorder = true
    })
  }

  // A watch is in stock only if it has positive inventory or allows backorders
  const inStock = allowBackorder || (!isManaged ? inventoryQuantity > 0 : inventoryQuantity > 0)
  const isSold = !inStock

  // 7. Tags mapping
  const tags: string[] = []
  if (product.tags && Array.isArray(product.tags)) {
    product.tags.forEach((t) => {
      if (t.value) tags.push(t.value)
    })
  }

  return {
    id: product.id,
    slug: product.handle || product.id,
    maison,
    name: product.title || "",
    reference,
    amount: priceObj?.calculated_price_number || 0,
    currency: priceObj?.currency_code?.toUpperCase() || "EUR",
    price: priceObj?.calculated_price || "",
    image: primaryImage,
    images: imageList.length ? imageList : [primaryImage],
    tag,
    collection: product.collection?.handle || product.collection_id || "",
    collectionTitle: product.collection?.title || "",
    category: product.categories?.[0]?.handle || "",
    tags,
    description: product.description || "",
    metadata: watchMeta,
    addedAt: typeof product.created_at === "string" ? product.created_at : new Date().toISOString(),
    inventoryQuantity,
    inStock,
    isSold,
    rawProduct: product,
  }
}

/**
 * Normalizes an array of Medusa StoreProducts into WatchProduct objects.
 */
export function adaptMedusaProductsToWatch(
  products: HttpTypes.StoreProduct[]
): WatchProduct[] {
  if (!products || !Array.isArray(products)) return []
  return products.map((p) => adaptMedusaToWatch(p))
}
