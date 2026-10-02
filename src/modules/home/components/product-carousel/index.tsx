"use client"

import { useCallback, useEffect, useState } from "react"
import useEmblaCarousel from "embla-carousel-react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Image from "next/image"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { adaptMedusaToWatch } from "@lib/util/watch-adapter"
import { getProductPrice } from "@lib/util/get-product-price"

import WishlistCardButton from "@modules/common/components/wishlist-card-button"

function CarouselProductCard({
  product,
}: {
  product: HttpTypes.StoreProduct
}) {
  const watch = adaptMedusaToWatch(product)
  const { cheapestPrice } = getProductPrice({ product })

  return (
    <article className="group min-w-0 flex-[0_0_72%] sm:flex-[0_0_46%] lg:flex-[0_0_30%] xl:flex-[0_0_23%]">
      <LocalizedClientLink
        href={`/products/${watch.slug}`}
        className="block"
        data-testid="product-link"
      >
        <div className="product-canvas relative aspect-square w-full overflow-hidden border border-border bg-paper">
          {watch.image ? (
            <Image
              src={watch.image}
              alt={`${watch.maison} ${watch.name}`}
              fill
              sizes="(max-width: 640px) 72vw, (max-width: 1024px) 46vw, 30vw"
              className="absolute inset-0 size-full select-none object-cover object-center transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
              draggable={false}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-paper text-muted-foreground text-xs">
              No image
            </div>
          )}
          {watch.isSold ? (
            <span className="absolute left-4 top-4 z-20 bg-black text-white px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase border border-white/20 shadow-md">
              SOLD
            </span>
          ) : watch.tag ? (
            <span className="eyebrow absolute left-4 top-4 z-10 bg-background px-2.5 py-1 text-[9px] border border-border">
              {watch.tag}
            </span>
          ) : null}

          {watch.isSold && (
            <div className="absolute inset-0 bg-neutral-900/10 pointer-events-none z-[5]" />
          )}

          <WishlistCardButton
            item={{
              id: product.id,
              handle: watch.slug,
              title: watch.name,
              maison: watch.maison,
              price: cheapestPrice?.calculated_price || watch.price,
              image: watch.image,
              reference: watch.reference,
            }}
          />
        </div>
        <div className="pt-4">
          <p className="eyebrow text-[10px] text-muted-foreground">{watch.maison}</p>
          <h3 className="mt-1.5 font-sans text-[15px] font-medium tracking-tight text-foreground">
            {watch.name}
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {watch.reference ? `Ref. ${watch.reference}` : ""}
            {watch.reference && watch.metadata.year ? ` · ${watch.metadata.year}` : watch.metadata.year || ""}
          </p>
          <div className="mt-2.5 flex items-center gap-2">
            {watch.isSold ? (
              <>
                <span className="text-[14px] font-bold text-neutral-400 line-through">
                  {cheapestPrice?.calculated_price || watch.price}
                </span>
                <span className="text-[11px] font-extrabold tracking-widest uppercase text-white bg-black px-2 py-0.5 border border-black shadow-sm">
                  SOLD
                </span>
              </>
            ) : (
              <p className="text-[15px] font-bold text-black">
                {cheapestPrice?.calculated_price || watch.price}
              </p>
            )}
          </div>
        </div>
      </LocalizedClientLink>
    </article>
  )
}

export default function ProductCarousel({
  eyebrow,
  title,
  products,
  viewAllHref = "/store",
}: {
  eyebrow: string
  title: string
  products: HttpTypes.StoreProduct[]
  region?: HttpTypes.StoreRegion
  countryCode?: string
  viewAllHref?: string
}) {
  const [emblaRef, embla] = useEmblaCarousel({
    align: "start",
    loop: false,
    dragFree: true,
  })
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const onSelect = useCallback(() => {
    if (!embla) return
    setCanPrev(embla.canScrollPrev())
    setCanNext(embla.canScrollNext())
  }, [embla])

  useEffect(() => {
    if (!embla) return
    onSelect()
    embla.on("select", onSelect)
    embla.on("reInit", onSelect)
    return () => {
      embla.off("select", onSelect)
      embla.off("reInit", onSelect)
    }
  }, [embla, onSelect])

  const watchProducts = (products || []).filter(
    (p) =>
      !["sweatshirt", "t-shirt", "sweatpants", "shorts"].includes(
        p.handle?.toLowerCase() || ""
      ) && !p.title?.toLowerCase().includes("medusa")
  )

  if (!watchProducts || watchProducts.length === 0) return null

  return (
    <section className="pt-10 pb-4 md:py-20">
      <div className="container-dc">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-signal">{eyebrow}</p>
            <h2 className="mt-5 text-[30px] md:text-[44px]">{title}</h2>
          </div>
          <div className="flex items-center gap-6">
            <LocalizedClientLink
              href={viewAllHref}
              className="link-underline hidden text-sm md:inline-block"
            >
              View all
            </LocalizedClientLink>
            <div className="hidden gap-2 md:flex">
              <button
                aria-label="Scroll left"
                disabled={!canPrev}
                onClick={() => embla?.scrollPrev()}
                className="border border-border p-2.5 transition hover:border-foreground disabled:opacity-30 disabled:hover:border-border"
              >
                <ArrowLeft className="size-4" strokeWidth={1.5} />
              </button>
              <button
                aria-label="Scroll right"
                disabled={!canNext}
                onClick={() => embla?.scrollNext()}
                className="border border-border p-2.5 transition hover:border-foreground disabled:opacity-30 disabled:hover:border-border"
              >
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-9 overflow-hidden" ref={emblaRef}>
        <div className="container-dc flex gap-4 md:gap-6">
          {watchProducts.map((product) => (
            <CarouselProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="container-dc mt-4 md:hidden">
        <LocalizedClientLink href={viewAllHref} className="link-underline text-sm">
          View all
        </LocalizedClientLink>
      </div>
    </section>
  )
}
