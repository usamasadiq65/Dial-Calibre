import { listProducts } from "@lib/data/products"
import { retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import { HttpTypes } from "@medusajs/types"
import ProductActions from "@modules/products/components/product-actions"

/**
 * Fetches real time pricing, active cart, and authenticated customer for a product and renders the product actions component.
 */
export default async function ProductActionsWrapper({
  id,
  region,
  initialProduct,
}: {
  id: string
  region: HttpTypes.StoreRegion
  initialProduct?: HttpTypes.StoreProduct
}) {
  const [product, cart, customer] = await Promise.all([
    initialProduct
      ? Promise.resolve(initialProduct)
      : listProducts({
          queryParams: { id: [id] },
          regionId: region.id,
        }).then(({ response }) => response.products[0]),
    retrieveCart().catch(() => null),
    retrieveCustomer().catch(() => null),
  ])

  if (!product) {
    return null
  }

  return (
    <ProductActions
      product={product}
      region={region}
      cart={cart}
      customer={customer}
    />
  )
}
