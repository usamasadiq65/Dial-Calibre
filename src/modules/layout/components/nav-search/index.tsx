"use client"

import { useState, useEffect, useRef, FormEvent } from "react"
import Image from "next/image"
import { useRouter, useParams } from "next/navigation"
import { Search, Loader2, ArrowRight } from "lucide-react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type SearchResultItem = {
  id: string
  handle: string
  title: string
  maison?: string
  image?: string
  reference?: string
  price?: string
}

export default function NavSearch() {
  const [query, setQuery] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState<SearchResultItem[]>([])
  const [suggestions, setSuggestions] = useState<string[]>([])

  const router = useRouter()
  const params = useParams()
  const countryCode = (params?.countryCode as string) || "pk"
  const searchContainerRef = useRef<HTMLDivElement>(null)

  const clientCacheRef = useRef<Map<string, { products: SearchResultItem[]; suggestions: string[] }>>(new Map())
  const abortControllerRef = useRef<AbortController | null>(null)

  // Debounced search API request with cancellation and client-side caching
  useEffect(() => {
    const trimmed = query.trim()

    // Minimum query length: 2 characters
    if (trimmed.length < 2) {
      setResults([])
      setSuggestions([])
      setIsLoading(false)
      return
    }

    // Check client-side memory cache first
    const cacheKey = `${countryCode}:${trimmed.toLowerCase()}`
    const cached = clientCacheRef.current.get(cacheKey)
    if (cached) {
      setResults(cached.products)
      setSuggestions(cached.suggestions)
      setIsLoading(false)
      return
    }

    setIsLoading(true)

    const timer = setTimeout(() => {
      // Abort any prior in-flight request so older responses cannot overwrite newer ones
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
      const controller = new AbortController()
      abortControllerRef.current = controller

      fetch(`/api/search?q=${encodeURIComponent(trimmed)}&countryCode=${countryCode}`, {
        signal: controller.signal,
      })
        .then((res) => res.json())
        .then((data) => {
          const products = data.products || []
          const suggestions = data.suggestions || []
          clientCacheRef.current.set(cacheKey, { products, suggestions })
          setResults(products)
          setSuggestions(suggestions)
          setIsLoading(false)
        })
        .catch((err) => {
          if (err.name !== "AbortError") {
            console.error("Search fetch error:", err)
            setIsLoading(false)
          }
        })
    }, 350)

    return () => {
      clearTimeout(timer)
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [query, countryCode])

  // Handle outside click & escape key
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setIsOpen(false)
    if (!query.trim()) {
      router.push(`/${countryCode}/store`)
      return
    }
    router.push(`/${countryCode}/store?q=${encodeURIComponent(query.trim())}`)
  }

  const handleSelectProduct = () => {
    setIsOpen(false)
    setQuery("")
  }

  return (
    <div ref={searchContainerRef} className="relative">
      {/* Search Input Box */}
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <div className="relative flex items-center bg-[#f2f2f2] hover:bg-[#e8e8e8] transition-colors border border-transparent focus-within:border-neutral-400 focus-within:bg-white px-3 py-1.5 sm:px-3.5 sm:py-2 w-36 xs:w-44 sm:w-52 lg:w-64 h-9 sm:h-10">
          <input
            type="text"
            value={query}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value)
              if (!isOpen) setIsOpen(true)
            }}
            placeholder="Search"
            className="w-full bg-transparent text-xs sm:text-sm text-foreground placeholder:text-neutral-500 focus:outline-none pr-6 font-sans"
          />
          <button
            type="submit"
            aria-label="Submit Search"
            className="absolute right-3 text-foreground hover:opacity-80"
          >
            {isLoading ? (
              <Loader2 className="size-4 animate-spin text-neutral-600" />
            ) : (
              <Search className="size-4 stroke-[1.8] text-foreground" />
            )}
          </button>
        </div>
      </form>

      {/* Watches of Switzerland Live Search Dropdown Overlay */}
      {isOpen && query.trim().length > 0 && (
        <div className="absolute right-0 top-full mt-2 w-[340px] sm:w-[440px] md:w-[500px] bg-background border border-neutral-200 shadow-2xl z-[300] p-4 md:p-6 text-foreground animate-in fade-in slide-in-from-top-2 duration-200">
          {isLoading ? (
            <div className="py-10 flex flex-col items-center justify-center gap-2 text-muted-foreground text-xs">
              <Loader2 className="size-5 animate-spin" />
              <span>Searching authenticated timepieces...</span>
            </div>
          ) : (results.length > 0 || suggestions.length > 0) ? (
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Suggestions Column */}
                <div className="sm:col-span-1 border-b sm:border-b-0 sm:border-r border-neutral-200 pb-4 sm:pb-0 sm:pr-4">
                  <p className="eyebrow text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">
                    Suggestions
                  </p>
                  <ul className="mt-3 space-y-2 text-xs">
                    {suggestions.length > 0 ? (
                      suggestions.map((sug, i) => (
                        <li key={i}>
                          <button
                            type="button"
                            onClick={() => {
                              setQuery(sug)
                              router.push(`/${countryCode}/store?q=${encodeURIComponent(sug)}`)
                              setIsOpen(false)
                            }}
                            className="text-foreground hover:underline font-medium text-left"
                          >
                            {sug}
                          </button>
                        </li>
                      ))
                    ) : (
                      <li>
                        <span className="text-neutral-500">{query}</span>
                      </li>
                    )}
                  </ul>
                </div>

                {/* Products List Column */}
                <div className="sm:col-span-2 space-y-3">
                  <p className="eyebrow text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">
                    Products
                  </p>

                  <div className="space-y-3">
                    {results.map((product) => (
                      <LocalizedClientLink
                        key={product.id}
                        href={`/products/${product.handle}`}
                        onClick={handleSelectProduct}
                        className="flex items-center gap-3 group p-1.5 hover:bg-neutral-50 transition-colors"
                      >
                        <div className="relative size-12 shrink-0 overflow-hidden border border-neutral-200 bg-paper">
                          {product.image ? (
                            <Image
                              src={product.image}
                              alt={product.title}
                              fill
                              sizes="48px"
                              className="object-cover object-center group-hover:scale-105 transition-transform"
                            />
                          ) : (
                            <div className="size-full flex items-center justify-center bg-neutral-100 text-[9px] text-neutral-400">
                              No image
                            </div>
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          {product.maison ? (
                            <p className="eyebrow text-[9px] text-neutral-500 uppercase tracking-wider line-clamp-1">
                              {product.maison}
                            </p>
                          ) : null}
                          <p className="text-xs font-medium text-foreground group-hover:underline line-clamp-1">
                            {product.title}
                          </p>
                          {product.price ? (
                            <p className="text-xs font-semibold text-neutral-900 mt-0.5">
                              {product.price}
                            </p>
                          ) : null}
                        </div>
                      </LocalizedClientLink>
                    ))}
                  </div>
                </div>
              </div>

              {/* View All Results Button (Watches of Switzerland Gold/Black Button) */}
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full bg-[#c6a374] hover:bg-[#b59263] text-white py-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2 mt-1"
              >
                <span>View All Results</span>
                <ArrowRight className="size-3.5" />
              </button>
            </div>
          ) : (
            <div className="py-8 text-center">
              <p className="text-xs text-neutral-600">
                No timepieces found matching <span className="font-semibold text-foreground">&quot;{query}&quot;</span>
              </p>
              <button
                type="button"
                onClick={handleSubmit}
                className="mt-4 text-xs font-semibold text-foreground underline hover:text-neutral-700"
              >
                Search full catalogue for &quot;{query}&quot;
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
