import type { Metadata } from "next"
import { PageShell } from "@modules/common/components/page-shell"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { listProducts } from "@lib/data/products"

export const metadata: Metadata = {
  title: "Brands — Dial Calibre",
  description:
    "Every maison currently represented in the Dial Calibre collection, with the number of examined references held for each.",
}

type BrandDef = {
  maison: string
  queryKey: string
  keywords: string[]
  fallbackCount: number
}

const ALL_MAISONS: BrandDef[] = [
  {
    maison: "Seiko",
    queryKey: "Seiko",
    keywords: ["seiko"],
    fallbackCount: 7,
  },
  {
    maison: "Rolex",
    queryKey: "Rolex",
    keywords: ["rolex"],
    fallbackCount: 6,
  },
  {
    maison: "TAG Heuer",
    queryKey: "TAG Heuer",
    keywords: ["tag heuer", "tag-heuer"],
    fallbackCount: 4,
  },
  {
    maison: "Orient",
    queryKey: "Orient",
    keywords: ["orient"],
    fallbackCount: 4,
  },
  {
    maison: "Rado",
    queryKey: "Rado",
    keywords: ["rado"],
    fallbackCount: 2,
  },
  {
    maison: "Citizen",
    queryKey: "Citizen",
    keywords: ["citizen"],
    fallbackCount: 2,
  },
  {
    maison: "Ricoh",
    queryKey: "Ricoh",
    keywords: ["ricoh"],
    fallbackCount: 2,
  },
  {
    maison: "Breitling",
    queryKey: "Breitling",
    keywords: ["breitling"],
    fallbackCount: 1,
  },
  {
    maison: "Tissot",
    queryKey: "Tissot",
    keywords: ["tissot"],
    fallbackCount: 1,
  },
  {
    maison: "Casio",
    queryKey: "Casio",
    keywords: ["casio", "edifice"],
    fallbackCount: 1,
  },
  {
    maison: "Western / West End",
    queryKey: "Western",
    keywords: ["western", "west end", "west-end", "sowar"],
    fallbackCount: 1,
  },
  {
    maison: "Louis Vuitton",
    queryKey: "Louis Vuitton",
    keywords: ["louis vuitton", "tambour"],
    fallbackCount: 1,
  },
  {
    maison: "Ballast",
    queryKey: "Ballast",
    keywords: ["ballast"],
    fallbackCount: 1,
  },
  {
    maison: "Omax",
    queryKey: "Omax",
    keywords: ["omax"],
    fallbackCount: 1,
  },
  {
    maison: "Alba",
    queryKey: "Alba",
    keywords: ["alba"],
    fallbackCount: 1,
  },
]

export default async function BrandsPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params

  // Dynamically compute live timepiece counts from the catalog
  const liveCounts: Record<string, number> = {}

  try {
    const { response } = await listProducts({
      queryParams: { limit: 100, is_giftcard: false },
      countryCode,
    })

    const watches = (response.products || []).filter((p) => {
      const handle = (p.handle || "").toLowerCase()
      const title = (p.title || "").toLowerCase()
      return (
        !["sweatshirt", "t-shirt", "sweatpants", "shorts"].includes(handle) &&
        !title.includes("medusa")
      )
    })

    watches.forEach((p) => {
      const meta = (p.metadata || {}) as Record<string, unknown>
      const brandStr = String(meta.brand || meta.maison || p.collection?.title || "").toLowerCase()
      const titleStr = (p.title || "").toLowerCase()
      const handleStr = (p.handle || "").toLowerCase()
      const text = `${brandStr} ${titleStr} ${handleStr}`

      for (const b of ALL_MAISONS) {
        // Special check for Alba vs Seiko (since Alba is by Seiko)
        if (b.maison === "Seiko" && text.includes("alba")) {
          continue
        }
        if (b.keywords.some((kw) => text.includes(kw))) {
          liveCounts[b.maison] = (liveCounts[b.maison] || 0) + 1
          break
        }
      }
    })
  } catch {
    // Fall back to fallbackCount if backend query fails
  }

  const maisons = ALL_MAISONS.map((b) => ({
    maison: b.maison,
    queryKey: b.queryKey,
    count: liveCounts[b.maison] !== undefined ? liveCounts[b.maison] : b.fallbackCount,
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
