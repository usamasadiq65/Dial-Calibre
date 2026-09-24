import type { Metadata } from "next"
import { PageShell } from "@modules/common/components/page-shell"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export const metadata: Metadata = {
  title: "Brands — Dial Calibre",
  description:
    "Every maison currently represented in the Dial Calibre collection, with the number of examined references held for each.",
}

const MAISONS = [
  { maison: "Rolex", count: 6 },
  { maison: "TAG Heuer", count: 4 },
  { maison: "Ballast", count: 1 },
  { maison: "Breitling", count: 1 },
  { maison: "Casio", count: 1 },
  { maison: "Louis Vuitton", count: 1 },
  { maison: "Seiko", count: 1 },
  { maison: "Tissot", count: 1 },
]

export default function BrandsPage() {
  return (
    <PageShell
      eyebrow="Explore"
      title="Brands"
      intro="The maisons we hold today. Availability moves week to week — each name links through to the references currently in stock."
      breadcrumb="Brands"
    >
      <section className="container-dc py-14 md:py-20">
        <ul className="mx-auto max-w-[52rem] divide-y divide-border border-y border-border">
          {MAISONS.map(({ maison, count }) => (
            <li key={maison}>
              <LocalizedClientLink
                href={`/store?optionValueIds=maison:${encodeURIComponent(maison)}`}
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
