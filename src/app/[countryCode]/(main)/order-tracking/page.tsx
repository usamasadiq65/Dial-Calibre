import type { Metadata } from "next"
import { EditorialSections, PageShell, type PageSection } from "@modules/common/components/page-shell"

export const metadata: Metadata = {
  title: "Order Tracking — Dial Calibre",
  description: "Track a Dial Calibre order, understand each status stage and find out what to do if a delivery is delayed.",
}

const SECTIONS: PageSection[] = [
  {
    heading: "Where to look",
    paragraphs: [
      "Signed-in clients can view every order, its current stage and its tracking reference in the account area under Orders."
    ]
  },
  {
    heading: "Status stages",
    bullets: [
      "Confirmed — order verified and timepiece reserved",
      "In preparation — final examination, timing, and packaging",
      "Dispatched — handed to insured courier, tracking number issued",
      "Delivered — inspected, paid via Cash on Delivery (COD), and signed for at your address"
    ]
  },
  {
    heading: "If something looks wrong",
    paragraphs: [
      "If tracking has not updated or delivery exceeds 3 to 7 working days, message us directly on WhatsApp (+92 300 204 4400) or email clients@dialcalibre.com with your order reference for immediate resolution."
    ]
  }
]

export default function OrderTrackingPage() {
  return (
    <PageShell
      eyebrow="Orders"
      title="Order tracking"
      intro="Follow your timepiece from our workshop to your door, with a tracking reference issued at dispatch and a specialist on hand throughout."
      breadcrumb="Order tracking"
    >
      <EditorialSections sections={SECTIONS} />
    </PageShell>
  )
}
