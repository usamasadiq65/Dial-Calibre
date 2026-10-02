import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
)

type IconProps = { className?: string }

function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
    </svg>
  )
}

function YoutubeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 576 512" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
    </svg>
  )
}

function TiktokIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M448 209.9a210.1 210.1 0 0 1 -122.8-39.3V349.4A162.6 162.6 0 1 1 185 188.3V278.2a74.6 74.6 0 1 0 52.2 71.2V0l88 0a121.2 121.2 0 0 0 1.9 22.2h0A122.2 122.2 0 0 0 381 102.4a121.4 121.4 0 0 0 67 20.1z" />
    </svg>
  )
}

function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 512 512" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z" />
    </svg>
  )
}

type FooterLink = { label: string; to: string }

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Customer support",
    links: [
      { label: "Contact us", to: "/contact" },
      { label: "Delivery information", to: "/delivery" },
      { label: "Order tracking", to: "/order-tracking" },
      { label: "FAQs", to: "/faqs" },
      { label: "Book an appointment", to: "/book-appointment" },
    ],
  },
  {
    title: "About Dial Calibre",
    links: [
      { label: "Our story", to: "/our-story" },
      { label: "Our approach", to: "/our-approach" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Watches", to: "/store" },
      { label: "Collections", to: "/collections" },
      { label: "New arrivals", to: "/new-arrivals" },
      { label: "Brands", to: "/brands" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Terms & conditions", to: "/terms" },
      { label: "Privacy policy", to: "/privacy" },
      { label: "Cookie policy", to: "/cookies" },
      { label: "Accessibility", to: "/accessibility" },
    ],
  },
]

const SOCIALS = [
  {
    label: "Instagram",
    Icon: InstagramIcon,
    href: "https://www.instagram.com/dialcalibre/",
  },
  {
    label: "TikTok",
    Icon: TiktokIcon,
    href: "https://www.tiktok.com/@dialcalibre",
  },
  {
    label: "Facebook",
    Icon: FacebookIcon,
    href: "https://m.facebook.com/profile.php?id=61594861352622",
  },
  {
    label: "YouTube",
    Icon: YoutubeIcon,
    href: "https://www.youtube.com/@DialCalibre",
  },
]

function LinkList({ links }: { links: FooterLink[] }) {
  return (
    <ul className="space-y-3">
      {links.map((l) => (
        <li key={l.label}>
          <LocalizedClientLink
            href={l.to}
            className="link-underline text-sm text-black hover:text-black/70"
          >
            {l.label}
          </LocalizedClientLink>
        </li>
      ))}
    </ul>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-dc py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2.6fr] lg:gap-16">
          {/* Newsletter + follow */}
          <div>
            <LocalizedClientLink href="/" className="inline-block -my-4">
              <Image
                src="/images/logo/logo.jpeg"
                alt="Dial Calibre"
                width={160}
                height={160}
                className="h-32 w-auto object-contain md:h-40 mix-blend-multiply"
              />
            </LocalizedClientLink>
            <h2 className="eyebrow mt-8 font-sans text-[10px] text-black">
              Join the collectors&apos; list
            </h2>
            <p className="mt-4 max-w-sm text-[15px] text-black leading-relaxed">
              Private access to new arrivals, rare references and collector notes — delivered
              occasionally, never noisily.
            </p>
            <form
              className="mt-6 flex w-full max-w-lg flex-col gap-3 sm:flex-row sm:gap-2.5"
              action="#"
            >
              <label className="sr-only" htmlFor="footer-email">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder="Enter your email address"
                className="h-14 min-h-[56px] w-full flex-1 border-2 border-black bg-white px-5 text-base text-black outline-none placeholder:text-neutral-500 focus:border-black focus:ring-2 focus:ring-black/20 shadow-sm transition-all"
              />
              <button
                type="submit"
                className="h-14 min-h-[56px] shrink-0 border-2 border-black bg-black px-8 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-neutral-800 active:scale-[0.99] shadow-sm"
              >
                Sign up
              </button>
            </form>

            <h2 className="eyebrow mt-10 font-sans text-[10px] text-black">Follow us</h2>
            <div className="mt-4 flex items-center gap-6">
              {SOCIALS.map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-black transition-colors duration-300 hover:text-black/70"
                >
                  <Icon className="h-7 w-7" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation columns */}
          <div>
            {/* Desktop */}
            <div className="hidden gap-10 md:grid md:grid-cols-2 lg:grid-cols-4">
              {COLUMNS.map((col) => (
                <div key={col.title} className="min-w-0">
                  <h2 className="eyebrow mb-5 font-sans text-[10px] text-black">
                    {col.title}
                  </h2>
                  <LinkList links={col.links} />
                </div>
              ))}
            </div>

            {/* Mobile accordions */}
            <div className="divide-y divide-border border-y border-border md:hidden">
              {COLUMNS.map((col) => {
                return (
                  <details key={col.title} className="group">
                    <summary className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4 text-left cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                      <span className="eyebrow truncate font-sans text-[10px]">{col.title}</span>
                      <ChevronDownIcon
                        className="h-4 w-4 shrink-0 text-black transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <div className="pb-5">
                      <LinkList links={col.links} />
                    </div>
                  </details>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Legal */}
      <div className="border-t border-border">
        <div className="container-dc py-8">
          <div className="flex flex-col gap-3 text-xs text-black md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Dial Calibre. All rights reserved.</p>
            <div className="flex flex-wrap gap-6">
              <LocalizedClientLink href="/privacy" className="link-underline hover:text-black">
                Privacy
              </LocalizedClientLink>
              <LocalizedClientLink href="/terms" className="link-underline hover:text-black">
                Terms
              </LocalizedClientLink>
              <LocalizedClientLink href="/cookies" className="link-underline hover:text-black">
                Cookies
              </LocalizedClientLink>
              <LocalizedClientLink href="/accessibility" className="link-underline hover:text-black">
                Accessibility
              </LocalizedClientLink>
            </div>
          </div>
          <p className="mt-6 max-w-4xl text-[11px] leading-relaxed text-black">
            Dial Calibre is based in Pakistan and specialises in carefully selected pre-owned
            timepieces. Each watch is examined for its reference, condition and authenticity before
            being offered for sale. Prices are shown in PKR and may be subject to change.
          </p>
        </div>
      </div>

      {/* Lower brand area */}
      <div className="border-t border-border bg-secondary/60">
        <div className="container-dc flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-center sm:gap-12">
          <Image
            src="/images/logo/logo.jpeg"
            alt="Dial Calibre"
            width={120}
            height={56}
            className="h-14 w-auto object-contain opacity-90 mix-blend-multiply -my-2"
          />
          <span className="hidden h-8 w-px bg-border sm:block" />
          <span className="eyebrow text-[10px] text-black">Calibre Pre-Owned</span>
          <span className="eyebrow text-[10px] text-black">Authenticated Timepieces</span>
        </div>
      </div>
    </footer>
  )
}
