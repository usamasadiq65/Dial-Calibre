import Image from "next/image"
import { adaptMedusaToWatch } from "@lib/util/watch-adapter"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import PreviewPrice from "./price"
import { getProductPrice } from "@lib/util/get-product-price"
import WishlistCardButton from "@modules/common/components/wishlist-card-button"

export default function ProductPreview({
  product,
  isFeatured: _isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const watch = adaptMedusaToWatch(product)
  const { cheapestPrice } = getProductPrice({ product })

  const primaryImage = watch.image
  const secondaryImage = watch.images[1] || watch.image

  return (
    <article data-testid="product-wrapper" data-value={watch.slug} className="group">
      <LocalizedClientLink
        href={`/products/${watch.slug}`}
        className="block"
        data-testid="product-link"
      >
        <div className="product-canvas group relative aspect-square w-full overflow-hidden border border-border bg-paper">
          <Image
            src={primaryImage}
            alt={`${watch.maison} ${watch.name}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] group-hover:opacity-0"
          />
          <Image
            src={secondaryImage}
            alt=""
            aria-hidden="true"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="scale-[1.035] object-cover object-center opacity-0 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
          />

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
              image: primaryImage,
              reference: watch.reference,
              year: watch.metadata?.year,
              condition: watch.metadata?.condition || watch.tag,
            }}
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 translate-y-3 bg-background/92 px-4 py-3 opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <p className="text-[11px] tracking-[0.14em] uppercase text-ink-soft">
              {watch.isSold ? "Acquired · View Details" : "View this timepiece"}
            </p>
          </div>
        </div>

        <div className="mt-4 border-t border-neutral-200 pt-4">
          <p className="eyebrow text-[10px] text-black font-bold uppercase tracking-wider">{watch.maison}</p>
          <h3 className="mt-1.5 font-sans text-[15px] font-bold tracking-tight text-black">
            {watch.name}
          </h3>
          <p className="mt-0.5 text-xs text-neutral-600 font-medium">
            {watch.reference ? `Ref. ${watch.reference}` : ""}
            {watch.reference && watch.metadata.year ? ` · ${watch.metadata.year}` : watch.metadata.year || ""}
          </p>
          <div className="mt-3 flex items-baseline justify-between gap-3 font-sans">
            {watch.isSold ? (
              <div className="flex items-center gap-2">
                <span className="text-[14px] font-bold text-neutral-400 line-through" data-testid="product-price">
                  {cheapestPrice ? <PreviewPrice price={cheapestPrice} /> : watch.price}
                </span>
                <span className="text-[11px] font-extrabold tracking-widest uppercase text-white bg-black px-2 py-0.5 border border-black shadow-sm">
                  SOLD
                </span>
              </div>
            ) : (
              <span className="text-[15px] font-bold text-black" data-testid="product-price">
                {cheapestPrice ? <PreviewPrice price={cheapestPrice} /> : watch.price}
              </span>
            )}
            {watch.metadata.condition ? (
              <span className="text-[11px] tracking-[0.12em] uppercase text-black font-bold">
                {watch.metadata.condition}
              </span>
            ) : null}
          </div>
        </div>
      </LocalizedClientLink>
    </article>
  )
}
