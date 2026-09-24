"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback, useMemo, useState } from "react"
import { SlidersHorizontal, X } from "lucide-react"

import {
  OPTION_VALUE_QUERY_KEY,
  parseOptionValueIds,
} from "@lib/util/product-option-filters"
import OptionsPicker from "./options-picker"
import SortProducts, { SortOptions } from "./sort-products"

type RefinementListProps = {
  sortBy: SortOptions
  search?: boolean
  hideOptionsPicker?: boolean
  "data-testid"?: string
}

const RefinementList = ({
  sortBy,
  hideOptionsPicker = false,
  "data-testid": dataTestId,
}: RefinementListProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)

  const updateQueryParams = useCallback(
    (updater: (params: URLSearchParams) => void) => {
      const params = new URLSearchParams(searchParams.toString())
      updater(params)

      params.delete("page")

      const queryString = params.toString()
      const currentQuery = searchParams.toString()
      const nextPath = queryString ? `${pathname}?${queryString}` : pathname
      const currentPath = currentQuery
        ? `${pathname}?${currentQuery}`
        : pathname

      if (nextPath !== currentPath) {
        router.push(nextPath)
      }
    },
    [pathname, router, searchParams]
  )

  const setQueryParams = (name: string, value: string) =>
    updateQueryParams((params) => params.set(name, value))

  const selectedOptionValueIds = useMemo(
    () => parseOptionValueIds(searchParams),
    [searchParams]
  )

  const setOptionValueIds = (valueIds: string[]) =>
    updateQueryParams((params) => {
      params.delete(OPTION_VALUE_QUERY_KEY)
      valueIds.forEach((valueId) =>
        params.append(OPTION_VALUE_QUERY_KEY, valueId)
      )
    })

  const clearAllFilters = () => {
    updateQueryParams((params) => {
      params.delete(OPTION_VALUE_QUERY_KEY)
    })
  }

  return (
    <>
      {/* Mobile filter button */}
      {!hideOptionsPicker && (
        <div className="mb-4 lg:hidden">
          <button
            onClick={() => setMobileDrawerOpen(true)}
            className="flex items-center gap-2 border border-border px-4 py-2 text-[11px] tracking-[0.14em] uppercase text-foreground w-full justify-center"
          >
            <SlidersHorizontal className="size-3.5" strokeWidth={1.5} />
            Filter{selectedOptionValueIds.length ? ` (${selectedOptionValueIds.length})` : ""}
          </button>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="flex flex-col gap-6">
        <div className="flex items-baseline justify-between border-b border-border pb-3">
          <span className="eyebrow text-foreground">Refine</span>
          {selectedOptionValueIds.length > 0 && (
            <button
              onClick={clearAllFilters}
              className="link-underline text-xs text-muted-foreground hover:text-foreground"
            >
              Clear all
            </button>
          )}
        </div>

        <SortProducts
          sortBy={sortBy}
          setQueryParams={setQueryParams}
          data-testid={dataTestId}
        />

        {!hideOptionsPicker && (
          <OptionsPicker
            selectedValueIds={selectedOptionValueIds}
            setOptionValueIds={setOptionValueIds}
          />
        )}
      </div>

      {/* Mobile Drawer */}
      {!hideOptionsPicker && mobileDrawerOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            onClick={() => setMobileDrawerOpen(false)}
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm transition-opacity"
          />
          <div className="absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col bg-background border-r border-border transition-transform">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="eyebrow text-foreground">Refine</span>
              <button
                aria-label="Close filters"
                onClick={() => setMobileDrawerOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="size-5" strokeWidth={1.4} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <OptionsPicker
                selectedValueIds={selectedOptionValueIds}
                setOptionValueIds={setOptionValueIds}
              />
            </div>
            <div className="flex gap-3 border-t border-border px-5 py-4">
              <button
                onClick={() => {
                  clearAllFilters()
                  setMobileDrawerOpen(false)
                }}
                className="flex-1 border border-border px-4 py-3 text-[11px] tracking-[0.22em] uppercase text-foreground"
              >
                Clear
              </button>
              <button
                onClick={() => setMobileDrawerOpen(false)}
                className="flex-1 bg-ink px-4 py-3 text-[11px] tracking-[0.22em] uppercase text-background"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default RefinementList
