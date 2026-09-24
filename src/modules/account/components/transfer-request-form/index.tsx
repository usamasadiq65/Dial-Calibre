"use client"

import { useActionState, useEffect, useState } from "react"
import { createTransferRequest } from "@lib/data/orders"
import { CheckCircle2, X } from "lucide-react"

export default function TransferRequestForm() {
  const [showSuccess, setShowSuccess] = useState(false)

  const [state, formAction, isPending] = useActionState(createTransferRequest, {
    success: false,
    error: null,
    order: null,
  })

  useEffect(() => {
    if (state.success && state.order) {
      setShowSuccess(true)
    }
  }, [state.success, state.order])

  return (
    <div className="mt-12 border-t border-border pt-10">
      <div className="flex flex-col gap-y-4 sm:flex-row sm:items-center sm:justify-between sm:gap-x-8">
        <div>
          <h3 className="text-base font-sans font-medium">Order transfers</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Can&apos;t find the order you are looking for? Connect an order to your account.
          </p>
        </div>
        <form action={formAction} className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            type="text"
            name="order_id"
            placeholder="Order ID"
            required
            className="w-full border border-border bg-background px-4 py-2.5 text-xs outline-none transition placeholder:text-muted-foreground/60 focus:border-foreground sm:w-56"
          />
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center justify-center whitespace-nowrap bg-foreground text-background px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] font-medium transition hover:bg-signal disabled:opacity-50"
          >
            {isPending ? "Requesting…" : "Request transfer"}
          </button>
        </form>
      </div>

      {!state.success && state.error && (
        <p className="mt-2 text-xs text-red-500 text-right">{state.error}</p>
      )}

      {showSuccess && (
        <div className="mt-4 flex items-center justify-between border border-emerald-500/40 bg-emerald-500/5 p-4 text-xs text-emerald-700">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="size-4 text-emerald-600" />
            <div>
              <p className="font-medium">Transfer for order #{state.order?.display_id} requested</p>
              <p className="text-muted-foreground mt-0.5">Transfer request email sent to {state.order?.email}</p>
            </div>
          </div>
          <button type="button" onClick={() => setShowSuccess(false)} className="text-muted-foreground hover:text-foreground">
            <X className="size-4" />
          </button>
        </div>
      )}
    </div>
  )
}
