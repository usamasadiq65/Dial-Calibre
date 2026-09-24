import type { Metadata } from "next"
import { EditorialSections, PageShell, type PageSection } from "@modules/common/components/page-shell"

export const metadata: Metadata = {
  title: "Terms & Conditions — Dial Calibre",
  description: "The contractual terms governing purchases, pricing, availability and liability for Dial Calibre timepieces.",
}

const SECTIONS: PageSection[] = [
  {
    heading: "Using this site",
    paragraphs: [
      "By browsing or ordering from Dial Calibre, you accept these terms. We operate exclusively as an online horological platform across Pakistan without walk-in retail outlets, boutiques, or physical collection points."
    ]
  },
  {
    heading: "Orders and availability",
    paragraphs: [
      "Each watch is an individually curated reference. An order is confirmed only after our client team verifies availability and delivery coordination with you."
    ]
  },
  {
    heading: "Payment method (Cash on Delivery)",
    paragraphs: [
      "All orders are fulfilled strictly on a Cash on Delivery (COD) basis in Pakistani Rupees (PKR). Clients must settle the full invoice amount in cash with the courier representative upon doorstep delivery.",
      "Digital card payment integrations are currently in progress and will be available in the near future."
    ]
  },
  {
    heading: "Delivery & timelines",
    paragraphs: [
      "Delivery takes 3 to 7 working days across Pakistan via insured, tracked courier. Every timepiece is thoroughly re-examined, timed, and photographed before dispatch."
    ]
  },
  {
    heading: "Final sale & pre-purchase inspection",
    paragraphs: [
      "All sales are final upon delivery and inspection. As all watches offered are pre-owned items whose condition, specifications, and noted imperfections are detailed prior to sale, we do not accept returns or offer refunds once delivery has been accepted.",
      "Clients are strongly encouraged to inspect high-resolution photographs or schedule a complimentary live 1-on-1 video consultation with our horologists before confirming their purchase."
    ]
  },
  {
    heading: "Liability and governing law",
    paragraphs: [
      "Our liability is strictly limited to the purchase value of the individual timepiece. These terms are governed by the laws of Pakistan."
    ]
  }
]

export default function TermsPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Terms & conditions"
      intro="The terms on which Dial Calibre offers, sells and delivers timepieces through this site."
      breadcrumb="Terms & conditions"
    >
      <EditorialSections sections={SECTIONS} />
    </PageShell>
  )
}
