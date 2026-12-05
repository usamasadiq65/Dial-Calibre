"use client"

import { usePathname, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useMemo, useState } from "react"
import { SlidersHorizontal, X } from "lucide-react"

import {
  OPTION_VALUE_QUERY_KEY,
  parseOptionValueIds,
} from "@lib/util/product-option-filters"
import OptionsPicker from "./options-picker"
import SortProducts, { SortOptions } from "./sort-products"
import { useStoreNavigation } from "@modules/store/components/store-navigation"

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
  const { navigate } = useStoreNavigation()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)
  const [optimisticOptionValueIds, setOptimisticOptionValueIds] = useState<
    string[] | null
  >(null)
  const [optimisticSortBy, setOptimisticSortBy] =
    useState<SortOptions | null>(null)
  const searchParamsKey = searchParams.toString()

  useEffect(() => {
    setOptimisticOptionValueIds(null)
    setOptimisticSortBy(null)
  }, [searchParamsKey])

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
        navigate(nextPath)
      }
    },
    [navigate, pathname, searchParams]
  )

  const setQueryParams = (name: string, value: string) => {
    if (name === "sortBy") {
      setOptimisticSortBy(value as SortOptions)
    }
    updateQueryParams((params) => params.set(name, value))
  }

  const urlOptionValueIds = useMemo(
    () => parseOptionValueIds(searchParams),
    [searchParams]
  )
  const selectedOptionValueIds =
    optimisticOptionValueIds ?? urlOptionValueIds
  const selectedSortBy = optimisticSortBy ?? sortBy

  const setOptionValueIds = (valueIds: string[]) => {
    setOptimisticOptionValueIds(valueIds)
    updateQueryParams((params) => {
      params.delete(OPTION_VALUE_QUERY_KEY)
      valueIds.forEach((valueId) =>
        params.append(OPTION_VALUE_QUERY_KEY, valueId)
      )
    })
  }

  const clearAllFilters = () => {
    setOptimisticOptionValueIds([])
    updateQueryParams((params) => {
      params.delete(OPTION_VALUE_QUERY_KEY)
    })
  }

  return (
    <>
      {/* Mobile filter button */}
      <div className="mb-4 lg:hidden">
        <button
          onClick={() => setMobileDrawerOpen(true)}
          className="flex items-center gap-2 border border-border bg-background hover:bg-neutral-50 px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-foreground w-full justify-center transition-colors shadow-sm"
        >
          <SlidersHorizontal className="size-3.5" strokeWidth={1.8} />
          <span>
            {hideOptionsPicker ? "Sort" : "Filter & Sort"}
            {selectedOptionValueIds.length ? ` (${selectedOptionValueIds.length})` : ""}
          </span>
        </button>
      </div>

      {/* Desktop sidebar - hidden on mobile screens */}
      <div className="hidden lg:flex flex-col gap-6">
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
          sortBy={selectedSortBy}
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
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-[130] lg:hidden">
          <div
            onClick={() => setMobileDrawerOpen(false)}
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm transition-opacity"
          />
          <div className="absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col bg-background border-r border-border transition-transform shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="eyebrow text-foreground">
                {hideOptionsPicker ? "Sort Timepieces" : "Filter & Sort"}
              </span>
              <button
                aria-label="Close filters"
                onClick={() => setMobileDrawerOpen(false)}
                className="text-muted-foreground hover:text-foreground p-1"
              >
                <X className="size-5" strokeWidth={1.4} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
              <SortProducts
                sortBy={selectedSortBy}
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
            <div className="flex gap-3 border-t border-border px-5 py-4 bg-background">
              {!hideOptionsPicker && selectedOptionValueIds.length > 0 && (
                <button
                  onClick={() => {
                    clearAllFilters()
                    setMobileDrawerOpen(false)
                  }}
                  className="flex-1 border border-border px-4 py-3 text-[11px] tracking-[0.22em] uppercase text-foreground hover:bg-neutral-100 transition-colors"
                >
                  Clear
                </button>
              )}
              <button
                onClick={() => setMobileDrawerOpen(false)}
                className="flex-1 bg-ink px-4 py-3 text-[11px] tracking-[0.22em] uppercase text-background hover:bg-neutral-800 transition-colors"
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
