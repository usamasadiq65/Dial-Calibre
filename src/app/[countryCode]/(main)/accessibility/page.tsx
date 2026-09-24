import type { Metadata } from "next"
import { EditorialSections, PageShell, type PageSection } from "@modules/common/components/page-shell"

export const metadata: Metadata = {
  title: "Accessibility — Dial Calibre",
  description: "Our accessibility commitments, current standards, known limitations and how to request help or report a barrier.",
}

const SECTIONS: PageSection[] = [
  {
    heading: "Our standard",
    paragraphs: [
      "We aim to meet WCAG 2.2 AA across the site: sufficient colour contrast, visible focus states, semantic structure and keyboard-operable controls throughout."
    ]
  },
  {
    heading: "What we test",
    bullets: [
      "Keyboard-only navigation of the full purchase journey",
      "Screen reader labelling on product and account pages",
      "Text resizing to 200% without loss of content",
      "Colour contrast on every interactive element"
    ]
  },
  {
    heading: "Known limitations",
    paragraphs: [
      "Some archival product photography lacks detailed descriptive alt text. We are rewriting it reference by reference."
    ]
  },
  {
    heading: "Tell us",
    paragraphs: [
      "If any part of this site is difficult to use, write to access@dialcalibre.com or reach our client team 24/7 on WhatsApp (+92 300 204 4400) for immediate assistance."
    ]
  }
]

export default function AccessibilityPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Accessibility"
      intro="Dial Calibre is built to be readable, navigable and usable by everyone, on any device and with assistive technology."
      breadcrumb="Accessibility"
    >
      <EditorialSections sections={SECTIONS} />
    </PageShell>
  )
}
