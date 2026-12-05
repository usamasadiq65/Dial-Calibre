"use client"

import {
  createContext,
  useCallback,
  useContext,
  useTransition,
  type ReactNode,
} from "react"
import { useRouter } from "next/navigation"
import { LoaderCircle } from "lucide-react"

type StoreNavigationContextValue = {
  navigate: (href: string) => void
  isPending: boolean
}

const StoreNavigationContext =
  createContext<StoreNavigationContextValue | null>(null)

export function StoreNavigationProvider({
  children,
}: {
  children: ReactNode
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const navigate = useCallback(
    (href: string) => {
      startTransition(() => {
        router.push(href)
      })
    },
    [router]
  )

  return (
    <StoreNavigationContext.Provider value={{ navigate, isPending }}>
      {children}
    </StoreNavigationContext.Provider>
  )
}

export function useStoreNavigation() {
  const context = useContext(StoreNavigationContext)

  if (!context) {
    throw new Error(
      "useStoreNavigation must be used within StoreNavigationProvider"
    )
  }

  return context
}

export function StoreResults({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  const { isPending } = useStoreNavigation()

  return (
    <div
      className={`relative ${className}`}
      role="region"
      aria-label="Watch results"
      aria-busy={isPending}
    >
      <div
        className={`transition-opacity duration-150 ${
          isPending ? "pointer-events-none opacity-45" : ""
        }`}
      >
        {children}
      </div>
      {isPending && (
        <div
          className="pointer-events-none absolute inset-0 z-10 flex items-start justify-center bg-background/40 pt-8"
          role="status"
          aria-live="polite"
        >
          <span className="sticky top-5 flex h-fit items-center gap-2 border border-border bg-background px-4 py-2 text-xs text-foreground shadow-sm">
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            Updating watches…
          </span>
        </div>
      )}
    </div>
  )
}
