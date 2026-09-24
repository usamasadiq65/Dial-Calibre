import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Product from "../product-preview"

type RelatedProductsProps = {
  product: HttpTypes.StoreProduct
  countryCode: string
}

export default async function RelatedProducts({
  product,
  countryCode,
}: RelatedProductsProps) {
  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  // edit this function to define your related products logic
  const queryParams: HttpTypes.StoreProductListParams = {}
  if (region?.id) {
    queryParams.region_id = region.id
  }
  if (product.collection_id) {
    queryParams.collection_id = [product.collection_id]
  }
  if (product.tags) {
    queryParams.tag_id = product.tags
      .map((t) => t.id)
      .filter(Boolean) as string[]
  }
  queryParams.is_giftcard = false

  // Fetch products and exclude current watch
  const { response: { products: allProducts } } = await listProducts({
    queryParams: { limit: 12 },
    countryCode,
  })

  let related = allProducts.filter((p) => p.id !== product.id)
  if (related.length > 4) {
    related = related.slice(0, 4)
  }

  if (!related.length) {
    return null
  }

  return (
    <div>
      <div className="flex items-end justify-between gap-6 mb-10">
        <div>
          <p className="eyebrow text-signal">You may also consider</p>
          <h2 className="mt-3 text-3xl md:text-[38px] font-sans tracking-tight font-medium">Related timepieces</h2>
        </div>
        <LocalizedClientLink
          href="/store"
          className="link-underline hidden text-xs uppercase tracking-widest md:inline-block font-medium"
        >
          View all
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
