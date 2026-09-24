import React, { Suspense } from "react"

import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

import ProductActionsWrapper from "./product-actions-wrapper"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
  images: HttpTypes.StoreProductImage[]
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
  images,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  const category = product.categories?.[0] || product.collection
  const categoryName = (category && "name" in category ? (category as { name?: string }).name : category?.title) || "DIVE"
  const categoryHandle = category?.handle || "dive"

  const metaRecord = (product.metadata as Record<string, unknown> | null) || {}
  const maison = (typeof metaRecord.maison === "string" ? metaRecord.maison : product.collection?.title || "").trim()

  let shortTitle = product.title || ""
  if (maison && shortTitle.toLowerCase().startsWith(maison.toLowerCase())) {
    shortTitle = shortTitle.substring(maison.length).trim()
  }

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div
        className="container-dc py-6 md:py-8"
        data-testid="product-container"
      >
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-black font-bold">
          <LocalizedClientLink href="/" className="hover:underline text-black font-bold">HOME</LocalizedClientLink>
          <span className="text-black font-bold">/</span>
          <LocalizedClientLink href="/store" className="hover:underline text-black font-bold">WATCHES</LocalizedClientLink>
          <span className="text-black font-bold">/</span>
          <LocalizedClientLink href={`/collections/${categoryHandle}`} className="hover:underline text-black font-bold">
            {categoryName.toUpperCase()}
          </LocalizedClientLink>
          <span className="text-black font-bold">/</span>
          <span className="text-black font-extrabold">{shortTitle.toUpperCase()}</span>
        </nav>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7 w-full">
            <ImageGallery images={images} />
          </div>

          {/* Right Column: Purchase & Specs Panel */}
          <div className="lg:col-span-5 w-full lg:sticky lg:top-28 flex flex-col gap-6">
            <ProductInfo product={product} />

            <Suspense
              fallback={
                <ProductActions
                  disabled={true}
                  product={product}
                  region={region}
                />
              }
            >
              <ProductActionsWrapper id={product.id} region={region} initialProduct={product} />
            </Suspense>
          </div>
        </div>
      </div>

      {/* Detailed Specifications & Information Section */}
      <div className="border-t border-border bg-background py-14 md:py-20">
        <div className="container-dc">
          <ProductTabs product={product} />
        </div>
      </div>

      {/* Related Products Section */}
      <div
        className="border-t border-border bg-paper py-16 md:py-24"
        data-testid="related-products-container"
      >
        <div className="container-dc">
          <Suspense fallback={<SkeletonRelatedProducts />}>
            <RelatedProducts product={product} countryCode={countryCode} />
          </Suspense>
        </div>
      </div>
    </div>
  )
}

export default ProductTemplate

