import type { Metadata } from "next"
import { EditorialSections, PageShell, type PageSection } from "@modules/common/components/page-shell"

export const metadata: Metadata = {
  title: "Delivery Information — Dial Calibre",
  description: "Insured delivery across Pakistan, dispatch timings, signature requirements and packaging for every Dial Calibre timepiece.",
}

const SECTIONS: PageSection[] = [
  {
    heading: "Dispatch",
    paragraphs: [
      "Orders confirmed on a working day are prepared with meticulous care. Each watch is re-examined, timed and photographed before it is sealed for transit."
    ]
  },
  {
    heading: "Delivery & timelines",
    bullets: [
      "Insured courier across Pakistan — 3 to 7 working days",
      "Cash on Delivery (COD) — payment is settled directly in cash upon doorstep delivery and inspection",
      "Direct doorstep delivery nationwide — all orders are dispatched directly to your home or office address across Pakistan"
    ]
  },
  {
    heading: "Payment method (COD)",
    paragraphs: [
      "We currently operate strictly on a Cash on Delivery (COD) basis across Pakistan. Please have the exact payable amount ready in PKR for the courier representative when your parcel arrives.",
      "Online credit/debit card processing and digital payment integrations are currently in development and will be available soon."
    ]
  },
  {
    heading: "Signature and insurance",
    paragraphs: [
      "All shipments require an adult signature and are insured for their full value until delivered. We cannot redirect a parcel once it is in transit; please contact us via WhatsApp or phone before dispatch if your address needs amending."
    ]
  }
]

export default function DeliveryPage() {
  return (
    <PageShell
      eyebrow="Delivery"
      title="Delivery information"
      intro="Every timepiece leaves us fully insured, hand-checked and packed for transit across Pakistan, with tracking shared the moment it is collected."
      breadcrumb="Delivery information"
    >
      <EditorialSections sections={SECTIONS} />
    </PageShell>
  )
}
