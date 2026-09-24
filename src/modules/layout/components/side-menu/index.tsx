"use client"

import { Popover, PopoverButton, PopoverPanel, Transition } from "@headlessui/react"
import Image from "next/image"
import { XMark } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Text } from "@modules/common/components/ui"
import { Fragment } from "react"
import ReactCountryFlag from "react-country-flag"
import { Locale } from "@lib/data/locales"

const SideMenuItems: { label: string; href: string }[] = [
  { label: "All Watches", href: "/store" },
  { label: "Pre-Owned Collections", href: "/collections" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Brands", href: "/brands" },
  { label: "Journal", href: "/journal" },
  { label: "Account", href: "/account" },
  { label: "Search", href: "/store" },
  { label: "Bag", href: "/cart" },
]

type SideMenuProps = {
  regions?: HttpTypes.StoreRegion[] | null
  locales?: Locale[] | null
  currentLocale?: string | null
}

const SideMenu = ({ locales: _locales, currentLocale: _currentLocale }: SideMenuProps) => {
  return (
    <div className="h-full">
      <div className="flex items-center h-full">
        <Popover className="h-full flex">
          {({ open, close }) => (
            <>
              <div className="relative flex h-full">
                <PopoverButton
                  data-testid="nav-menu-button"
                  className="relative h-full flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium transition-colors hover:text-foreground focus:outline-none p-1"
                  aria-label="Open navigation menu"
                >
                  <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <line x1="3" y1="7" x2="21" y2="7" />
                    <line x1="3" y1="12" x2="17" y2="12" />
                    <line x1="3" y1="17" x2="21" y2="17" />
                  </svg>
                  <span className="sr-only sm:not-sr-only">Menu</span>
                </PopoverButton>
              </div>

              {open && (
                <div
                  className="fixed inset-0 z-[99] bg-black/60 backdrop-blur-sm transition-opacity"
                  onClick={close}
                  data-testid="side-menu-backdrop"
                />
              )}

              <Transition
                show={open}
                as={Fragment}
                enter="transition ease-out duration-300 transform"
                enterFrom="-translate-x-full"
                enterTo="translate-x-0"
                leave="transition ease-in duration-200 transform"
                leaveFrom="translate-x-0"
                leaveTo="-translate-x-full"
              >
                <PopoverPanel className="fixed inset-y-0 left-0 z-[100] w-full max-w-sm sm:w-80 h-screen bg-neutral-950 text-neutral-100 border-r border-neutral-800 shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
                  <div data-testid="nav-menu-popup" className="flex flex-col h-full justify-between">
                    {/* Drawer Header */}
                    <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                      <LocalizedClientLink href="/" onClick={close} className="flex shrink-0 items-center -my-3">
                        <Image
                          src="/images/logo/logo.jpeg"
                          alt="Dial Calibre"
                          width={140}
                          height={96}
                          className="h-24 w-auto object-contain mix-blend-multiply"
                        />
                      </LocalizedClientLink>
                      <button
                        data-testid="close-menu-button"
                        onClick={close}
                        className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-900 rounded-full transition-colors"
                        aria-label="Close menu"
                      >
                        <XMark className="size-5" />
                      </button>
                    </div>

                    {/* Menu Links */}
                    <nav className="my-6 flex-1">
                      <ul className="flex flex-col gap-3">
                        {SideMenuItems.map((item) => {
                          return (
                            <li key={item.label}>
                              <LocalizedClientLink
                                href={item.href}
                                className="group flex items-center justify-between text-lg font-light tracking-wide text-neutral-200 hover:text-white transition-colors py-1 border-b border-neutral-900/60"
                                onClick={close}
                                data-testid={`${item.label.toLowerCase()}-link`}
                              >
                                <span>{item.label}</span>
                                <span className="text-xs uppercase tracking-widest text-neutral-500 group-hover:text-amber-400 transition-colors opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-200">
                                  →
                                </span>
                              </LocalizedClientLink>
                            </li>
                          )
                        })}
                      </ul>
                    </nav>

                    {/* Footer Section */}
                    <div className="border-t border-neutral-800 pt-5 flex flex-col gap-y-4">
                      {/* Fixed Pakistan Shipping Indicator */}
                      <div className="flex items-center justify-between text-xs text-neutral-400 bg-neutral-900/60 border border-neutral-800 rounded-md px-3.5 py-2.5">
                        <span className="text-neutral-400 font-medium">Shipping to:</span>
                        <span className="flex items-center gap-x-2 font-medium text-white">
                          <ReactCountryFlag
                            svg
                            style={{ width: "16px", height: "16px" }}
                            countryCode="pk"
                          />
                          Pakistan
                        </span>
                      </div>

                      <Text className="text-[11px] text-neutral-500 text-center tracking-wide">
                        © {new Date().getFullYear()} Dial Calibre. All rights reserved.
                      </Text>
                    </div>
                  </div>
                </PopoverPanel>
              </Transition>
            </>
          )}
        </Popover>
      </div>
    </div>
  )
}

export default SideMenu
