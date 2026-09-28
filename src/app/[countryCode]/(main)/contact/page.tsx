import type { Metadata } from "next"
import { EditorialSections, PageShell, type PageSection } from "@modules/common/components/page-shell"

export const metadata: Metadata = {
  title: "Contact Dial Calibre — Speak With a Specialist",
  description: "Reach the Dial Calibre client team by email, phone or WhatsApp for reference enquiries, order updates and delivery questions.",
}

const SECTIONS: PageSection[] = [
  {
    heading: "Client care (24/7)",
    paragraphs: [
      "Our specialists are available to assist you 24/7, around the clock. Every message is answered directly by a horological specialist, not a scripted queue or bot.",
      "If your enquiry concerns an order already placed, quote the order reference so we can provide immediate updates on your timepiece."
    ]
  },
  {
    heading: "How to reach us",
    bullets: [
      "WhatsApp (24/7 Direct Support) — +92 319 4843145",
      "Telephone (24/7 Direct Line) — 0319 4843145 / +92 319 4843145",
      "Email — clients@dialcalibre.com",
      "Online Destination — Direct doorstep Cash on Delivery across Pakistan"
    ]
  },
  {
    heading: "Response times",
    paragraphs: [
      "Assistance is available 24/7. WhatsApp messages and calls are answered immediately. Video consultations, detailed condition reports, and high-magnification photography can be scheduled 24/7 around the clock."
    ]
  }
]

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Contact us"
      intro="Speak with a Dial Calibre specialist about a reference, an order in progress or a watch you are considering parting with."
      breadcrumb="Contact us"
    >
      <EditorialSections sections={SECTIONS} />
    </PageShell>
  )
}
