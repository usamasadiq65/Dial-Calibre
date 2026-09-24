import type { Metadata } from "next"
import { EditorialSections, PageShell, type PageSection } from "@modules/common/components/page-shell"

export const metadata: Metadata = {
  title: "Our Story — Dial Calibre",
  description: "How Dial Calibre was built into a trusted online specialist in carefully examined pre-owned timepieces across Pakistan.",
}

const SECTIONS: PageSection[] = [
  {
    heading: "A passion for fine horology",
    paragraphs: [
      "We started by curating the references we wanted to wear ourselves, and describing them to collectors the way we would want them described to us: exact reference numbers, honest condition reports, timing accuracy, and nothing embellished.",
      "As an online-first platform, we operate without physical outlets or walk-in stores, passing on efficiency to our clients while offering direct doorstep Cash on Delivery (COD) across Pakistan."
    ]
  },
  {
    heading: "What we look for",
    paragraphs: [
      "A watch earns its place here on the strength of its calibre, the honesty of its case and the coherence of its history. Every timepiece is individually verified, timed, and photographed before it is listed."
    ]
  },
  {
    heading: "Where we are going",
    paragraphs: [
      "Our catalog grows deliberately. We would rather hold thirty watches we can vouch for than three hundred we cannot."
    ]
  }
]

export default function OurStoryPage() {
  return (
    <PageShell
      eyebrow="About"
      title="Our story"
      intro="Dial Calibre was founded on a genuine passion for pre-owned timepieces and the belief that every watch should be authenticated, described, and delivered with complete transparency."
      breadcrumb="Our story"
    >
      <EditorialSections sections={SECTIONS} />
    </PageShell>
  )
}
