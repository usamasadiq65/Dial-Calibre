"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"

export function Pagination({
  page,
  totalPages,
  'data-testid': dataTestid
}: {
  page: number
  totalPages: number
  'data-testid'?: string
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return
    const params = new URLSearchParams(searchParams)
    params.set("page", newPage.toString())
    router.push(`${pathname}?${params.toString()}`)
  }

  const pages = Array.from({ length: Math.max(1, totalPages) }, (_, i) => i + 1)

  return (
    <div className="flex justify-center w-full mt-14 mb-4" data-testid={dataTestid}>
      <nav aria-label="Product pagination" className="flex items-center gap-3">
        <button
          onClick={() => handlePageChange(page - 1)}
          disabled={page <= 1}
          className="px-3 py-1.5 text-[10px] tracking-[0.18em] uppercase font-medium text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30 disabled:pointer-events-none"
        >
          PREV
        </button>

        <div className="flex items-center gap-2">
          {pages.map((p) => {
            const isCurrent = p === page
            return (
              <button
                key={p}
                onClick={() => handlePageChange(p)}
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
          onClick={() => handlePageChange(page + 1)}
          disabled={page >= totalPages}
          className="px-3 py-1.5 text-[10px] tracking-[0.18em] uppercase font-medium text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30 disabled:pointer-events-none"
        >
          NEXT
        </button>
      </nav>
    </div>
  )
}
