import React, { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export function AccountField({
  label,
  error,
  className,
  hint,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string | undefined
  hint?: string | undefined
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="eyebrow text-[10px] text-muted-foreground uppercase tracking-[0.14em] font-medium">{label}</span>
      <input
        {...props}
        className={`mt-2 w-full border bg-background px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground/60 focus:border-foreground ${
          error ? "border-red-500" : "border-border"
        }`}
      />
      {error ? (
        <span className="mt-1.5 block text-xs text-red-500">{error}</span>
      ) : hint ? (
        <span className="mt-1.5 block text-xs text-muted-foreground">{hint}</span>
      ) : null}
    </label>
  )
}

export function AccountSelect({
  label,
  className,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="eyebrow text-[10px] text-muted-foreground uppercase tracking-[0.14em] font-medium">{label}</span>
      <select
        {...props}
        className="mt-2 w-full border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground"
      />
    </label>
  )
}

export function PrimaryButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] font-medium transition hover:bg-signal disabled:cursor-not-allowed disabled:opacity-50 ${className ?? ""}`}
    >
      {children}
    </button>
  )
}

export function GhostButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 border-2 border-black bg-white px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-black transition hover:bg-black hover:text-white ${className ?? ""}`}
    >
      {children}
    </button>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5 border-b border-border pb-6">
      <div>
        {eyebrow ? <p className="eyebrow text-black text-xs uppercase tracking-[0.18em] font-bold">{eyebrow}</p> : null}
        <h1 className="mt-3 font-sans text-[30px] md:text-[40px] font-bold text-black leading-tight">{title}</h1>
        {description ? (
          <p className="mt-3 max-w-xl text-[14px] text-black font-medium leading-relaxed">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  )
}

export function EmptyState({
  title,
  body,
  cta,
}: {
  title: string
  body: string
  cta?: { label: string; to: string }
}) {
  return (
    <div className="border border-border bg-paper/60 px-8 py-16 text-center">
      <h2 className="font-display text-2xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground leading-relaxed">{body}</p>
      {cta ? (
        <LocalizedClientLink
          href={cta.to}
          className="mt-8 inline-flex bg-foreground px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-background transition hover:bg-signal"
        >
          {cta.label}
        </LocalizedClientLink>
      ) : null}
    </div>
  )
}

export function FormMessage({ tone, children }: { tone: "error" | "success"; children: ReactNode }) {
  return (
    <p
      role="status"
      className={`border px-4 py-3 text-sm font-sans ${
        tone === "error"
          ? "border-red-500/40 bg-red-500/5 text-red-600"
          : "border-emerald-500/40 bg-emerald-500/5 text-emerald-600"
      }`}
    >
      {children}
    </p>
  )
}
