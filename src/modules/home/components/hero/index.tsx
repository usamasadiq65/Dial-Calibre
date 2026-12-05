"use client"

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const SLIDES = [
  {
    src: "/images/heroSection-images/rolex.png",
    alt: "Rolex Luxury Watch Campaign",
    handle: "rolex-cosmograph-daytona-diamond-dial-two-tone",
  },
  {
    src: "/images/heroSection-images/rolex2.png",
    alt: "Rolex Heritage Campaign",
    handle: "rolex-gold-tone-black-dial-fluted-bezel-part3",
  },
  {
    src: "/images/heroSection-images/Seiko5.png",
    alt: "Seiko 5 Sports Campaign",
    handle: "seiko-5-blue-dial-24-hour-track-part3",
  },
  {
    src: "/images/heroSection-images/tagheuer-carrera.png",
    alt: "TAG Heuer Carrera Campaign",
    handle: "tag-heuer-carrera-style-black-three-register-dial-part3",
  },
];

const AUTOPLAY_MS = 5200;

const Hero = ({ countryCode }: { countryCode: string }) => {
  const [emblaRef, embla] = useEmblaCarousel({
    loop: true,
    align: "start",
    duration: 38,
    dragFree: false,
  });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isTabActive, setIsTabActive] = useState(true);

  const onSelect = useCallback(() => {
    if (embla) setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect);
    embla.on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect);
      embla.off("reInit", onSelect);
    };
  }, [embla, onSelect]);

  // Pause carousel when browser tab is inactive & reInit on tab return
  useEffect(() => {
    if (!embla) return;

    const handleVisibilityChange = () => {
      const isVisible = !document.hidden;
      setIsTabActive(isVisible);
      if (isVisible) {
        embla.reInit();
      }
    };

    const handleFocus = () => {
      setIsTabActive(true);
      embla.reInit();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", handleFocus);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", handleFocus);
    };
  }, [embla]);

  // Autoplay interval — paused when user hovers OR when tab is in background
  useEffect(() => {
    if (!embla || paused || !isTabActive) return;
    const id = window.setInterval(() => {
      if (!document.hidden && embla) {
        embla.scrollNext();
      }
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [embla, paused, isTabActive]);

  return (
    <section
      aria-label="Featured campaigns"
      className="relative bg-ink overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {SLIDES.map((slide, i) => (
            <Link
              key={slide.handle}
              href={`/${countryCode}/products/${slide.handle}`}
              className="relative block min-w-0 flex-[0_0_100%]"
            >
              <div className="relative w-full aspect-[16/9] sm:aspect-[1920/1008] max-h-[760px] bg-ink">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={i === 0}
                  draggable={false}
                  className="select-none object-cover sm:object-center"
                  sizes="100vw"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>

      <button
        aria-label="Previous slide"
        onClick={() => embla?.scrollPrev()}
        className="absolute left-3 top-1/2 hidden -translate-y-1/2 border border-background/40 bg-ink/25 p-3 text-background backdrop-blur-sm transition hover:bg-ink/60 md:block lg:left-6"
      >
        <ArrowLeft className="size-4" strokeWidth={1.5} />
      </button>
      <button
        aria-label="Next slide"
        onClick={() => embla?.scrollNext()}
        className="absolute right-3 top-1/2 hidden -translate-y-1/2 border border-background/40 bg-ink/25 p-3 text-background backdrop-blur-sm transition hover:bg-ink/60 md:block lg:right-6"
      >
        <ArrowRight className="size-4" strokeWidth={1.5} />
      </button>

      <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-2.5 md:bottom-7">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => embla?.scrollTo(i)}
            className="h-[3px] overflow-hidden bg-background/35 transition-all duration-500"
            style={{ width: selected === i ? 56 : 22 }}
          >
            <span
              className={`block h-full bg-background transition-transform duration-500 ${
                selected === i ? "scale-x-100" : "scale-x-0"
              } origin-left`}
            />
          </button>
        ))}
      </div>
    </section>
  );
};

export default Hero;
