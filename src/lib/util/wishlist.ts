import {
  addToCustomerWishlist,
  removeFromCustomerWishlist,
  fetchCustomerWishlistItems,
  syncGuestWishlistToCustomer,
} from "@lib/data/wishlist"

export type WishlistItem = {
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

const DISCARDED_HANDLES = new Set([
  "aurelian-meridian-diver-300",
  "vaucler-petit-seconde-blanc",
  "hallstrom-circuit-chronograph",
  "norden-titan-integrale-39",
  "ferro-and-sons-openwork-automatic",
  "vaucler-aria-perle-29",
  "norden-titan-integrale-41",
  "ferro-and-sons-openwork-skeleton-gmt",
  "aurelian-meridian-diver-noir",
  "hallstrom-circuit-panda-steel",
  "vaucler-petit-seconde-noir",
  "vaucler-aria-perle-bracelet",
])

export const getWishlist = (): WishlistItem[] => {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem("dc_wishlist")
    if (!raw) return []
    const parsed: WishlistItem[] = JSON.parse(raw)
    // Automatically purge old discarded dummy watches from local storage
    const filtered = parsed.filter(
      (item) =>
        item &&
        !DISCARDED_HANDLES.has(item.handle) &&
        !item.handle?.startsWith("vaucler-") &&
        !item.handle?.startsWith("aurelian-") &&
        !item.handle?.startsWith("hallstrom-") &&
        !item.handle?.startsWith("norden-") &&
        !item.handle?.startsWith("ferro-") &&
        !item.title?.toLowerCase().includes("vaucler")
    )
    if (filtered.length !== parsed.length) {
      localStorage.setItem("dc_wishlist", JSON.stringify(filtered))
    }
    return filtered
  } catch {
    return []
  }
}

export const isInWishlist = (idOrHandle: string): boolean => {
  const list = getWishlist()
  return list.some((item) => item.id === idOrHandle || item.handle === idOrHandle)
}

export const toggleWishlistItem = (item: WishlistItem): boolean => {
  if (typeof window === "undefined") return false
  const list = getWishlist()
  const existsIndex = list.findIndex(
    (i) => i.id === item.id || i.handle === item.handle
  )

  let updated: WishlistItem[] = []
  let nowAdded = false
  if (existsIndex >= 0) {
    updated = list.filter((_, idx) => idx !== existsIndex)
    nowAdded = false
  } else {
    updated = [item, ...list]
    nowAdded = true
  }

  try {
    localStorage.setItem("dc_wishlist", JSON.stringify(updated))
    window.dispatchEvent(new Event("dc_wishlist_updated"))
  } catch (e) {
    console.error("Failed to save wishlist item", e)
  }

  // Async background sync for authenticated customer session
  if (nowAdded) {
    addToCustomerWishlist(item.id).catch(() => null)
  } else {
    removeFromCustomerWishlist(item.id).catch(() => null)
  }

  return nowAdded
}

/**
 * Synchronizes local guest items with the authenticated customer's backend wishlist
 * and returns the combined, up-to-date wishlist.
 */
export const syncWishlistWithBackend = async (): Promise<WishlistItem[] | null> => {
  if (typeof window === "undefined") return null
  try {
    const localItems = getWishlist()

    // 1. If we have local items, attempt to sync them to the customer's account
    if (localItems.length > 0) {
      await syncGuestWishlistToCustomer(
        localItems.map((item) => ({ product_id: item.id }))
      ).catch(() => null)
    }

    // 2. Fetch the authoritative customer wishlist from the backend
    const serverItems = await fetchCustomerWishlistItems()
    if (!serverItems) {
      // User is not authenticated, local storage remains the source of truth
      return localItems
    }

    // 3. For authenticated users, the server is the source of truth.
    // Stale or discarded dummy items from local storage are pruned.
    localStorage.setItem("dc_wishlist", JSON.stringify(serverItems))
    window.dispatchEvent(new Event("dc_wishlist_updated"))
    return serverItems
  } catch (err) {
    console.error("Failed to sync wishlist with backend", err)
    return null
  }
}
