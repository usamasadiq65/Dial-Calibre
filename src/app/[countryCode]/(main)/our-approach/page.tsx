import type { Metadata } from "next"
import { EditorialSections, PageShell, type PageSection } from "@modules/common/components/page-shell"

export const metadata: Metadata = {
  title: "Our Approach — Dial Calibre",
  description: "How we examine, time and describe every pre-owned watch, and what our disclosure standard means for buyers.",
}

const SECTIONS: PageSection[] = [
  {
    heading: "Examination",
    paragraphs: [
      "Case, lugs, bezel and bracelet are checked for correctness and prior work. Movements are opened, identified against the reference and placed on a timing machine in multiple positions."
    ]
  },
  {
    heading: "Description",
    paragraphs: [
      "We write listings in plain language. If a dial has been refinished, a bezel replaced or a case lightly polished, the listing says so in the same sentence as the good news."
    ]
  },
  {
    heading: "Disclosure",
    bullets: [
      "Full reference and production period where known",
      "Timing results on request",
      "Photography of every noted imperfection",
      "Service history where documented"
    ]
  },
  {
    heading: "After the sale",
    paragraphs: [
      "A specialist remains your point of contact after delivery, whether you need a strap fitted, a service arranged or a valuation for insurance."
    ]
  }
]

export default function OurApproachPage() {
  return (
    <PageShell
      eyebrow="About"
      title="Our approach"
      intro="Examination, description and disclosure — the three steps every timepiece passes before it appears on this site."
      breadcrumb="Our approach"
    >
      <EditorialSections sections={SECTIONS} />
    </PageShell>
  )
}
