"use client"

import { useState, useMemo, useRef, useEffect } from "react"
import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ChevronRight } from "lucide-react"

export type NavLink = {
  label: string
  href: string
  image: string
  caption: string
}

export type NavGroup = {
  label: string
  mainHref: string
  blurb: string
  items: NavLink[]
}

const BASE_NAV_GROUPS: Omit<NavGroup, "items">[] = [
  {
    label: "ALL WATCHES",
    mainHref: "/store",
    blurb: "",
  },
  {
    label: "PRE-OWNED COLLECTIONS",
    mainHref: "/collections",
    blurb: "Explore our curated timepieces grouped by premier horological maisons, from legendary Swiss icons to Japanese mechanical classics.",
  },
  {
    label: "NEW ARRIVALS",
    mainHref: "/new-arrivals",
    blurb: "",
  },
  {
    label: "BRANDS",
    mainHref: "/brands",
    blurb: "",
  },
  {
    label: "JOURNAL",
    mainHref: "/journal",
    blurb: "",
  },
]

export default function HeaderNavLinks({
  collectionItems = [],
}: {
  collectionItems?: NavLink[]
}) {
  const [open, setOpen] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
  }

  const handleMouseEnterItem = (label: string, isDropdown: boolean) => {
    clearCloseTimeout()
    if (isDropdown) {
      setOpen(label)
      setHovered(null)
    } else {
      // Grace period if hovering adjacent items that do not have dropdowns
      closeTimeoutRef.current = setTimeout(() => {
        setOpen(null)
      }, 150)
    }
  }

  const handleMouseEnterDropdown = () => {
    clearCloseTimeout()
  }

  const handleMouseLeave = () => {
    clearCloseTimeout()
    closeTimeoutRef.current = setTimeout(() => {
      setOpen(null)
    }, 280) // 280ms comfortable grace period so pointing down does not close prematurely
  }

  useEffect(() => {
    return () => {
      clearCloseTimeout()
    }
  }, [])

  const navGroups: NavGroup[] = useMemo(() => {
    return BASE_NAV_GROUPS.map((group) => {
      if (group.label === "PRE-OWNED COLLECTIONS") {
        return {
          ...group,
          items: collectionItems,
        }
      }
      return {
        ...group,
        items: [],
      }
    })
  }, [collectionItems])

  const activeGroup = navGroups.find((n) => n.label === open)
  const hasDropdown = Boolean(activeGroup && activeGroup.items.length > 0)
  const preview =
    activeGroup?.items.find((i) => i.label === hovered) ?? activeGroup?.items[0] ?? null

  return (
    <div
      onMouseEnter={clearCloseTimeout}
      onMouseLeave={handleMouseLeave}
      className="hidden lg:flex items-center h-full w-full"
    >
      <nav className="w-full h-full flex items-center">
        <ul className="flex items-center justify-center gap-3.5 xl:gap-5 2xl:gap-7 h-full w-full">
          {navGroups.map((item) => {
            const isDropdown = item.items.length > 0
            return (
              <li
                key={item.label}
                className="h-full flex items-center"
                onMouseEnter={() => handleMouseEnterItem(item.label, isDropdown)}
              >
                <LocalizedClientLink
                  href={item.mainHref}
                  className={`py-4 text-[11px] xl:text-[12px] uppercase tracking-[0.14em] font-bold transition-colors whitespace-nowrap flex items-center h-full ${
                    open === item.label
                      ? "text-foreground font-black underline underline-offset-8 decoration-2"
                      : "text-foreground/90 hover:text-foreground hover:underline hover:underline-offset-8"
                  }`}
                >
                  {item.label}
                </LocalizedClientLink>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Mega menu dropdown */}
      {hasDropdown && activeGroup && (
        <div
          onMouseEnter={handleMouseEnterDropdown}
          onMouseLeave={handleMouseLeave}
          className={`absolute left-0 right-0 top-full border-b border-border bg-background transition-all duration-200 z-[100] ${
            open
              ? "max-h-[40rem] opacity-100 shadow-2xl pointer-events-auto"
              : "pointer-events-none max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          {/* Invisible hit bridge covering any gap between header links and dropdown */}
          <div className="absolute -top-6 inset-x-0 h-6 pointer-events-auto" />
          <div className="grid w-full grid-cols-12 items-start gap-10 px-8 py-10 xl:gap-14 xl:px-14 2xl:px-20 border-t border-border">
            <div className="col-span-3">
              <p className="font-display text-[2.25rem] leading-[1.15]">{open}</p>
              <p className="mt-4 max-w-sm lede text-sm text-muted-foreground">
                {activeGroup.blurb}
              </p>
              <LocalizedClientLink
                href={activeGroup.mainHref}
                onClick={() => setOpen(null)}
                className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-bold text-foreground link-underline"
              >
                View all {open?.toLowerCase()}
                <ChevronRight className="size-3.5" />
              </LocalizedClientLink>
            </div>
            <ul className="col-span-3 grid grid-cols-1 gap-y-3.5 xl:grid-cols-1">
              {activeGroup.items.map((sub) => (
                <li key={sub.label}>
                  <LocalizedClientLink
                    href={sub.href}
                    onMouseEnter={() => setHovered(sub.label)}
                    onFocus={() => setHovered(sub.label)}
                    onClick={() => setOpen(null)}
                    className={`inline-flex items-center gap-2 text-sm transition-colors ${
                      preview?.label === sub.label
                        ? "text-foreground font-semibold"
                        : "text-muted-foreground"
                    } hover:text-foreground`}
                  >
                    {sub.label}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
            {preview ? (
              <LocalizedClientLink
                href={preview.href}
                onClick={() => setOpen(null)}
                className="group col-span-6 grid grid-cols-[1.35fr_1fr] items-center gap-8 border border-border p-4 bg-paper/50 hover:bg-paper transition-colors"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper/80 border border-border flex items-center justify-center p-3">
                  <Image
                    key={preview.image}
                    src={preview.image}
                    alt={preview.label}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-contain p-2 transition-transform duration-[700ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div>
                  <p className="eyebrow text-muted-foreground text-[10px]">{open}</p>
                  <p className="mt-2 font-display text-[1.5rem] leading-snug">
                    {preview.label}
                  </p>
                  <p className="lede mt-2 max-w-sm text-xs text-muted-foreground">
                    {preview.caption}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em]">
                    Explore
                    <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </LocalizedClientLink>
            ) : null}
          </div>
        </div>
      )}
    </div>
  )
}
