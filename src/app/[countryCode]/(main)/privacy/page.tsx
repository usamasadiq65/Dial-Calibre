import type { Metadata } from "next"
import { EditorialSections, PageShell, type PageSection } from "@modules/common/components/page-shell"

export const metadata: Metadata = {
  title: "Privacy Policy — Dial Calibre",
  description: "How Dial Calibre collects, uses, stores and protects personal data belonging to clients and site visitors.",
}

const SECTIONS: PageSection[] = [
  {
    heading: "What we collect",
    bullets: [
      "Contact and delivery details you provide (name, shipping address, phone number, email)",
      "Cash on Delivery order records and purchase history",
      "Site usage data and technical cookies needed to keep the site functioning securely"
    ]
  },
  {
    heading: "Why we collect it",
    paragraphs: [
      "To fulfil and deliver your orders, coordinate doorstep delivery, verify identity where required, and answer your enquiries and consultation requests."
    ]
  },
  {
    heading: "Data sharing",
    paragraphs: [
      "Contact and delivery data is shared strictly with our insured courier logistics partners solely to facilitate Cash on Delivery doorstep delivery across Pakistan, and with regulatory authorities where required by law.",
      "We do not sell, rent, or trade your personal data. Because we operate strictly on a Cash on Delivery basis at this time, we do not collect, process, or store credit/debit card details or sensitive banking credentials."
    ]
  },
  {
    heading: "Retention and your rights",
    paragraphs: [
      "Order and transaction records are retained in compliance with local commercial and tax requirements. You may request access, verification, correction, or deletion of your personal contact data at privacy@dialcalibre.com."
    ]
  }
]

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Privacy policy"
      intro="What we collect, why we collect it and how long we keep it — written to be read rather than skimmed."
      breadcrumb="Privacy policy"
    >
      <EditorialSections sections={SECTIONS} />
    </PageShell>
  )
}
