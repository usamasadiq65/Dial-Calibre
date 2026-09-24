import type { Metadata } from "next"
import { Suspense } from "react"
import { PageShell } from "@modules/common/components/page-shell"
import PaginatedProducts from "@modules/store/templates/paginated-products"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"

export const metadata: Metadata = {
  title: "New Arrivals — Dial Calibre",
  description:
    "The most recent pre-owned timepieces to join the Dial Calibre collection, each examined, timed and described plainly.",
}

export default async function NewArrivalsPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params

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
            sortBy="created_at"
            page={1}
            countryCode={countryCode}
          />
        </Suspense>
      </section>
    </PageShell>
  )
}
