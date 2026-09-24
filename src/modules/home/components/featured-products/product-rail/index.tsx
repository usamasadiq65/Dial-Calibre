import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ProductPreview from "@modules/products/components/product-preview"
import { ArrowRight } from "lucide-react"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products: pricedProducts },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      fields: "*variants.calculated_price",
    },
  })

  if (!pricedProducts || pricedProducts.length === 0) {
    return null
  }

  return (
    <section className="container-dc py-14 md:py-20 border-b border-border">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-10">
        <div>
          <p className="eyebrow text-signal">Featured Holdings</p>
          <h2 className="mt-3 text-[28px] md:text-[38px] font-display font-normal">
            {collection.title}
          </h2>
        </div>
        <LocalizedClientLink
          href={`/collections/${collection.handle}`}
          className="link-underline inline-flex items-center gap-2 text-sm text-foreground hover:text-signal"
        >
          View all in {collection.title}
          <ArrowRight className="size-4" strokeWidth={1.5} />
        </LocalizedClientLink>
      </div>

      <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {pricedProducts.map((product) => (
          <li key={product.id}>
            <ProductPreview product={product} region={region} isFeatured />
          </li>
        ))}
      </ul>
    </section>
  )
}

