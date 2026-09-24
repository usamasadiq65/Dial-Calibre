import type { Metadata } from "next"
import { PageShell } from "@modules/common/components/page-shell"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { listProducts } from "@lib/data/products"
import { getActiveMaisonCollections } from "@lib/constants/maison-collections"

export const metadata: Metadata = {
  title: "Collections — Dial Calibre",
  description:
    "Browse Dial Calibre collections by maison: Rolex, Seiko 5, Citizen, Orient, Ricoh, and Western automatic and mechanical timepieces.",
}

export default async function CollectionsPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params
  const countryCode = params.countryCode || "pk"

  const {
    response: { products },
  } = await listProducts({
    countryCode,
    queryParams: { limit: 100 },
  }).catch(() => ({ response: { products: [] } }))

  const items = getActiveMaisonCollections(products)

  return (
    <PageShell
      eyebrow="Explore"
      title="Collections"
      intro="Curated references grouped by premier horological maisons — from legendary Swiss icons to vintage Japanese mechanical calibers, each examined before it is offered."
      breadcrumb="Collections"
    >
      <section className="container-dc py-14 md:py-20">
        <div className="grid gap-px border border-border bg-border md:grid-cols-2">
          {items.map((c) => {
            const count = c.count
            return (
              <LocalizedClientLink
                key={c.id}
                href={c.href}
                className="group bg-background p-8 transition-colors hover:bg-paper md:p-12"
              >
                <p className="eyebrow text-signal">
                  {count > 0
                    ? `${count} ${count === 1 ? "timepiece" : "timepieces"}`
                    : "In curation / Arriving soon"}
                </p>
                <h2 className="mt-5 text-[26px] md:text-[32px] font-display">
                  {c.label}
                </h2>
                <p className="body-copy mt-4 max-w-[34rem] text-[15px]">
                  {c.caption}
                </p>
                <span className="link-underline mt-6 inline-block text-[11px] uppercase tracking-[0.22em]">
                  {count > 0 ? "View collection" : "Explore collection"}
                </span>
              </LocalizedClientLink>
            )
          })}
        </div>
      </section>
    </PageShell>
  )
}
