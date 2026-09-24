import type { Metadata } from "next"
import { EditorialSections, PageShell, type PageSection } from "@modules/common/components/page-shell"

export const metadata: Metadata = {
  title: "Cookie Policy — Dial Calibre",
  description: "The cookies Dial Calibre uses, their purpose, their lifespan and how to manage your preferences.",
}

const SECTIONS: PageSection[] = [
  {
    heading: "Essential cookies",
    paragraphs: [
      "Required for the cart, sign-in and security. The site cannot function without them and they cannot be switched off."
    ]
  },
  {
    heading: "Performance cookies",
    paragraphs: [
      "Aggregated, anonymous measurement of which pages are read and where journeys break down. Used to improve the site, never to identify you."
    ]
  },
  {
    heading: "Preference cookies",
    paragraphs: [
      "Remember choices such as recently viewed references and sort order."
    ]
  },
  {
    heading: "Managing cookies",
    paragraphs: [
      "Non-essential cookies are set only with your consent, which you can withdraw at any time. Every major browser also allows cookies to be blocked or cleared."
    ]
  }
]

export default function CookiesPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Cookie policy"
      intro="The small files this site stores on your device, what each one does and how to refuse the ones that are not essential."
      breadcrumb="Cookie policy"
    >
      <EditorialSections sections={SECTIONS} />
    </PageShell>
  )
}
