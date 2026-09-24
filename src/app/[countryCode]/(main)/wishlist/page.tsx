"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Heart, ArrowRight, Trash2 } from "lucide-react"
import { getWishlist, toggleWishlistItem, syncWishlistWithBackend, WishlistItem } from "@lib/util/wishlist"

export default function WishlistPage() {
  const [items, setItems] = useState<WishlistItem[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let isMounted = true

    const loadWishlist = () => {
      setItems(getWishlist())
      setLoaded(true)
    }

    loadWishlist()

    // Sync with backend for authenticated customer
    syncWishlistWithBackend()
      .then((synced) => {
        if (isMounted && synced) {
          setItems(synced)
        }
      })
      .catch(() => {})

    window.addEventListener("dc_wishlist_updated", loadWishlist)
    return () => {
      isMounted = false
      window.removeEventListener("dc_wishlist_updated", loadWishlist)
    }
  }, [])

  const handleRemove = (item: WishlistItem) => {
    toggleWishlistItem(item)
  }

  if (!loaded) {
    return (
      <div className="bg-background text-foreground min-h-[60vh] flex items-center justify-center">
        <div className="size-6 border-2 border-foreground border-t-transparent animate-spin rounded-full" />
      </div>
    )
  }

  return (
    <div className="bg-background text-foreground min-h-[70vh] py-12 md:py-16">
      <div className="container-dc">
        {/* Header */}
        <div className="border-b border-border pb-8 text-center max-w-2xl mx-auto">
          <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-paper border border-border">
            <Heart className="size-6 stroke-[1.4] text-foreground fill-foreground" />
          </div>

          <p className="eyebrow text-signal mt-5">Your Collection</p>
          <h1 className="font-display text-[32px] md:text-[46px] mt-2">
            Saved Timepieces
          </h1>

          <p className="body-copy mt-3 text-xs md:text-sm text-muted-foreground">
            {items.length === 0
              ? "You currently have no timepieces saved to your wishlist."
              : `You have ${items.length} timepiece${items.length > 1 ? "s" : ""} saved in your private selection.`}
          </p>
        </div>

        {/* Content */}
        {items.length === 0 ? (
          <div className="py-16 text-center">
            <p className="body-copy text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              Explore our curated watch references and tap the heart icon on any timepiece to save it here for future review or purchase.
            </p>
            <div className="mt-8">
              <LocalizedClientLink
                href="/store"
                className="inline-flex items-center gap-2 bg-foreground text-background px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] hover:bg-neutral-800 transition-colors"
              >
                Explore Catalogue
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </LocalizedClientLink>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {items.map((item) => {
              const rawRef = item.reference?.trim() || ""
              const formattedRef = rawRef
                ? rawRef.toLowerCase().startsWith("ref")
                  ? rawRef
                  : `Ref. ${rawRef}`
                : ""
              const refAndYear = [formattedRef, item.year?.trim()]
                .filter(Boolean)
                .join(" · ")

              return (
                <article key={item.id || item.handle} className="group border border-border bg-paper flex flex-col justify-between">
                  <div>
                    <LocalizedClientLink href={`/products/${item.handle}`} className="block relative aspect-square w-full overflow-hidden bg-paper">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
                          No image available
                        </div>
                      )}

                      {item.condition ? (
                        <span className="eyebrow absolute left-4 top-4 z-10 bg-background px-2.5 py-1 text-[9px] border border-border">
                          {item.condition}
                        </span>
                      ) : null}
                    </LocalizedClientLink>

                    <div className="p-4 border-t border-neutral-200">
                      {item.maison ? (
                        <p className="eyebrow text-[10px] text-black font-bold uppercase tracking-wider">{item.maison}</p>
                      ) : null}
                      <h3 className="mt-1.5 font-sans text-[15px] font-bold tracking-tight text-black line-clamp-1">
                        <LocalizedClientLink href={`/products/${item.handle}`} className="hover:underline">
                          {item.title}
                        </LocalizedClientLink>
                      </h3>
                      {refAndYear ? (
                        <p className="mt-0.5 text-xs text-neutral-600 font-medium">{refAndYear}</p>
                      ) : null}
                      <div className="mt-3 flex items-baseline justify-between gap-3 font-sans">
                        {item.price ? (
                          <span className="text-[15px] font-bold text-black">{item.price}</span>
                        ) : (
                          <span className="text-xs text-muted-foreground italic">Price on request</span>
                        )}
                        {item.condition ? (
                          <span className="text-[11px] tracking-[0.12em] uppercase text-black font-bold">
                            {item.condition}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>

                <div className="p-4 pt-0 flex items-center gap-2 border-t border-border mt-3 pt-3">
                  <LocalizedClientLink
                    href={`/products/${item.handle}`}
                    className="flex-1 text-center py-2 bg-foreground text-background text-[10px] font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                  >
                    View Details
                  </LocalizedClientLink>
                  <button
                    type="button"
                    onClick={() => handleRemove(item)}
                    aria-label="Remove from wishlist"
                    title="Remove from wishlist"
                    className="size-8 flex items-center justify-center border border-border bg-background hover:bg-red-50 text-muted-foreground hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="size-4" strokeWidth={1.5} />
                  </button>
                </div>
              </article>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
