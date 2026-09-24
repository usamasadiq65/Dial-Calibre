"use client"

import { useState } from "react"
import Image from "next/image"
import { HttpTypes } from "@medusajs/types"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
  const [activeImage, setActiveImage] = useState(0)
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null)

  const imageList = images && images.length ? images.map((img) => img.url) : ["/assets/product-1.jpg"]
  const currentSrc = imageList[Math.min(activeImage, imageList.length - 1)] || imageList[0]

  return (
    <div className="flex flex-col gap-4 sm:flex-row lg:gap-6">
      {imageList.length > 1 ? (
        <div className="order-2 flex gap-3 sm:order-1 sm:w-20 sm:shrink-0 sm:flex-col lg:w-24">
          {imageList.map((src, i) => (
            <button
              key={i}
              type="button"
              aria-label={`View image ${i + 1}`}
              aria-pressed={i === activeImage}
              onClick={() => setActiveImage(i)}
              className={`w-20 shrink-0 overflow-hidden border bg-paper transition lg:w-24 aspect-square relative ${
                i === activeImage
                  ? "border-foreground"
                  : "border-transparent hover:border-border"
              }`}
            >
              <Image
                src={src}
                alt=""
                width={96}
                height={96}
                className="aspect-square w-full object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}

      <div className="order-1 min-w-0 flex-1 sm:order-2">
        <div
          className="relative overflow-hidden bg-paper border border-border"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            setZoom({
              x: ((e.clientX - rect.left) / rect.width) * 100,
              y: ((e.clientY - rect.top) / rect.height) * 100,
            })
          }}
          onMouseLeave={() => setZoom(null)}
        >
          <Image
            src={currentSrc}
            alt="Timepiece detail"
            width={1400}
            height={1750}
            priority
            className="aspect-[4/5] w-full cursor-zoom-in object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={
              zoom
                ? { transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` }
                : undefined
            }
          />
        </div>
        <p className="mt-4 text-xs leading-relaxed text-black font-medium">
          Photographed in-house, unretouched. Further angles and macro detail are available on request.
        </p>
      </div>
    </div>
  )
}

export default ImageGallery

