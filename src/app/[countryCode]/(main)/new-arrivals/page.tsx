import type { Metadata } from "next"
import { Suspense } from "react"
import { PageShell } from "@modules/common/components/page-shell"
import PaginatedProducts from "@modules/store/templates/paginated-products"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

export const metadata: Metadata = {
  title: "New Arrivals — Dial Calibre",
  description:
    "The most recent pre-owned timepieces to join the Dial Calibre collection, each examined, timed and described plainly.",
}

type NewArrivalsSearchParams = Record<string, string | string[] | undefined> & {
  sortBy?: SortOptions
  page?: string
}

type Props = {
  params: Promise<{ countryCode: string }>
  searchParams: Promise<NewArrivalsSearchParams>
}

export default async function NewArrivalsPage(props: Props) {
  const { countryCode } = await props.params
  const searchParams = await props.searchParams
  const pageNumber = searchParams.page ? parseInt(searchParams.page) : 1
  const sort = searchParams.sortBy || "created_at"

  return (
    <PageShell
      eyebrow="Explore"
      title="New arrivals"
      intro="Recently acquired references, listed as soon as they clear examination. These are our newest entries."
      breadcrumb="New arrivals"
    >
      <section className="container-dc py-12 md:py-16">
        <Suspense fallback={<SkeletonProductGrid />}>
          <PaginatedProducts
            sortBy={sort}
            page={pageNumber}
            countryCode={countryCode}
          />
        </Suspense>
      </section>
    </PageShell>
  )
}
