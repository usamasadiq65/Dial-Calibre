"use server"

import { sdk } from "@lib/config"
import { HttpTypes } from "@medusajs/types"
import { getProductPrice } from "@lib/util/get-product-price"
import { getAuthHeaders } from "./cookies"

export type BackendWishlistItem = {
  id: string
  product_id: string
  variant_id?: string | null
}

export type BackendWishlist = {
  id: string
  customer_id: string
  items?: BackendWishlistItem[]
}

export const getCustomerWishlist = async (): Promise<BackendWishlist | null> => {
  const authHeaders = await getAuthHeaders()
  if (!authHeaders || !("authorization" in authHeaders)) return null

  return await sdk.client
    .fetch<{ wishlist: BackendWishlist }>(`/store/wishlists/me`, {
      method: "GET",
      headers: authHeaders,
      cache: "no-store",
    })
    .then(({ wishlist }) => wishlist)
    .catch(() => null)
}

export const addToCustomerWishlist = async (
  productId: string,
  variantId?: string
): Promise<BackendWishlist | null> => {
  const authHeaders = await getAuthHeaders()
  if (!authHeaders || !("authorization" in authHeaders)) return null

  return await sdk.client
    .fetch<{ wishlist: BackendWishlist }>(`/store/wishlists/me/items`, {
      method: "POST",
      body: { product_id: productId, variant_id: variantId },
      headers: authHeaders,
      cache: "no-store",
    })
    .then(({ wishlist }) => wishlist)
    .catch(() => null)
}

export const removeFromCustomerWishlist = async (
  productIdOrItemId: string
): Promise<BackendWishlist | null> => {
  const authHeaders = await getAuthHeaders()
  if (!authHeaders || !("authorization" in authHeaders)) return null

  return await sdk.client
    .fetch<{ wishlist: BackendWishlist }>(
      `/store/wishlists/me/items/${productIdOrItemId}`,
      {
        method: "DELETE",
        headers: authHeaders,
        cache: "no-store",
      }
    )
    .then(({ wishlist }) => wishlist)
    .catch(() => null)
}

export const syncGuestWishlistToCustomer = async (
  items: Array<{ product_id: string; variant_id?: string }>
): Promise<BackendWishlist | null> => {
  const authHeaders = await getAuthHeaders()
  if (!authHeaders || !("authorization" in authHeaders)) return null

  return await sdk.client
    .fetch<{ wishlist: BackendWishlist }>(`/store/wishlists/me/sync`, {
      method: "POST",
      body: { items },
      headers: authHeaders,
      cache: "no-store",
    })
    .then(({ wishlist }) => wishlist)
    .catch(() => null)
}

export type FormattedWishlistItem = {
  id: string
  handle: string
  title: string
  maison?: string
  price?: string
  image?: string
  reference?: string
  year?: string
  condition?: string
}

export const fetchCustomerWishlistItems = async (): Promise<FormattedWishlistItem[] | null> => {
  const wishlist = await getCustomerWishlist()
  if (!wishlist || !wishlist.items) return null

  const items: FormattedWishlistItem[] = []
  for (const item of wishlist.items) {
    const product = (item as unknown as { product?: HttpTypes.StoreProduct }).product
    if (!product) continue

    const meta = (product.metadata as Record<string, unknown>) || {}
    const { cheapestPrice } = getProductPrice({ product })

    items.push({
      id: product.id,
      handle: product.handle || item.product_id,
      title: product.title || "Timepiece",
      maison: String(meta.maison || meta.brand || product.collection?.title || ""),
      price: cheapestPrice?.calculated_price || undefined,
      image: product.thumbnail || product.images?.[0]?.url || "/assets/editorial-watchmaker.jpg",
      reference: String(meta.reference || meta.ref || product.subtitle || ""),
      year: meta.year ? String(meta.year) : "",
      condition: meta.condition ? String(meta.condition) : (meta.tag ? String(meta.tag) : ""),
    })
  }

  return items
}
