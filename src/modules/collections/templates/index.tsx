import { Suspense } from "react"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import PaginatedProducts from "@modules/store/templates/paginated-products"
import { HttpTypes } from "@medusajs/types"
import { OptionValueIds } from "@lib/util/product-option-filters"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ExtendedCollection = HttpTypes.StoreCollection & {
  description?: string
  isCategory?: boolean
  isMaisonCollection?: boolean
  brandKey?: string
}

export default function CollectionTemplate({
  sortBy,
  collection,
  page,
  countryCode,
  optionValueIds,
}: {
  sortBy?: SortOptions
  collection: ExtendedCollection
  page?: string
  countryCode: string
  optionValueIds?: OptionValueIds
}) {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"
  const collectionDesc = collection.description

  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Page header */}
      <section className="border-b border-border">
        <div className="container-dc pb-9 pt-6 md:pb-12 md:pt-7">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
            <LocalizedClientLink href="/" className="hover:text-foreground">Home</LocalizedClientLink>
            <span>/</span>
            <LocalizedClientLink href="/collections" className="hover:text-foreground">Collections</LocalizedClientLink>
            <span>/</span>
            <span className="text-foreground">{collection.title}</span>
          </nav>
          <div className="page-intro mt-8 md:mt-10">
            <p className="eyebrow text-signal">Collection</p>
            <h1
              className="mt-5 text-[36px] md:mt-6 md:text-[54px] font-display"
              data-testid="collection-page-title"
            >
              {collection.title}
            </h1>
            {collectionDesc && (
              <p className="body-copy mx-auto mt-5 max-w-[42rem] text-[15px] md:mt-6">
                {collectionDesc}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Main grid */}
      <section
        className="container-dc pb-16 pt-8 md:pt-10"
        data-testid="collection-container"
      >
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
          <aside className="w-full lg:w-60 shrink-0">
            <RefinementList sortBy={sort} hideOptionsPicker />
          </aside>
          <div className="min-w-0 flex-1">
            <Suspense
              fallback={
                <SkeletonProductGrid
                  numberOfProducts={collection.products?.length}
                />
              }
            >
              <PaginatedProducts
                sortBy={sort}
                page={pageNumber}
                collectionId={
                  collection.isCategory || collection.isMaisonCollection
                    ? undefined
                    : collection.id
                }
                categoryId={collection.isCategory ? collection.id : undefined}
                countryCode={countryCode}
                optionValueIds={
                  collection.isMaisonCollection
                    ? [`maison:${collection.brandKey}`, ...(optionValueIds || [])]
                    : optionValueIds
                }
              />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  )
}
