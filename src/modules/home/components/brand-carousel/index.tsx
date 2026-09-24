"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

const BRANDS: { name: string; src: string }[] = [
  { name: "Rolex", src: "/images/carousal logos/rolex.webp" },
  { name: "Patek Philippe", src: "/images/carousal logos/patek-hp-brand-logo-276x151-apr2025.webp" },
  { name: "Cartier", src: "/images/carousal logos/cartier.webp" },
  { name: "Omega", src: "/images/carousal logos/omega.webp" },
  { name: "Breitling", src: "/images/carousal logos/breitling-logo-jan20.webp" },
  { name: "IWC Schaffhausen", src: "/images/carousal logos/iwc.webp" },
  { name: "TAG Heuer", src: "/images/carousal logos/tag-heuer-logo-wosuk-march2025-1.webp" },
  { name: "Grand Seiko", src: "/images/carousal logos/grand-seiko-carousel-logo-june-2025.webp" },
]

function BrandMark({ name, src }: { name: string; src: string }) {
  return (
    <div className="flex h-16 w-40 shrink-0 select-none items-center justify-center sm:h-[88px] sm:w-56 lg:w-64 px-2">
      <Image
        src={src}
        alt={`${name} logo`}
        width={160}
        height={72}
        draggable={false}
        className="max-h-14 w-auto max-w-full object-contain sm:max-h-[72px]"
      />
    </div>
  )
}

export default function BrandCarousel() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const indicatorRef = useRef<HTMLDivElement>(null)
  const offset = useRef(0)
  const paused = useRef(false)
  const dragging = useRef(false)
  const startX = useRef(0)
  const startOffset = useRef(0)
  const viewportWidth = useRef(0)
  const lastWidthPercent = useRef(0)

  useEffect(() => {
    const track = trackRef.current
    const viewport = viewportRef.current
    const indicator = indicatorRef.current
    if (!track || !viewport) return

    const measureViewport = () => {
      viewportWidth.current = viewport.getBoundingClientRect().width
    }
    measureViewport()

    let raf = 0
    let last = performance.now()
    const speed = 0 // Auto-movement stopped

    const maxScroll = () => Math.max(0, track.scrollWidth - viewportWidth.current)

    const tick = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      if (!paused.current && !dragging.current) offset.current -= speed * dt

      const limit = maxScroll()
      if (limit > 0) {
        if (offset.current < -limit) offset.current = -limit
        if (offset.current > 0) offset.current = 0
      } else {
        offset.current = 0
      }

      if (indicator) {
        // Thumb is 30% of total bar length to clearly reflect start, middle, and end position
        const widthPercent = 30
        if (lastWidthPercent.current !== widthPercent) {
          indicator.style.width = `${widthPercent}%`
          lastWidthPercent.current = widthPercent
        }

        const progress = limit > 0 ? Math.max(0, Math.min(1, -offset.current / limit)) : 0
        const available = 100 - widthPercent
        const left = progress * available
        indicator.style.left = `${left}%`
      }

      track.style.transform = `translate3d(${offset.current}px,0,0)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    let ro: ResizeObserver | null = null
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(measureViewport)
      ro.observe(viewport)
      ro.observe(track)
    } else {
      window.addEventListener("resize", measureViewport)
    }

    return () => {
      cancelAnimationFrame(raf)
      ro?.disconnect()
      window.removeEventListener("resize", measureViewport)
    }
  }, [])

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true
    startX.current = e.clientX
    startOffset.current = offset.current
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return
    offset.current = startOffset.current + (e.clientX - startX.current)
  }
  const endDrag = () => {
    dragging.current = false
  }

  const items = BRANDS

  return (
    <section aria-label="Brands we carry" className="w-full bg-background pt-2 sm:pt-3 lg:pt-4 pb-4 sm:pb-6 lg:pb-8">
      <div className="w-full max-w-[1650px] px-4 sm:px-8 lg:px-12 mx-auto">
        <div
          ref={viewportRef}
          className="overflow-hidden"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onMouseEnter={() => (paused.current = true)}
          onMouseLeave={() => (paused.current = false)}
          style={{ cursor: "grab", touchAction: "pan-y" }}
        >
          <div
            ref={trackRef}
            className="flex w-max items-center gap-3 sm:gap-4 lg:gap-5 will-change-transform"
          >
            {items.map((b, i) => (
              <BrandMark key={`${b.name}-${i}`} name={b.name} src={b.src} />
            ))}
          </div>

          <div className="mt-3 sm:mt-4 w-full">
            <div className="relative h-[3px] sm:h-[4px] w-full overflow-hidden bg-neutral-200">
              <div
                ref={indicatorRef}
                className="absolute top-0 h-full bg-neutral-950 transition-all duration-75"
                style={{ width: "30%", left: "0%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
