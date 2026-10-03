export type MaisonCollectionDef = {
  id: string
  handle: string
  label: string
  brandKey: string
  caption: string
  defaultImage: string
}

export const MAISON_COLLECTIONS: MaisonCollectionDef[] = [
  {
    id: "seiko-5-automatic-quartz",
    handle: "seiko-5-automatic-quartz",
    label: "Seiko 5 Automatic / Quartz",
    brandKey: "seiko",
    caption: "Pioneering Japanese automatic and quartz timepieces with iconic day-date dials.",
    defaultImage: "/assets/chatgpt-gemini-images/seiko.png",
  },
  {
    id: "rolex",
    handle: "rolex",
    label: "Rolex",
    brandKey: "rolex",
    caption: "Legendary luxury timepieces featuring iconic Oyster cases, rotating bezels, and precision movements.",
    defaultImage: "/assets/chatgpt-gemini-images/rolex-4.png",
  },
  {
    id: "citizen-automatic",
    handle: "citizen-automatic",
    label: "Citizen Automatic",
    brandKey: "citizen",
    caption: "Renowned Japanese craftsmanship and precision automatic mechanical calibers.",
    defaultImage: "/assets/chatgpt-gemini-images/citizen-octagonal.png",
  },
  {
    id: "orient-automatic",
    handle: "orient-automatic",
    label: "Orient Automatic",
    brandKey: "orient",
    caption: "In-house mechanical watchmaking with distinctive dials and robust automatic movements.",
    defaultImage: "/assets/chatgpt-gemini-images/orient-multi-calendar.png",
  },
  {
    id: "ricoh-automatic",
    handle: "ricoh-automatic",
    label: "Ricoh Automatic",
    brandKey: "ricoh",
    caption: "Rare vintage Japanese automatic mechanical references with distinctive retro geometry.",
    defaultImage: "/assets/chatgpt-gemini-images/ricoh-maroon-sector.png",
  },
  {
    id: "western-automatic-handwinding",
    handle: "western-automatic-handwinding",
    label: "Western Automatic / Handwinding",
    brandKey: "western",
    caption: "Classic vintage horology showcasing automatic and traditional hand-wound calibers.",
    defaultImage: "/assets/chatgpt-gemini-images/west-end-sowar.png",
  },
]

export const STATIC_NAVBAR_COLLECTIONS = MAISON_COLLECTIONS.map((m) => ({
  label: m.label,
  href: `/collections/${m.handle}`,
  image: m.defaultImage,
  caption: m.caption,
}))

import { HttpTypes } from "@medusajs/types"

export function matchesMaisonBrand(
  product: HttpTypes.StoreProduct | Record<string, unknown> | null | undefined,
  brandKey: string
): boolean {
  if (!product) return false
  const meta = (product.metadata as Record<string, unknown>) || {}
  const brand = String(meta.brand || "").toLowerCase().trim()
  const maison = String(meta.maison || "").toLowerCase().trim()
  const title = String((product as HttpTypes.StoreProduct).title || "").toLowerCase().trim()
  const handle = String((product as HttpTypes.StoreProduct).handle || "").toLowerCase().trim()
  const key = brandKey.toLowerCase().trim()

  // Alba is a separate brand even when its description mentions Seiko.
  if (key === "seiko" && [brand, maison, title, handle].some((value) => value.includes("alba"))) {
    return false
  }

  if (key === "western" || key === "west" || key === "west-end" || key === "west end") {
    return (
      brand.includes("western") ||
      brand.includes("west end") ||
      brand.includes("west-end") ||
      brand.includes("west") ||
      maison.includes("western") ||
      maison.includes("west end") ||
      maison.includes("west-end") ||
      maison.includes("west") ||
      title.includes("western") ||
      title.includes("west end") ||
      title.includes("west") ||
      handle.includes("western") ||
      handle.includes("west-end") ||
      handle.includes("west")
    )
  }

  return (
    brand.includes(key) ||
    maison.includes(key) ||
    title.includes(key) ||
    handle.includes(key)
  )
}

export function getActiveMaisonCollections(
  products: (HttpTypes.StoreProduct | Record<string, unknown>)[]
) {
  return MAISON_COLLECTIONS.map((m) => {
    const matching = (products || []).filter((p) => matchesMaisonBrand(p, m.brandKey))
    const firstProduct = matching[0] as HttpTypes.StoreProduct | undefined
    const firstImg =
      firstProduct?.thumbnail ||
      firstProduct?.images?.[0]?.url ||
      m.defaultImage

    return {
      ...m,
      count: matching.length,
      image: firstImg,
      href: `/collections/${m.handle}`,
    }
  })
}

/**
 * Returns only the maison collections that have at least 1 watch present on the site.
 */
export function getNavbarMaisonCollections(
  products: (HttpTypes.StoreProduct | Record<string, unknown>)[]
) {
  return getActiveMaisonCollections(products).filter((item) => item.count >= 1)
}
