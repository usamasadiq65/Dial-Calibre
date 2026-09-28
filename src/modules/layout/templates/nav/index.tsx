import { Suspense } from "react"
import Image from "next/image"

import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"
import HeaderNavLinks from "@modules/layout/components/header-nav-links"
import NavSearch from "@modules/layout/components/nav-search"
import WishlistHeaderLink from "@modules/layout/components/wishlist-header-link"
import { STATIC_NAVBAR_COLLECTIONS } from "@lib/constants/maison-collections"

const UserIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const ShoppingBagIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
)

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  const navbarCollections = STATIC_NAVBAR_COLLECTIONS

  return (
    <div className="relative z-[120]">
      {/* Announcement Bar - Pakistan Only (Scrolls away) */}
      <div className="bg-neutral-950 text-neutral-300 border-b border-neutral-800 py-1.5 sm:py-2">
        <div className="container-dc flex flex-col md:flex-row items-center justify-between gap-2 md:gap-4 text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase text-center md:text-left">
          <span className="truncate text-neutral-300/90 font-medium">
            AUTHENTICATED TIMEPIECES · INSURED DELIVERY ACROSS PAKISTAN
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 shrink-0">
            {/* Book an Appointment highlight */}
            <LocalizedClientLink
              href="/book-appointment"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/50 text-amber-300 hover:text-amber-100 transition-all duration-300 shadow-[0_0_12px_rgba(245,158,11,0.25)] hover:scale-105 active:scale-95"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
              </span>
              <span className="font-bold tracking-wider">Book Appointment</span>
            </LocalizedClientLink>

            {/* WhatsApp 24/7 direct highlight */}
            <a
              href="https://wa.me/923214843175?text=Hello%20Dial%20Calibre%2C%20I%20have%20an%20inquiry%20about%20a%20watch."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/50 text-emerald-300 hover:text-emerald-100 transition-all duration-300 shadow-[0_0_12px_rgba(37,211,102,0.3)] hover:scale-105 active:scale-95"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#25D366]" />
              </span>
              <svg viewBox="0 0 448 512" fill="currentColor" className="size-3 text-[#25D366] shrink-0" aria-hidden="true">
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
              </svg>
              <span className="font-bold text-emerald-300 hover:text-emerald-100 tracking-wider">WhatsApp: 0321 4843175</span>
            </a>
          </div>
        </div>
      </div>

      {/* TOP / MAIN HEADER ROW: Logo, Nav Links & Header Utility Row */}
      <header className="sticky top-0 relative z-[120] border-b border-border bg-background transition-shadow duration-300">
        <div className="container-dc flex items-center justify-between gap-4 py-1.5 lg:py-2">
          {/* Left Section: Mobile Drawer Trigger + Logo */}
          <div className="flex items-center gap-4 shrink-0">
            {/* Mobile Drawer Trigger (Mobile Only) */}
            <div className="flex items-center lg:hidden">
              <SideMenu regions={regions} locales={locales} currentLocale={currentLocale} />
            </div>

            {/* Logo / Wordmark */}
            <LocalizedClientLink
              href="/"
              className="flex shrink-0 items-center justify-center -my-3 md:-my-5 lg:-my-6"
              data-testid="nav-store-link"
            >
              <Image
                src="/images/logo/logo.jpeg"
                alt="Dial Calibre"
                width={180}
                height={144}
                priority
                className="h-24 w-auto object-contain md:h-32 lg:h-36 mix-blend-multiply"
              />
            </LocalizedClientLink>
          </div>

          {/* Center Section: Navigation Links Centered */}
          <div className="hidden lg:flex flex-1 items-center justify-center px-2 xl:px-6 self-stretch">
            <HeaderNavLinks collectionItems={navbarCollections} />
          </div>

          {/* Right Section: Header Utility Actions (Wishlist | My Account | Search Box | Bag) */}
          <div className="flex flex-col items-end gap-2.5 shrink-0">
            {/* Top Sub-Row: Wishlist & My Account */}
            <div className="flex items-center gap-5 text-[12px] md:text-[13px] font-medium text-foreground">
              {/* Wishlist */}
              <WishlistHeaderLink />

              {/* My Account */}
              <LocalizedClientLink
                href="/account"
                className="flex items-center gap-1.5 text-foreground hover:text-black transition-colors"
                data-testid="nav-account-link"
                aria-label="My Account"
              >
                <UserIcon className="size-3.5 stroke-[1.8] text-foreground" />
                <span className="font-sans font-medium text-foreground">My Account</span>
              </LocalizedClientLink>
            </div>

            {/* Bottom Sub-Row: Search Input Box + Bag Button */}
            <div className="flex items-center gap-3">
              {/* Search Bar (Interactive client component with localized route search) */}
              <NavSearch />

              {/* Bag / Cart Button */}
              <Suspense
                fallback={
                  <LocalizedClientLink
                    className="flex items-center justify-center p-1 text-foreground"
                    href="/cart"
                    data-testid="nav-cart-link"
                  >
                    <ShoppingBagIcon className="size-6 stroke-[1.4] text-foreground" />
                  </LocalizedClientLink>
                }
              >
                <CartButton />
              </Suspense>
            </div>
          </div>
        </div>
      </header>
    </div>
  )
}
