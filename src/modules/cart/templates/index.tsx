import ItemsTemplate from "./items"
import Summary from "./summary"
import EmptyCartMessage from "../components/empty-cart-message"
import SignInPrompt from "../components/sign-in-prompt"
import Divider from "@modules/common/components/divider"
import { HttpTypes } from "@medusajs/types"

const CartTemplate = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  return (
    <div className="bg-background text-foreground min-h-screen py-12 md:py-16">
      <div className="container-dc" data-testid="cart-container">
        <div className="border-b border-border pb-8 mb-10">
          <p className="eyebrow text-signal">Holding Cart</p>
          <h1 className="mt-2 text-3xl md:text-4xl font-display">Your Selected Timepieces</h1>
        </div>

        {cart?.items?.length ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-8 flex flex-col gap-y-6">
              {!customer && (
                <>
                  <SignInPrompt />
                  <Divider />
                </>
              )}
              <ItemsTemplate cart={cart} />
            </div>
            <div className="lg:col-span-4 relative">
              <div className="flex flex-col gap-y-8 lg:sticky lg:top-28">
                {cart && cart.region && (
                  <div className="border border-border bg-paper p-6">
                    <Summary cart={cart} customer={customer} />
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <EmptyCartMessage />
          </div>
        )}
      </div>
    </div>
  )
}

export default CartTemplate

