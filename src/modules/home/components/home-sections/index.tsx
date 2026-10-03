import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const ArrowRightIcon = ({ className }: { className?: string; strokeWidth?: number }) => (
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
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
)

const TruckIcon = ({ className }: { className?: string; strokeWidth?: number; "aria-hidden"?: boolean }) => (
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
    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
    <path d="M15 18H9" />
    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
    <circle cx="17" cy="18" r="2" />
    <circle cx="7" cy="18" r="2" />
  </svg>
)

const ShieldCheckIcon = ({ className }: { className?: string; strokeWidth?: number; "aria-hidden"?: boolean }) => (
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
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)

const HeadphonesIcon = ({ className }: { className?: string; strokeWidth?: number; "aria-hidden"?: boolean }) => (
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
    <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
  </svg>
)

const BanknoteIcon = ({ className }: { className?: string; strokeWidth?: number; "aria-hidden"?: boolean }) => (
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
    <rect width="20" height="12" x="2" y="6" rx="2" />
    <circle cx="12" cy="12" r="2" />
    <path d="M6 12h.01M18 12h.01" />
  </svg>
)

const watchmaker = "/assets/editorial-watchmaker.jpg"
const promoSport = "/assets/promo-sport.png"
const promoGifting = "/assets/promo-gifting.png"
const breitlingBanner = "/images/dial-calibre-landing-page-images/breitling-master-replica.png"
const rolexBanner = "/images/dial-calibre-landing-page-images/rolex-master-replica.png"

export function FeaturedBrandBanner() {
  return (
    <section className="pt-2 pb-8 md:py-14 border-b border-border bg-background">
      <div className="container-dc">
        <LocalizedClientLink
          href="/products/breitling-for-bentley-motors-open-heart-replica"
          prefetch={true}
          className="group relative block overflow-hidden border border-border bg-neutral-950 transition-all duration-500 hover:border-neutral-700 hover:shadow-2xl"
        >
          <div className="relative aspect-[2172/724] w-full overflow-hidden">
            <Image
              src={breitlingBanner}
              alt="Breitling for Bentley Motors Open-Heart Master Replica"
              width={2172}
              height={724}
              className="h-full w-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
            />
          </div>
        </LocalizedClientLink>
      </div>
    </section>
  )
}

export function RolexFeatureBanner() {
  return (
    <section className="pt-3 pb-3 md:py-14 border-b-0 md:border-b border-border bg-background">
      <div className="container-dc">
        <LocalizedClientLink
          href="/products/rolex-cosmograph-daytona-diamond-dial-two-tone-replica"
          prefetch={true}
          className="group relative block overflow-hidden border border-border bg-neutral-950 transition-all duration-500 hover:border-neutral-700 hover:shadow-2xl"
        >
          <div className="relative aspect-[2172/724] w-full overflow-hidden">
            <Image
              src={rolexBanner}
              alt="Rolex Cosmograph Daytona Diamond Dial Two-Tone Master Replica"
              width={2172}
              height={724}
              className="h-full w-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
            />
          </div>
        </LocalizedClientLink>
      </div>
    </section>
  )
}

// Retain alias for backwards compatibility if needed
export const CategoryGrid = FeaturedBrandBanner

export function EditorialSplit() {
  return (
    <section className="bg-ink text-background">
      <div className="grid lg:grid-cols-2">
        <Image
          src={watchmaker}
          alt="Watchmaker examining movement closely at a bench"
          width={1600}
          height={1100}
          className="h-full max-h-[680px] w-full object-cover"
        />
        <div className="flex items-center px-6 py-16 md:px-14 lg:px-20 lg:py-24">
          <div className="max-w-lg">
            <p className="eyebrow text-background/60 tracking-[0.22em]">OUR STANDARD</p>
            <h2 className="mt-6 text-[32px] md:text-[44px] leading-[1.18] font-display">
              See it closely.<br />
              Ask questions.<br />
              Buy with confidence.
            </h2>
            <p className="mt-6 text-[15px] leading-[1.75] text-background/85">
              Not sure about a watch? Book an appointment with our team to review the piece, discuss its condition and details, and ask any questions before placing your order.
            </p>
            <LocalizedClientLink
              href="/book-appointment"
              className="mt-9 inline-flex items-center gap-3 border border-background/50 bg-background/5 px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-background transition-all duration-300 hover:bg-background hover:text-ink"
            >
              Book an appointment
              <ArrowRightIcon className="size-4" />
            </LocalizedClientLink>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Promo pair ---------------- */

const PROMOS = [
  {
    image: promoSport,
    eyebrow: "EVERYDAY ESSENTIALS",
    title: "Made for every day",
    copy: "A dependable automatic with a sharp black dial, built to move effortlessly from workdays to weekends.",
    href: "/products/seiko-5-automatic-jet-black-dial",
  },
  {
    image: promoGifting,
    eyebrow: "GIFTING",
    title: "A timeless gift",
    copy: "Vintage character, golden details and mechanical charm, chosen to mark something worth remembering.",
    href: "/products/rado-voyager-automatic-cushion-case",
  },
]

export function PromoPair() {
  return (
    <section className="pt-3 pb-14 md:py-20">
      <div className="container-dc grid gap-6 md:grid-cols-2 md:gap-6">
        {PROMOS.map((p) => (
          <LocalizedClientLink
            key={p.title}
            href={p.href}
            className="group relative flex flex-col md:block overflow-hidden border border-border md:border-transparent bg-neutral-950 md:bg-transparent shadow-sm md:shadow-none transition-all duration-300 hover:border-neutral-700"
          >
            {/* Watch Photo Container - Unobstructed on mobile */}
            <div className="relative aspect-[7/5] w-full overflow-hidden bg-neutral-950">
              <Image
                src={p.image}
                alt={p.title}
                width={1400}
                height={1000}
                className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
              />
              {/* Desktop-only Cinematic Gradient Overlay */}
              <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
            </div>

            {/* Content: Cleanly positioned below image on mobile so watch is fully visible, overlaid on desktop */}
            <div className="flex flex-col justify-between p-6 sm:p-7 md:absolute md:inset-x-0 md:bottom-0 md:bg-transparent md:p-8 lg:p-10 text-white">
              <div>
                <p className="eyebrow text-white tracking-[0.26em]">{p.eyebrow}</p>
                <h3 className="mt-2.5 sm:mt-3 text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-display text-white">{p.title}</h3>
                <p className="mt-2 max-w-sm text-sm text-white leading-relaxed">{p.copy}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-white group-hover:text-amber-300 transition-colors">
                Explore
                <ArrowRightIcon
                  className="size-4 transition-transform duration-500 group-hover:translate-x-1.5"
                />
              </span>
            </div>
          </LocalizedClientLink>
        ))}
      </div>
    </section>
  )
}

const TRUST_FEATURES = [
  {
    icon: TruckIcon,
    title: "FAST DELIVERY",
    description: "Fast delivery & nationwide shipping across Pakistan",
  },
  {
    icon: ShieldCheckIcon,
    title: "100% AUTHENTIC",
    description: "Curated luxury timepieces with verified inspection",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 SUPPORT",
    description: "Dedicated customer support via call & WhatsApp",
  },
  {
    icon: BanknoteIcon,
    title: "CASH ON DELIVERY",
    description: "Cash on delivery available · Online payments coming soon",
  },
]

export function TrustBar() {
  return (
    <section className="border-y border-border bg-neutral-50/70 dark:bg-neutral-900/50 py-10 md:py-12">
      <div className="container-dc">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {TRUST_FEATURES.map((item) => (
            <div key={item.title} className="flex items-center gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-full border border-border bg-background text-black shadow-xs">
                <item.icon className="size-6 text-black" strokeWidth={1.5} aria-hidden />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs font-bold uppercase tracking-wider text-black">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-black leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
