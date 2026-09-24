"use client"

import CartTotals from "@modules/common/components/cart-totals"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

type SummaryProps = {
  cart: HttpTypes.StoreCart
  customer?: HttpTypes.StoreCustomer | null
}

function getCheckoutStep(cart: HttpTypes.StoreCart) {
  if (!cart?.shipping_address?.address_1 || !cart.email) {
    return "address"
  } else if (cart?.shipping_methods?.length === 0) {
    return "delivery"
  } else {
    return "payment"
  }
}

const Summary = ({ cart, customer }: SummaryProps) => {
  const step = getCheckoutStep(cart)

  return (
    <div className="flex flex-col gap-y-4">
      <h2 className="eyebrow text-foreground">Order Summary</h2>
      <CartTotals totals={cart} />
      {!customer ? (
        <LocalizedClientLink
          href="/account?redirect=/checkout"
          className="w-full h-12 flex items-center justify-center bg-foreground hover:bg-signal text-background border-none rounded-none uppercase tracking-[0.2em] text-xs font-bold transition-colors text-center"
          data-testid="checkout-button"
        >
          Sign In to Checkout
        </LocalizedClientLink>
      ) : (
        <LocalizedClientLink
          href={"/checkout?step=" + step}
          className="w-full h-12 flex items-center justify-center bg-foreground hover:bg-signal text-background border-none rounded-none uppercase tracking-[0.2em] text-xs font-bold transition-colors text-center"
          data-testid="checkout-button"
        >
          Proceed to Checkout
        </LocalizedClientLink>
      )}
    </div>
  )
}

export default Summary

