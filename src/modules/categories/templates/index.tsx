import { notFound } from "next/navigation"
import { Suspense } from "react"

import InteractiveLink from "@modules/common/components/interactive-link"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import PaginatedProducts from "@modules/store/templates/paginated-products"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"
import { OptionValueIds } from "@lib/util/product-option-filters"

export default function CategoryTemplate({
  category,
  sortBy,
  page,
  countryCode,
  optionValueIds,
}: {
  category: HttpTypes.StoreProductCategory
  sortBy?: SortOptions
  page?: string
  countryCode: string
  optionValueIds?: OptionValueIds
}) {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  if (!category || !countryCode) notFound()

  const parents = [] as HttpTypes.StoreProductCategory[]

  const getParents = (category: HttpTypes.StoreProductCategory) => {
    if (category.parent_category) {
      parents.push(category.parent_category)
      getParents(category.parent_category)
    }
  }

  getParents(category)

  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Category Header */}
      <section className="border-b border-border py-12 md:py-16 bg-paper">
        <div className="container-dc text-center max-w-3xl">
          <div className="flex items-center justify-center gap-2 mb-3">
            {parents &&
              parents.map((parent) => (
                <span key={parent.id} className="eyebrow text-muted-foreground">
                  <LocalizedClientLink
                    className="hover:text-foreground"
                    href={`/categories/${parent.handle}`}
                    data-testid="sort-by-link"
                  >
                    {parent.name}
                  </LocalizedClientLink>
                  <span className="ml-2">/</span>
                </span>
              ))}
            <span className="eyebrow text-signal">Category</span>
          </div>

          <h1 className="text-[36px] md:text-[52px] font-display" data-testid="category-page-title">
            {category.name}
          </h1>

          {category.description && (
            <p className="mt-4 body-copy text-sm md:text-base">
              {category.description}
            </p>
          )}

          {category.category_children && category.category_children.length > 0 && (
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {category.category_children.map((c) => (
                <InteractiveLink key={c.id} href={`/categories/${c.handle}`}>
                  {c.name}
                </InteractiveLink>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main Grid Section */}
      <div
        className="container-dc py-10 md:py-16"
        data-testid="category-container"
      >
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          <div className="w-full lg:w-64 shrink-0">
            <RefinementList
              sortBy={sort}
              data-testid="sort-by-container"
              hideOptionsPicker
            />
          </div>
          <div className="flex-1 w-full min-w-0">
            <Suspense
              fallback={
                <SkeletonProductGrid
                  numberOfProducts={category.products?.length ?? 8}
                />
              }
            >
              <PaginatedProducts
                sortBy={sort}
                page={pageNumber}
                categoryId={category.id}
                countryCode={countryCode}
                optionValueIds={optionValueIds}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}
