import { NextRequest, NextResponse } from "next/server"
import { listProducts } from "@lib/data/products"
import { adaptMedusaToWatch } from "@lib/util/watch-adapter"
import { getProductPrice } from "@lib/util/get-product-price"
import { MAISON_COLLECTIONS } from "@lib/constants/maison-collections"

// In-memory cache for search responses with a 60-second TTL to avoid duplicate backend queries
const searchCache = new Map<string, { timestamp: number; data: unknown }>()
const SEARCH_CACHE_TTL_MS = 60 * 1000

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const q = searchParams.get("q") || ""
  const countryCode = searchParams.get("countryCode") || "pk"
  const searchTerm = q.trim().toLowerCase()

  // Require a minimum query length of 2 characters before querying backend
  if (!searchTerm || searchTerm.length < 2) {
    return NextResponse.json({ products: [], suggestions: [] })
  }

  const cacheKey = `${countryCode}:${searchTerm}`
  const cached = searchCache.get(cacheKey)
  if (cached && Date.now() - cached.timestamp < SEARCH_CACHE_TTL_MS) {
    return NextResponse.json(cached.data)
  }

  try {
    // 1. Leverage server-side filtering using Medusa v2 'q' parameter with a tight limit (12 items)
    const { response } = await listProducts({
      pageParam: 1,
      queryParams: {
        q: searchTerm,
        limit: 12,
      },
      countryCode,
    })

    const matchingProducts = response.products || []

    // 2. Rank: items where title or maison starts with the search term come first
    matchingProducts.sort((a, b) => {
      const watchA = adaptMedusaToWatch(a)
      const watchB = adaptMedusaToWatch(b)
      const metaA = (a.metadata as Record<string, unknown>) || {}
      const metaB = (b.metadata as Record<string, unknown>) || {}

      const titleA = (watchA.name || a.title || "").toLowerCase()
      const titleB = (watchB.name || b.title || "").toLowerCase()
      const maisonA = (watchA.maison || (metaA.maison as string) || (metaA.brand as string) || "").toLowerCase()
      const maisonB = (watchB.maison || (metaB.maison as string) || (metaB.brand as string) || "").toLowerCase()

      const startsA = titleA.startsWith(searchTerm) || maisonA.startsWith(searchTerm)
      const startsB = titleB.startsWith(searchTerm) || maisonB.startsWith(searchTerm)

      if (startsA && !startsB) return -1
      if (!startsA && startsB) return 1
      return 0
    })

    // 3. Format top 5 results for search popover
    const results = matchingProducts.slice(0, 5).map((product) => {
      const watch = adaptMedusaToWatch(product)
      const { cheapestPrice } = getProductPrice({ product })
      return {
        id: product.id,
        handle: watch.slug,
        title: watch.name,
        maison: watch.maison,
        image: watch.image,
        reference: watch.reference,
        price: cheapestPrice?.calculated_price || watch.price,
      }
    })

    // 4. Compute matching brand/maison suggestions from results and curated collections
    const suggestionSet = new Set<string>()

    // Check curated collections
    for (const c of MAISON_COLLECTIONS) {
      if (c.label.toLowerCase().includes(searchTerm) || c.brandKey.toLowerCase().includes(searchTerm)) {
        suggestionSet.add(c.label)
      }
    }

    // Add maisons from matching products
    for (const p of matchingProducts) {
      const w = adaptMedusaToWatch(p)
      const meta = (p.metadata as Record<string, unknown>) || {}
      const maison = w.maison || (meta.maison as string) || (meta.brand as string) || ""
      if (maison && maison.toLowerCase().includes(searchTerm)) {
        suggestionSet.add(maison)
      }
    }

    const payload = {
      products: results,
      suggestions: Array.from(suggestionSet).slice(0, 4),
    }

    // Cache the result
    searchCache.set(cacheKey, { timestamp: Date.now(), data: payload })

    // Clean up stale cache entries if cache size grows large (> 200 items).
    if (searchCache.size > 200) {
      const now = Date.now()
      searchCache.forEach((val, key) => {
        if (now - val.timestamp > SEARCH_CACHE_TTL_MS) {
          searchCache.delete(key)
        }
      })
    }

    return NextResponse.json(payload)
  } catch (error) {
    console.error("Search API error:", error)
    return NextResponse.json({ products: [], suggestions: [] }, { status: 500 })
  }
}
