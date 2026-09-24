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
      <div className="bg-neutral-950 text-neutral-300 border-b border-neutral-800 py-2">
        <div className="container-dc flex items-center justify-center text-[11px] font-medium tracking-[0.18em] uppercase text-center">
          <span>AUTHENTICATED TIMEPIECES · INSURED DELIVERY ACROSS PAKISTAN</span>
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
