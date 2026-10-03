import { matchesMaisonBrand } from "@lib/constants/maison-collections"
import type { Metadata } from "next"
import { PageShell } from "@modules/common/components/page-shell"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { listAllProducts } from "@lib/data/products"

export const metadata: Metadata = {
  title: "Brands — Dial Calibre",
  description:
    "Every maison currently represented in the Dial Calibre collection, with the number of examined references held for each.",
}

type BrandDef = {
  maison: string
  queryKey: string
  keywords: string[]
}

const ALL_MAISONS: BrandDef[] = [
  {
    maison: "Seiko",
    queryKey: "Seiko",
    keywords: ["seiko"],
  },
  {
    maison: "Rolex",
    queryKey: "Rolex",
    keywords: ["rolex"],
  },
  {
    maison: "TAG Heuer",
    queryKey: "TAG Heuer",
    keywords: ["tag heuer", "tag-heuer"],
  },
  {
    maison: "Orient",
    queryKey: "Orient",
    keywords: ["orient"],
  },
  {
    maison: "Rado",
    queryKey: "Rado",
    keywords: ["rado"],
  },
  {
    maison: "Citizen",
    queryKey: "Citizen",
    keywords: ["citizen"],
  },
  {
    maison: "Ricoh",
    queryKey: "Ricoh",
    keywords: ["ricoh"],
  },
  {
    maison: "Breitling",
    queryKey: "Breitling",
    keywords: ["breitling"],
  },
  {
    maison: "Tissot",
    queryKey: "Tissot",
    keywords: ["tissot"],
  },
  {
    maison: "Casio",
    queryKey: "Casio",
    keywords: ["casio", "edifice"],
  },
  {
    maison: "Western / West End",
    queryKey: "Western",
    keywords: ["western", "west end", "west-end", "sowar"],
  },
  {
    maison: "Louis Vuitton",
    queryKey: "Louis Vuitton",
    keywords: ["louis vuitton", "tambour"],
  },
  {
    maison: "Ballast",
    queryKey: "Ballast",
    keywords: ["ballast"],
  },
  {
    maison: "Omax",
    queryKey: "Omax",
    keywords: ["omax"],
  },
  {
    maison: "Alba",
    queryKey: "Alba",
    keywords: ["alba"],
  },
]

export default async function BrandsPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params

  const products = await listAllProducts({
    countryCode,
    queryParams: { is_giftcard: false },
  })
  const maisons = ALL_MAISONS.map((brand) => ({
    maison: brand.maison,
    queryKey: brand.queryKey,
    count: products.filter((product) =>
      brand.keywords.some((keyword) => matchesMaisonBrand(product, keyword))
    ).length,
  }))

  return (
    <PageShell
      eyebrow="Explore"
      title="Brands"
      intro="The maisons we hold today. Availability moves week to week — each name links through to the references currently in stock."
      breadcrumb="Brands"
    >
      <section className="container-dc py-14 md:py-20">
        <ul className="mx-auto max-w-[52rem] divide-y divide-border border-y border-border">
          {maisons.map(({ maison, queryKey, count }) => (
            <li key={maison}>
              <LocalizedClientLink
                href={`/store?optionValueIds=maison:${encodeURIComponent(queryKey)}`}
                className="group flex items-baseline justify-between gap-6 py-6 transition-colors hover:bg-paper px-4"
              >
                <span className="text-[20px] md:text-[24px] font-display">{maison}</span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {count} {count === 1 ? "timepiece" : "timepieces"}
                </span>
              </LocalizedClientLink>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  )
}
