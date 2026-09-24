import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ArrowRight } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center bg-background text-foreground">
      <p className="eyebrow text-signal">404 Error</p>
      <h1 className="mt-3 font-display text-4xl md:text-5xl">Timepiece Not Found</h1>
      <p className="mt-4 max-w-md text-sm text-muted-foreground leading-relaxed">
        The page or reference you are looking for has been moved, acquired, or is no longer available.
      </p>
      <LocalizedClientLink
        className="mt-8 inline-flex items-center gap-2 bg-ink hover:bg-signal text-background px-6 py-3 text-xs uppercase tracking-widest font-medium transition-colors"
        href="/"
      >
        Return to Front Page
        <ArrowRight className="size-4" />
      </LocalizedClientLink>
    </div>
  )
}

