"use client"

import { addToCart } from "@lib/data/cart"
import { useIntersection } from "@lib/hooks/use-in-view"
import { HttpTypes } from "@medusajs/types"
import { Button, clx } from "@modules/common/components/ui"
import { isEqual } from "lodash"
import { useParams, usePathname, useSearchParams, useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"
import ProductPrice from "../product-price"
import MobileActions from "./mobile-actions"
import { Heart, ArrowRight } from "lucide-react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { isInWishlist, toggleWishlistItem } from "@lib/util/wishlist"
import { adaptMedusaToWatch } from "@lib/util/watch-adapter"
import { getProductPrice } from "@lib/util/get-product-price"

import AcquireAuthModal from "@modules/products/components/acquire-auth-modal"

type ProductActionsProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  cart?: HttpTypes.StoreCart | null
  customer?: HttpTypes.StoreCustomer | null
  disabled?: boolean
}

const optionsAsKeymap = (
  variantOptions: HttpTypes.StoreProductVariant["options"]
) => {
  return variantOptions?.reduce((acc: Record<string, string>, varopt) => {
    if (varopt.option_id) acc[varopt.option_id] = varopt.value
    return acc
  }, {})
}

export default function ProductActions({
  product,
  cart,
  customer,
  disabled,
}: ProductActionsProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [options, setOptions] = useState<Record<string, string | undefined>>({})
  const [isAdding, setIsAdding] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const countryCode = useParams().countryCode as string

  // If there is only 1 variant, preselect the options
  useEffect(() => {
    if (product.variants?.length === 1) {
      const variantOptions = optionsAsKeymap(product.variants[0].options)
      setOptions(variantOptions ?? {})
    }
  }, [product.variants])

  const selectedVariant = useMemo(() => {
    if (!product.variants || product.variants.length === 0) {
      return
    }

    return product.variants.find((v) => {
      const variantOptions = optionsAsKeymap(v.options)
      return isEqual(variantOptions, options)
    })
  }, [product.variants, options])

  // update the options when a variant is selected
  const setOptionValue = (optionId: string, value: string) => {
    setOptions((prev) => ({
      ...prev,
      [optionId]: value,
    }))
  }

  //check if the selected options produce a valid variant
  const isValidVariant = useMemo(() => {
    return product.variants?.some((v) => {
      const variantOptions = optionsAsKeymap(v.options)
      return isEqual(variantOptions, options)
    })
  }, [product.variants, options])

  useEffect(() => {
    // Only update URL with v_id if there are multiple variants
    if ((product.variants?.length ?? 0) <= 1) return

    const params = new URLSearchParams(searchParams.toString())
    const value = isValidVariant ? selectedVariant?.id : null

    if (params.get("v_id") === value) {
      return
    }

    if (value) {
      params.set("v_id", value)
    } else {
      params.delete("v_id")
    }

    router.replace(pathname + "?" + params.toString())
  }, [selectedVariant, isValidVariant, product.variants])

  // check if the selected variant is in stock (1 piece per unique timepiece)
  const inStock = useMemo(() => {
    if (!selectedVariant) {
      const watch = adaptMedusaToWatch(product)
      return watch.inStock
    }
    if (selectedVariant.allow_backorder) return true
    if (selectedVariant.manage_inventory) {
      return (selectedVariant.inventory_quantity ?? 0) > 0
    }
    return (selectedVariant.inventory_quantity ?? 1) > 0
  }, [selectedVariant, product])

  // Check if this timepiece is already in the client's bag
  const isAlreadyInCart = useMemo(() => {
    return !!cart?.items?.some((i) => i.variant_id === selectedVariant?.id)
  }, [cart, selectedVariant])

  const actionsRef = useRef<HTMLDivElement>(null)
  const inView = useIntersection(actionsRef, "0px")

  const meta = (product.metadata as Record<string, unknown>) || {}

  // add the selected variant to the cart, or navigate if already in cart
  const handleAddToCart = async () => {
    if (!selectedVariant?.id || !inStock) return null

    // Strictly require customer authentication before acquiring/adding to cart
    if (!customer) {
      setShowAuthModal(true)
      return
    }

    if (isAlreadyInCart) {
      router.push(`/${countryCode}/cart`)
      return
    }

    setIsAdding(true)

    try {
      await addToCart({
        variantId: selectedVariant.id,
        quantity: 1,
        countryCode,
      })
      router.push(`/${countryCode}/cart`)
    } catch (e) {
      console.warn("Could not add to cart:", e)
      router.push(`/${countryCode}/cart`)
    } finally {
      setIsAdding(false)
    }
  }

  const [savedInWishlist, setSavedInWishlist] = useState(false)

  useEffect(() => {
    setSavedInWishlist(isInWishlist(product.id || product.handle || ""))
    const checkWishlist = () => {
      setSavedInWishlist(isInWishlist(product.id || product.handle || ""))
    }
    window.addEventListener("dc_wishlist_updated", checkWishlist)
    return () => window.removeEventListener("dc_wishlist_updated", checkWishlist)
  }, [product.id, product.handle])

  const handleToggleWishlist = () => {
    const watch = adaptMedusaToWatch(product)
    const { cheapestPrice } = getProductPrice({ product })
    const priceText = cheapestPrice?.calculated_price || watch.price

    const added = toggleWishlistItem({
      id: product.id,
      handle: product.handle || "",
      title: watch.name || product.title || "",
      maison: watch.maison || (meta.maison as string) || (product.collection?.title),
      price: priceText,
      image: watch.image || product.thumbnail || undefined,
      reference: watch.reference,
      year: watch.metadata?.year,
      condition: watch.metadata?.condition || watch.tag,
    })
    setSavedInWishlist(added)
  }

  return (
    <>
      <div className="flex flex-col gap-y-4" ref={actionsRef}>
        <ProductPrice product={product} variant={selectedVariant} />

        <div className="mt-1" data-testid="product-options">
          <p className="eyebrow text-[10px] text-black uppercase tracking-widest font-bold">Configuration</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              className="border-2 border-black px-4 py-2 text-xs font-bold text-black bg-white"
            >
              {selectedVariant?.title && selectedVariant.title !== "Default Title" && selectedVariant.title !== "Default Timepiece"
                ? selectedVariant.title
                : "As pictured"}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!inStock ? (
            <div className="flex items-center gap-2.5 p-2.5 bg-neutral-100 border border-neutral-300 w-full">
              <span className="bg-black text-white px-2.5 py-0.5 text-[10px] font-extrabold tracking-[0.2em] uppercase">
                SOLD
              </span>
              <p className="text-[12px] tracking-[0.14em] uppercase text-black font-bold">
                Archived · This timepiece has been acquired
              </p>
            </div>
          ) : isAlreadyInCart ? (
            <p className="text-[12px] tracking-[0.14em] uppercase text-black font-bold flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-black inline-block animate-pulse" />
              Already in your bag (1 unique piece reserved)
            </p>
          ) : (
            <p className="text-[12px] tracking-[0.14em] uppercase text-black font-bold flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-emerald-600 inline-block animate-pulse" />
              Unique piece available (1 in stock)
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!inStock ? (
            <div
              className="flex-1 h-12 bg-neutral-100 border-2 border-black flex items-center justify-center gap-2.5 select-none shadow-sm"
              data-testid="add-product-button"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 inline-block" />
              <span className="text-black font-extrabold uppercase tracking-[0.25em] text-xs">
                SOLD OUT
              </span>
            </div>
          ) : (
            <Button
              onClick={handleAddToCart}
              disabled={isAdding}
              variant="primary"
              className={clx(
                "flex-1 h-12 border-none rounded-none uppercase tracking-[0.22em] text-[11px] font-medium transition-colors cursor-pointer",
                isAlreadyInCart
                  ? "bg-neutral-900 hover:bg-black text-white"
                  : "bg-black hover:bg-neutral-800 text-white"
              )}
              isLoading={isAdding}
              data-testid="add-product-button"
            >
              {isAdding
                ? "Adding to bag..."
                : isAlreadyInCart
                ? "Already In Bag — View Cart"
                : "Acquire timepiece"}
            </Button>
          )}

          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={savedInWishlist ? "Remove from wishlist" : "Add to wishlist"}
            title={savedInWishlist ? "Saved in Wishlist" : "Save to Wishlist"}
            className="size-12 flex items-center justify-center border-2 border-black bg-white hover:bg-neutral-100 transition-colors shrink-0"
          >
            <Heart className={`size-5 stroke-[1.8] ${savedInWishlist ? "fill-black text-black" : "text-black"}`} />
          </button>
        </div>

        {meta.condition || meta.boxAndPapers || meta.imperfections ? (
          <div className="mt-2 border-2 border-neutral-300 bg-white">
            <p className="border-b border-neutral-300 px-4 py-2.5 text-[10px] tracking-[0.18em] uppercase text-black font-extrabold">
              Condition &amp; completeness
            </p>
            <dl className="px-4 text-xs divide-y divide-neutral-200">
              {meta.condition ? (
                <div className="flex items-baseline justify-between py-2.5">
                  <dt className="text-[11px] tracking-[0.14em] uppercase text-black font-bold">Condition</dt>
                  <dd className="text-right text-black font-bold">{String(meta.condition)}</dd>
                </div>
              ) : null}
              {meta.boxAndPapers ? (
                <div className="flex items-baseline justify-between py-2.5">
                  <dt className="text-[11px] tracking-[0.14em] uppercase text-black font-bold">Box and papers</dt>
                  <dd className="text-right text-black font-bold">{String(meta.boxAndPapers)}</dd>
                </div>
              ) : null}
              {meta.imperfections ? (
                <div className="flex items-baseline justify-between py-2.5 gap-4">
                  <dt className="text-[11px] tracking-[0.14em] uppercase text-black font-bold shrink-0">Noted</dt>
                  <dd className="text-right text-black text-[11px] leading-snug font-bold">{String(meta.imperfections)}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        ) : null}

        <p className="text-[11px] leading-relaxed text-black font-medium mt-1">
          Insured delivery across Pakistan. Condition is described as observed; ask us for further images before you commit.
        </p>

        {/* Private Watch Review Appointment CTA */}
        <div className="mt-4 border-2 border-neutral-300 bg-neutral-50 p-4 transition hover:border-black">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-black">
              Private Consultation
            </span>
            <span className="text-[10px] uppercase tracking-wider text-black font-semibold">
              Video / Call
            </span>
          </div>
          <p className="text-xs text-black mt-1.5 leading-snug font-medium">
            Inspect this specific watch closely with our specialist before making your decision.
          </p>
          <LocalizedClientLink
            href={`/book-appointment?watch=${product.handle}`}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-black hover:underline transition-colors"
          >
            Book an appointment to review
            <ArrowRight className="size-3.5 stroke-[2]" />
          </LocalizedClientLink>
        </div>

        <MobileActions
          product={product}
          variant={selectedVariant}
          options={options}
          updateOptions={setOptionValue}
          inStock={inStock}
          handleAddToCart={handleAddToCart}
          isAdding={isAdding}
          show={!inView}
          optionsDisabled={!!disabled || isAdding}
        />

        <AcquireAuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onSuccess={async () => {
            if (!selectedVariant?.id || !inStock) return
            try {
              await addToCart({
                variantId: selectedVariant.id,
                quantity: 1,
                countryCode,
              })
              router.push(`/${countryCode}/cart`)
            } catch (e) {
              console.warn("Could not add to cart after login:", e)
              router.push(`/${countryCode}/cart`)
            }
          }}
          watchTitle={product.title || "Timepiece"}
          countryCode={countryCode}
          productHandle={product.handle || ""}
        />
      </div>
    </>
  )
}
