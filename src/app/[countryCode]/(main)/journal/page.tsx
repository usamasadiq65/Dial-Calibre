import type { Metadata } from "next"
import { EditorialSections, PageShell, type PageSection } from "@modules/common/components/page-shell"

export const metadata: Metadata = {
  title: "The Calibre Journal — Dial Calibre",
  description: "Reference studies, collecting essays and workshop notes from the specialists behind Dial Calibre.",
}

const SECTIONS: PageSection[] = [
  {
    heading: "Reading a movement before you read a dial",
    paragraphs: [
      "Why the calibre, not the case, tells you most of what you need to know about a pre-owned watch — and the three finishing details we check first."
    ]
  },
  {
    heading: "The honest case: polishing and what it costs",
    paragraphs: [
      "A study of lug geometry across four decades, and why an unpolished case with honest marks is worth more than a soft, over-buffed one."
    ]
  },
  {
    heading: "Dive watches that were actually dived",
    paragraphs: [
      "Provenance in tool watches: what genuine service wear looks like, and how to tell it apart from neglect."
    ]
  },
  {
    heading: "Buying a chronograph in 2026",
    paragraphs: [
      "Pusher feel, reset alignment and column wheels — a practical checklist for a first mechanical chronograph."
    ]
  }
]

export default function JournalPage() {
  return (
    <PageShell
      eyebrow="Journal"
      title="The Calibre Journal"
      intro="Notes from our horological team and specialists — reference studies, collecting essays and the occasional argument about bezels."
      breadcrumb="The Calibre Journal"
    >
      <EditorialSections sections={SECTIONS} />
    </PageShell>
  )
}
