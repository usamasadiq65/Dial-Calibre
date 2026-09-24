"use client"

import { useState, useEffect, MouseEvent } from "react"
import { Heart } from "lucide-react"
import { isInWishlist, toggleWishlistItem, WishlistItem } from "@lib/util/wishlist"

export default function WishlistCardButton({ item }: { item: WishlistItem }) {
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setSaved(isInWishlist(item.id || item.handle))
    const handleUpdate = () => setSaved(isInWishlist(item.id || item.handle))
    window.addEventListener("dc_wishlist_updated", handleUpdate)
    return () => window.removeEventListener("dc_wishlist_updated", handleUpdate)
  }, [item.id, item.handle])

  const handleClick = (e: MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const nowSaved = toggleWishlistItem(item)
    setSaved(nowSaved)
  }

  return (
    <button
      type="button"
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      title={saved ? "Saved in Wishlist" : "Save to Wishlist"}
      onClick={handleClick}
      className={`absolute right-3 top-3 z-10 grid size-9 place-items-center transition duration-300 ${
        saved
          ? "bg-background text-foreground opacity-100 shadow-sm border border-border"
          : "bg-background/80 text-foreground opacity-0 group-hover:opacity-100 hover:bg-background border border-border"
      }`}
    >
      <Heart className={`size-4 stroke-[1.5] ${saved ? "fill-foreground text-foreground" : "text-foreground"}`} />
    </button>
  )
}
