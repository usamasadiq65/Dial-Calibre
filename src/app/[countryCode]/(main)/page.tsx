import { Metadata } from "next"

import Hero from "@modules/home/components/hero"
import BrandCarousel from "@modules/home/components/brand-carousel"
import ProductCarousel from "@modules/home/components/product-carousel"
import {
  FeaturedBrandBanner,
  RolexFeatureBanner,
  EditorialSplit,
  TrustBar,
  PromoPair,
} from "@modules/home/components/home-sections"
import { getRegion } from "@lib/data/regions"
import { listProducts } from "@lib/data/products"

export const metadata: Metadata = {
  title: "Dial Calibre — Fine Watch Specialists",
  description:
    "Discover authenticated luxury watches from leading maisons. New arrivals, chronographs and dive references, with lifetime servicing and insured delivery across Pakistan.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params
  const { countryCode } = params

  const region = await getRegion(countryCode)

  if (!region) {
    return (
      <>
        <Hero countryCode={countryCode} />
        <BrandCarousel />
        <FeaturedBrandBanner />
        <EditorialSplit />
        <RolexFeatureBanner />
        <PromoPair />
        <TrustBar />
      </>
    )
  }

  // Fetch new arrivals — sorted by newest, limit 8
  const { response: newArrivalsData } = await listProducts({
    pageParam: 1,
    queryParams: {
      limit: 8,
      order: "-created_at",
    },
    countryCode,
  })

  const isWatch = (p: { handle?: string | null; title?: string | null }) =>
    !["sweatshirt", "t-shirt", "sweatpants", "shorts"].includes(
      p.handle?.toLowerCase() || ""
    ) && !p.title?.toLowerCase().includes("medusa")

  const newArrivals = (newArrivalsData.products || []).filter(isWatch)

  return (
    <>
      {/* 1. Hero carousel */}
      <Hero countryCode={countryCode} />

      {/* 2. Brand logo carousel */}
      <BrandCarousel />

      {/* 3. New arrivals product carousel */}
      {newArrivals.length > 0 && (
        <ProductCarousel
          eyebrow="Just landed"
          title="New arrivals"
          products={newArrivals}
          region={region}
          countryCode={countryCode}
          viewAllHref="/store"
        />
      )}

      {/* 4. Featured brand rectangle banner — Breitling for Bentley */}
      <FeaturedBrandBanner />

      {/* 5. Editorial split — Our standard / approach */}
      <EditorialSplit />

      {/* 6. Featured brand rectangle banner — Rolex Daytona Master Replica */}
      <RolexFeatureBanner />

      {/* 8. Promotional image pair */}
      <PromoPair />

      {/* 8. Trust bar / About Dial Calibre section — Moved right above footer */}
      <TrustBar />
    </>
  )
}
