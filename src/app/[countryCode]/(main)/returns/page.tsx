import type { Metadata } from "next"
import { EditorialSections, PageShell, type PageSection } from "@modules/common/components/page-shell"

export const metadata: Metadata = {
  title: "Return Policy — Dial Calibre",
  description: "Dial Calibre return policy for verified pre-owned timepieces delivered via Cash on Delivery across Pakistan.",
}

const SECTIONS: PageSection[] = [
  {
    heading: "Final sale policy",
    paragraphs: [
      "All sales are final upon delivery and inspection. Because each timepiece is pre-owned, individually verified, timed, and photographed before dispatch, and delivered via Cash on Delivery, we do not accept returns or offer refunds once delivery has been accepted."
    ]
  },
  {
    heading: "Inspect before purchase",
    paragraphs: [
      "We encourage all collectors to inspect high-resolution photographs, review noted condition character, and book a complimentary live 1-on-1 video inspection with our horological team before placing an order."
    ]
  },
  {
    heading: "Need assistance?",
    paragraphs: [
      "If you have any pre-purchase questions regarding sizing, condition, or reference details, speak directly with our team on WhatsApp (+92 300 204 4400)."
    ]
  }
]

export default function ReturnsPage() {
  return (
    <PageShell
      eyebrow="Policy"
      title="Return policy"
      intro="Every Dial Calibre timepiece is individually authenticated, inspected, and delivered via Cash on Delivery. All sales are final upon delivery."
      breadcrumb="Return policy"
    >
      <EditorialSections sections={SECTIONS} />
    </PageShell>
  )
}
