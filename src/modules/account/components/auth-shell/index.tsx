import React, { ReactNode } from "react"
import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ShieldCheck } from "lucide-react"

export interface AuthShellProps {
  eyebrow: string
  title: string
  intro: string
  children: ReactNode
  footer: ReactNode
  aside: {
    heading: string
    points: string[]
  }
}

export function AuthShell({
  eyebrow,
  title,
  intro,
  children,
  footer,
  aside,
}: AuthShellProps) {
  return (
    <div className="fixed inset-0 z-[150] bg-background overflow-hidden lg:grid lg:grid-cols-[1.05fr_1fr]">
      {/* Left Editorial Panel (Desktop) */}
      <div className="relative hidden lg:block h-full">
        <Image
          src="/editorial-watchmaker.jpg"
          alt="A watchmaker at the bench adjusting a mechanical movement"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white xl:p-16">
          <LocalizedClientLink href="/" className="inline-block">
            <Image
              src="/images/logo/logo.jpeg"
              alt="Dial Calibre"
              width={140}
              height={40}
              className="h-10 w-auto object-contain brightness-0 invert"
            />
          </LocalizedClientLink>
          <div>
            <p className="eyebrow text-[10px] uppercase tracking-[0.2em] text-white/70 font-medium">{aside.heading}</p>
            <ul className="mt-6 space-y-4 border-t border-white/20 pt-6">
              {aside.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-white/90">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-white/80" strokeWidth={1.4} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/60 font-medium">
            Pre-Owned Watch Specialists — Pakistan
          </p>
        </div>
      </div>

      {/* Right Column: Form Container */}
      <div className="flex h-full flex-col bg-background text-foreground overflow-y-auto no-scrollbar">
        <header className="border-b border-border shrink-0 bg-background">
          <div className="flex h-16 items-center justify-between px-5 md:h-20 md:px-10">
            <LocalizedClientLink href="/" className="flex shrink-0 items-center">
              <Image
                src="/images/logo/logo.jpeg"
                alt="Dial Calibre"
                width={140}
                height={40}
                className="h-10 w-auto object-contain"
              />
            </LocalizedClientLink>
            <LocalizedClientLink href="/" className="link-underline text-xs uppercase tracking-[0.16em] font-semibold text-black hover:text-signal">
              Return to site
            </LocalizedClientLink>
          </div>
        </header>

        <main className="flex-1 px-5 py-10 md:px-10 lg:px-16 flex flex-col justify-start sm:justify-center">
          <div className="mx-auto w-full max-w-md my-auto">
            <p className="eyebrow text-black text-xs uppercase tracking-[0.18em] font-bold">{eyebrow}</p>
            <h1 className="mt-2 font-sans text-[30px] md:text-[38px] font-bold tracking-tight text-black leading-[1.1]">{title}</h1>
            <p className="lede mt-2.5 text-[13.5px] font-medium text-black leading-relaxed">{intro}</p>
            <div className="mt-6">{children}</div>
            <div className="mt-6 border-t border-border pt-5 text-sm text-black font-medium">
              {footer}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
