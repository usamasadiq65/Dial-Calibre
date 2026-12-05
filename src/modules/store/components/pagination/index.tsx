"use client"

import { useEffect, useState } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import { useStoreNavigation } from "@modules/store/components/store-navigation"

export function Pagination({
  page,
  totalPages,
  'data-testid': dataTestid
}: {
  page: number
  totalPages: number
  'data-testid'?: string
}) {
  const { navigate, isPending } = useStoreNavigation()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [requestedPage, setRequestedPage] = useState<number | null>(null)
  const currentPage = requestedPage ?? page

  useEffect(() => {
    setRequestedPage(null)
  }, [page])

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === currentPage) return
    setRequestedPage(newPage)
    const params = new URLSearchParams(searchParams)
    params.set("page", newPage.toString())
    navigate(`${pathname}?${params.toString()}`)
  }

  const pages = Array.from({ length: Math.max(1, totalPages) }, (_, i) => i + 1)

  return (
    <div
      className="flex flex-col items-center gap-2 justify-center w-full mt-14 mb-4"
      data-testid={dataTestid}
      aria-busy={isPending}
    >
      <nav aria-label="Product pagination" className="flex items-center gap-3">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage <= 1 || isPending}
          className="px-3 py-1.5 text-[10px] tracking-[0.18em] uppercase font-medium text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30 disabled:pointer-events-none"
        >
          PREV
        </button>

        <div className="flex items-center gap-2">
          {pages.map((p) => {
            const isCurrent = p === currentPage
            return (
              <button
                key={p}
                onClick={() => handlePageChange(p)}
                disabled={isPending}
                className={`h-8 w-8 text-xs font-medium transition-colors border ${
                  isCurrent
                    ? "bg-black text-white border-black"
                    : "bg-paper text-foreground border-border hover:border-foreground"
                }`}
                aria-current={isCurrent ? "page" : undefined}
              >
                {p}
              </button>
            )
          })}
        </div>

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage >= totalPages || isPending}
          className="px-3 py-1.5 text-[10px] tracking-[0.18em] uppercase font-medium text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30 disabled:pointer-events-none"
        >
          NEXT
        </button>
      </nav>
      {isPending && (
        <span role="status" className="text-xs text-muted-foreground">
          Loading page {currentPage}…
        </span>
      )}
    </div>
  )
}
