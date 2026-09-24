"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { cancelCustomerOrder } from "@lib/data/orders"
import Spinner from "@modules/common/icons/spinner"

type CancelOrderButtonProps = {
  orderId: string
  displayId?: number | string
}

export default function CancelOrderButton({ orderId, displayId }: CancelOrderButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleCancel = async () => {
    setIsPending(true)
    setError(null)

    try {
      const res = await cancelCustomerOrder(orderId)
      if (!res.success) {
        setError(res.error || "Unable to cancel order. Please contact concierge support.")
        setIsPending(false)
        return
      }

      setIsOpen(false)
      setIsPending(false)
      router.refresh()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred.")
      setIsPending(false)
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        type="button"
        className="inline-flex items-center justify-center px-4 py-2 border border-red-200 text-xs font-medium uppercase tracking-wider text-red-700 bg-white hover:bg-red-50 transition-colors focus:outline-none focus:ring-1 focus:ring-red-400"
      >
        Cancel Order
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white max-w-md w-full p-6 shadow-2xl border border-neutral-200 relative animate-in fade-in zoom-in-95 duration-150">
            <div className="text-center mb-5">
              <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-red-50 flex items-center justify-center text-red-600">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <h3 className="text-base font-semibold uppercase tracking-wider text-neutral-900">
                Cancel Order #{displayId}
              </h3>
              <p className="text-xs text-neutral-500 mt-2 leading-relaxed">
                Are you sure you wish to cancel this order? The reservation on your selected timepiece will be immediately released back to our collection.
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-xs text-red-700">
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  if (!isPending) setIsOpen(false)
                }}
                disabled={isPending}
                className="flex-1 py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-neutral-700 bg-neutral-100 hover:bg-neutral-200 transition-colors disabled:opacity-50"
              >
                Keep Order
              </button>
              <button
                type="button"
                onClick={handleCancel}
                disabled={isPending}
                className="flex-1 py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isPending ? (
                  <>
                    <Spinner className="animate-spin text-white w-4 h-4" />
                    <span>Canceling...</span>
                  </>
                ) : (
                  <span>Yes, Cancel</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
