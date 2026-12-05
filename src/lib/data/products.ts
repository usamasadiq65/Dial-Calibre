"use server"

import { matchesMaisonBrand } from "@lib/constants/maison-collections"
import { sdk } from "@lib/config"
import { OptionValueIds } from "@lib/util/product-option-filters"
import { sortProducts } from "@lib/util/sort-products"
import { HttpTypes } from "@medusajs/types"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import { getAuthHeaders, getCacheOptions } from "./cookies"
import { getRegion, retrieveRegion } from "./regions"

type ProductListQueryParams = (HttpTypes.FindParams &
  HttpTypes.StoreProductListParams) & {
  options?: string[]
  option_value_id?: string | string[]
}

export const listProducts = async ({
  pageParam = 1,
  queryParams,
  countryCode,
  regionId,
  fresh = false,
}: {
  pageParam?: number
  queryParams?: ProductListQueryParams
  countryCode?: string
  regionId?: string
  fresh?: boolean
}): Promise<{
  response: { products: HttpTypes.StoreProduct[]; count: number }
  nextPage: number | null
  queryParams?: ProductListQueryParams
}> => {
  if (!countryCode && !regionId) {
    throw new Error("Country code or region ID is required")
  }

  const limit = queryParams?.limit || 12
  const _pageParam = Math.max(pageParam, 1)
  const offset = _pageParam === 1 ? 0 : (_pageParam - 1) * limit

  let region: HttpTypes.StoreRegion | undefined | null

  if (countryCode) {
    region = await getRegion(countryCode)
  } else {
    region = await retrieveRegion(regionId!)
  }

  if (!region) {
    return {
      response: { products: [], count: 0 },
      nextPage: null,
    }
  }

  const headers = {
    ...(await getAuthHeaders()),
  }

  const next = {
    ...(await getCacheOptions("products")),
  }

  return sdk.client
    .fetch<{ products: HttpTypes.StoreProduct[]; count: number }>(
      `/store/products`,
      {
        method: "GET",
        query: {
          limit,
          offset,
          region_id: region?.id,
          fields:
            "*variants.calculated_price,+variants.inventory_quantity,+variants.manage_inventory,+variants.allow_backorder,*variants.images,*variants.options,+metadata,+tags,*categories,",
          ...queryParams,
        },
        headers,
        ...(fresh ? {} : { next }),
        cache: fresh || process.env.NODE_ENV === "development" ? "no-store" : "force-cache",
      }
    )
    .then(({ products, count }) => {
      const watchProducts = products.filter(
        (p) =>
          !["sweatshirt", "t-shirt", "sweatpants", "shorts"].includes(
            p.handle?.toLowerCase() || ""
          ) && !p.title?.toLowerCase().includes("medusa")
      )

      const nextPage = count > offset + limit ? pageParam + 1 : null

      return {
        response: {
          products: watchProducts,
          count,
        },
        nextPage: nextPage,
        queryParams,
      }
    })
    .catch((error) => {
      if (fresh) throw error
      return { response: { products: [], count: 0 }, nextPage: null, queryParams }
    })
}

/** Fetch catalog pages in small concurrent batches for local filtering and sorting. */
export const listAllProducts = async ({
  countryCode,
  queryParams,
  fresh = false,
}: {
  countryCode: string
  queryParams?: ProductListQueryParams
  fresh?: boolean
}): Promise<HttpTypes.StoreProduct[]> => {
  const pageSize = 100
  const concurrentPages = 4
  const firstPage = await listProducts({
    countryCode,
    pageParam: 1,
    queryParams: { ...queryParams, offset: 0, limit: pageSize },
    fresh,
  })
  const products = new Map(
    firstPage.response.products.map((product) => [product.id, product])
  )
  const totalPages = Math.ceil(firstPage.response.count / pageSize)

  for (let firstBatchPage = 2; firstBatchPage <= totalPages; firstBatchPage += concurrentPages) {
    const batchPages = Array.from(
      { length: Math.min(concurrentPages, totalPages - firstBatchPage + 1) },
      (_, index) => firstBatchPage + index
    )
    const responses = await Promise.all(
      batchPages.map((pageParam) =>
        listProducts({
          countryCode,
          pageParam,
          queryParams: {
            ...queryParams,
            offset: (pageParam - 1) * pageSize,
            limit: pageSize,
          },
          fresh,
        })
      )
    )

    for (const { response } of responses) {
      for (const product of response.products) products.set(product.id, product)
    }
  }

  return Array.from(products.values())
}

/**
 * Paginate straightforward collection/category listings through Medusa.
 * Listings that need client-side filtering or sorting still load the full result set.
 */
export const listProductsWithSort = async ({
  page = 1,
  queryParams,
  sortBy = "created_at",
  countryCode,
  optionValueIds,
  q,
}: {
  page?: number
  queryParams?: ProductListQueryParams
  sortBy?: SortOptions
  countryCode: string
  optionValueIds?: OptionValueIds
  q?: string
}): Promise<{
  response: { products: HttpTypes.StoreProduct[]; count: number }
  nextPage: number | null
  queryParams?: ProductListQueryParams
}> => {
  const limit = queryParams?.limit || 12
  const optionFilters = Array.from(
    new Set((optionValueIds || []).filter(Boolean))
  )

  const canPaginateAtApi =
    sortBy === "created_at" &&
    !q?.trim() &&
    optionFilters.length === 0 &&
    Boolean(
      queryParams?.collection_id?.length || queryParams?.category_id?.length
    )

  if (canPaginateAtApi) {
    const pageResult = await listProducts({
      countryCode,
      pageParam: page,
      queryParams: {
        ...queryParams,
        limit,
        order: "-created_at",
      },
    })

    return {
      ...pageResult,
      queryParams,
    }
  }

  const watchFacetFilters = optionFilters.filter((f) => f.includes(":"))
  const rawOptionValueIds = optionFilters.filter((f) => !f.includes(":"))

  const allProducts = await listAllProducts({
    countryCode,
    queryParams: {
      ...queryParams,
      ...(q ? { q } : {}),
      ...(rawOptionValueIds.length ? { option_value_id: rawOptionValueIds } : {}),
    },
  })

  // Filter products by q search term if provided
  let filteredProducts = allProducts
  if (q && q.trim().length > 0) {
    const searchTerm = q.trim().toLowerCase()
    filteredProducts = filteredProducts.filter((p) => {
      const meta = (p.metadata as Record<string, unknown>) || {}
      const title = (p.title || "").toLowerCase()
      const handle = (p.handle || "").toLowerCase()
      const desc = (p.description || "").toLowerCase()
      const maison = String(meta.maison || meta.brand || p.collection?.title || "").toLowerCase()
      const reference = String(meta.reference || "").toLowerCase()
      const collection = (p.collection?.title || "").toLowerCase()

      return (
        title.includes(searchTerm) ||
        handle.includes(searchTerm) ||
        desc.includes(searchTerm) ||
        maison.includes(searchTerm) ||
        reference.includes(searchTerm) ||
        collection.includes(searchTerm)
      )
    })
  }

  // Filter products by watch facets if any are selected
  if (watchFacetFilters.length > 0) {
    const filtersByKey: Record<string, string[]> = {}
    for (const filterStr of watchFacetFilters) {
      const decoded = decodeURIComponent(filterStr)
      const [key, ...rest] = decoded.split(":")
      const val = rest.join(":")
      if (key && val) {
        const lowerKey = key.toLowerCase().trim()
        if (!filtersByKey[lowerKey]) {
          filtersByKey[lowerKey] = []
        }
        filtersByKey[lowerKey].push(val.toLowerCase().trim())
      }
    }

    filteredProducts = filteredProducts.filter((p) => {
      const meta = (p.metadata as Record<string, unknown>) || {}
      const handle = (p.handle || "").toLowerCase()
      const title = (p.title || "").toLowerCase()

      return Object.entries(filtersByKey).every(([key, allowedValues]) => {
        if (key === "maison" || key === "brand") {
          return allowedValues.some((value) => matchesMaisonBrand(p, value))
        } else if (key === "collection") {
          const catHandles = (p.categories || []).map((c) => (c.handle || "").toLowerCase())
          const collHandle = (p.collection?.handle || "").toLowerCase()
          const collTitle = (p.collection?.title || "").toLowerCase()
          return allowedValues.some(
            (val) =>
              catHandles.includes(val) ||
              collHandle.includes(val) ||
              collTitle.includes(val) ||
              handle.includes(val) ||
              title.includes(val)
          )
        } else if (key === "movement") {
          const mov = String(meta.movement || "").toLowerCase().trim()
          return allowedValues.some((val) => {
            if (val === "automatic") {
              return (
                mov.includes("automatic") ||
                mov.includes("mechanical") ||
                mov.includes("calibre") ||
                mov.includes("auto")
              )
            }
            if (val === "quartz") {
              return mov.includes("quartz")
            }
            if (val === "hand-winding" || val === "manual") {
              return (
                mov.includes("hand-winding") ||
                mov.includes("manual") ||
                mov.includes("hand")
              )
            }
            return mov.includes(val) || val.includes(mov)
          })
        } else if (key === "material") {
          const mat = String(meta.material || "").toLowerCase().trim()
          return allowedValues.some((val) => {
            if (val.includes("two-tone")) {
              return (
                mat.includes("two-tone") ||
                (mat.includes("steel") && mat.includes("gold"))
              )
            }
            if (val.includes("gold")) {
              return mat.includes("gold")
            }
            if (val.includes("steel")) {
              return mat.includes("steel")
            }
            return mat.includes(val) || val.includes(mat)
          })
        } else if (key === "condition") {
          const cond = String(meta.condition || "").toLowerCase().trim()
          return allowedValues.some(
            (val) => cond === val || cond.includes(val) || val.includes(cond)
          )
        }
        return true
      })
    })
  }

  const sortedProducts = sortProducts(filteredProducts, sortBy)

  const currentPageNumber = Number.isFinite(page) ? Math.max(1, Math.floor(page)) : 1
  const pageParam = (currentPageNumber - 1) * limit

  const filteredCount = filteredProducts.length

  const nextPage = filteredCount > pageParam + limit ? currentPageNumber + 1 : null

  const paginatedProducts = sortedProducts.slice(pageParam, pageParam + limit)

  return {
    response: {
      products: paginatedProducts,
      count: filteredCount,
    },
    nextPage,
    queryParams,
  }
}
