import type { ReactNode } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export type PageSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export function PageShell({
  eyebrow,
  title,
  intro,
  breadcrumb,
  children,
}: {
  eyebrow: string
  title: string
  intro: string
  breadcrumb: string
  children?: ReactNode
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <section className="border-b border-border bg-paper">
        <div className="container-dc pb-12 pt-6 md:pb-16 md:pt-7">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
            <LocalizedClientLink href="/" className="hover:text-foreground">Home</LocalizedClientLink>
            <span>/</span>
            <span className="text-foreground">{breadcrumb}</span>
          </nav>
          <div className="page-intro mt-8 md:mt-10">
            <p className="eyebrow text-signal">{eyebrow}</p>
            <h1 className="mt-5 text-[34px] md:mt-6 md:text-[52px] font-display">{title}</h1>
            <p className="body-copy mx-auto mt-5 max-w-[42rem] text-[15px] md:mt-6">{intro}</p>
          </div>
        </div>
      </section>
      {children}
    </div>
  )
}

export function EditorialSections({ sections }: { sections: PageSection[] }) {
  return (
    <section className="container-dc py-14 md:py-20">
      <div className="mx-auto max-w-[46rem] space-y-12 md:space-y-16">
        {sections.map((s) => (
          <article key={s.heading}>
            <h2 className="text-[24px] md:text-[30px] font-display">{s.heading}</h2>
            {s.paragraphs?.map((p) => (
              <p key={p} className="body-copy mt-5 text-[15px]">
                {p}
              </p>
            ))}
            {s.bullets && (
              <ul className="mt-6 space-y-3 border-t border-border pt-6">
                {s.bullets.map((b) => (
                  <li key={b} className="body-copy text-[15px]">
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
