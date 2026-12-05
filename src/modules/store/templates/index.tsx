import { Suspense } from "react"

import { OptionValueIds } from "@lib/util/product-option-filters"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import { StoreResults } from "@modules/store/components/store-navigation"

import PaginatedProducts from "./paginated-products"

const StoreTemplate = ({
  sortBy,
  page,
  countryCode,
  optionValueIds,
  q,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
  optionValueIds?: OptionValueIds
  q?: string
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Page header */}
      <section className="border-b border-border">
        <div className="container-dc pb-9 pt-6 md:pb-12 md:pt-7">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
            <span>Home</span>
            <span>/</span>
            <span className="text-foreground">Watches</span>
            {q && (
              <>
                <span>/</span>
                <span className="text-foreground">Search</span>
              </>
            )}
          </nav>
          <div className="page-intro mt-8 md:mt-10">
            <p className="eyebrow text-signal">
              {q ? `Search results` : `The collection`}
            </p>
            <h1
              className="mt-5 text-[36px] md:mt-6 md:text-[54px] font-display"
              data-testid="store-page-title"
            >
              {q ? `"${q}"` : `Watches`}
            </h1>
            <p className="body-copy mx-auto mt-5 max-w-[42rem] text-[15px] md:mt-6">
              {q
                ? `Showing authenticated timepieces matching your query "${q}".`
                : `Every timepiece we hold is examined before it is offered — reference, condition and authenticity verified, then described plainly.`}
            </p>
          </div>
        </div>
      </section>

      {/* Main grid */}
      <section
        className="container-dc pb-16 pt-8 md:pt-10"
        data-testid="category-container"
      >
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-14">
          <aside className="w-full lg:w-60 shrink-0">
            <RefinementList sortBy={sort} />
          </aside>
          <StoreResults className="min-w-0 flex-1">
            <Suspense fallback={<SkeletonProductGrid />}>
              <PaginatedProducts
                sortBy={sort}
                page={pageNumber}
                countryCode={countryCode}
                optionValueIds={optionValueIds}
                q={q}
              />
            </Suspense>
          </StoreResults>
        </div>
      </section>
    </div>
  )
}

export default StoreTemplate
