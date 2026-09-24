import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"
import { Lock } from "lucide-react"

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border bg-background">
        <div className="container-dc flex h-16 items-center justify-between md:h-20">
          <LocalizedClientLink href="/" aria-label="Dial Calibre home" className="flex shrink-0 items-center -my-4">
            <Image
              src="/images/logo/logo.jpeg"
              alt="Dial Calibre"
              width={160}
              height={128}
              priority
              className="h-24 w-auto object-contain md:h-32 mix-blend-multiply"
            />
          </LocalizedClientLink>
          <div className="flex items-center gap-5 md:gap-8">
            <span className="hidden items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground sm:flex">
              <Lock className="size-3.5" strokeWidth={1.5} />
              Secure checkout
            </span>
            <LocalizedClientLink href="/cart" className="link-underline text-sm" data-testid="back-to-cart-link">
              Return to cart
            </LocalizedClientLink>
          </div>
        </div>
      </header>
      <main className="flex-1 relative" data-testid="checkout-container">{children}</main>
      <footer className="border-t border-border bg-background">
        <div className="container-dc flex flex-col items-center justify-between gap-2 py-6 text-center text-[11px] tracking-[0.14em] uppercase text-muted-foreground sm:flex-row sm:text-left">
          <p>Dial Calibre — Fine Watch Specialists</p>
          <p>Fully insured delivery · Signature required</p>
        </div>
      </footer>
    </div>
  )
}
