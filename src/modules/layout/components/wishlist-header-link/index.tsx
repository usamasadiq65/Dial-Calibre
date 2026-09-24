"use client"

import { useState, useEffect } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Heart } from "lucide-react"
import { getWishlist } from "@lib/util/wishlist"

export default function WishlistHeaderLink() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const updateCount = () => {
      const list = getWishlist()
      setCount(list.length)
    }

    updateCount()
    window.addEventListener("dc_wishlist_updated", updateCount)
    return () => window.removeEventListener("dc_wishlist_updated", updateCount)
  }, [])

  return (
    <LocalizedClientLink
      href="/wishlist"
      className="flex items-center gap-1.5 text-foreground hover:text-black transition-colors"
      aria-label="Wishlist"
    >
      <Heart className={`size-3.5 stroke-[1.8] ${count > 0 ? "fill-foreground text-foreground" : "text-foreground"}`} />
      <span className="font-sans font-medium text-foreground">
        Wishlist {count > 0 ? `(${count})` : ""}
      </span>
    </LocalizedClientLink>
  )
}
