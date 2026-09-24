import type { Metadata } from "next"
import { EditorialSections, PageShell, type PageSection } from "@modules/common/components/page-shell"

export const metadata: Metadata = {
  title: "FAQs — Dial Calibre",
  description: "Answers on authenticity, condition grading, box and papers, payment methods, servicing and delivery for Dial Calibre timepieces.",
}

const SECTIONS: PageSection[] = [
  {
    heading: "Are all watches authenticated?",
    paragraphs: [
      "Yes. Every reference is examined case, movement and bracelet before it is listed, and again before dispatch. Anything we cannot verify is not offered for sale."
    ]
  },
  {
    heading: "What does the condition grading mean?",
    paragraphs: [
      "We describe condition plainly rather than in marketing language. Imperfections are photographed and listed on the product page, including light marks that would only be visible under a loupe."
    ]
  },
  {
    heading: "Do watches come with box and papers?",
    paragraphs: [
      "Where box and papers are present it is stated on the product page. Where they are absent we say so; we do not supply substitute packaging as though it were original."
    ]
  },
  {
    heading: "How can I pay?",
    paragraphs: [
      "We currently operate strictly on Cash on Delivery (COD) across Pakistan. You inspect your watch parcel at your doorstep and settle the amount in cash with the courier representative.",
      "Online debit/credit card and direct digital bank payment integrations are in active development and will be introduced soon."
    ]
  },
  {
    heading: "How long does delivery take?",
    paragraphs: [
      "Delivery takes 3 to 7 working days across Pakistan via insured, tracked courier. Every timepiece is individually re-examined, timed, and carefully packed before it leaves our facility."
    ]
  },
  {
    heading: "Do you have a physical retail store or walk-in location?",
    paragraphs: [
      "No. We operate exclusively as an online horological destination with direct doorstep Cash on Delivery across Pakistan. All timepieces are dispatched securely via insured courier."
    ]
  },
  {
    heading: "What is your return policy?",
    paragraphs: [
      "All sales are final upon delivery and inspection. As our timepieces are pre-owned, individually verified, timed, and photographed before dispatch, and delivered via Cash on Delivery, we do not accept returns once the parcel has been accepted. We encourage clients to book a live video inspection before placing an order."
    ]
  },
  {
    heading: "What are your customer support hours?",
    paragraphs: [
      "Our specialists are available 24/7. You can reach our team around the clock via WhatsApp (+92 300 204 4400), telephone (+92 21 3520 4400), or email (clients@dialcalibre.com) at any time, day or night."
    ]
  },
  {
    heading: "Is the watch serviced?",
    paragraphs: [
      "Each mechanical watch is timed before sale and the result is shared on request. Full service history, where known, is listed with the reference."
    ]
  }
]

export default function FAQsPage() {
  return (
    <PageShell
      eyebrow="Help"
      title="Frequently asked questions"
      intro="The questions collectors ask us most often — on authenticity, condition grading, payment, servicing and delivery."
      breadcrumb="FAQs"
    >
      <EditorialSections sections={SECTIONS} />
    </PageShell>
  )
}
