import { HttpTypes } from "@medusajs/types"
import { Text } from "@modules/common/components/ui"
import CancelOrderButton from "../cancel-order-button"

type OrderDetailsProps = {
  order: HttpTypes.StoreOrder
  showStatus?: boolean
}

const OrderDetails = ({ order, showStatus }: OrderDetailsProps) => {
  const formatStatus = (str?: string | null) => {
    if (!str) return "Unknown"
    const formatted = str.split("_").join(" ")
    return formatted.slice(0, 1).toUpperCase() + formatted.slice(1)
  }

  const orderRecord = order as unknown as {
    canceled_at?: string
    fulfillments?: Array<{ canceled_at?: string }>
  }
  const isCanceled = order.status === "canceled" || Boolean(orderRecord.canceled_at)
  const activeFulfillments = (orderRecord.fulfillments || []).filter((f) => !f.canceled_at)
  const isDispatched =
    activeFulfillments.length > 0 ||
    order.fulfillment_status === "shipped" ||
    order.fulfillment_status === "delivered"

  return (
    <div>
      {isCanceled && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-900">
          <div className="flex items-center gap-2 font-semibold text-xs uppercase tracking-wider">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 inline-block animate-pulse" />
            Order Status: Canceled
          </div>
          <p className="text-xs text-red-700 mt-1 leading-relaxed">
            This acquisition was canceled. The timepiece reservation has been released back to our boutique collection.
          </p>
        </div>
      )}

      <Text>
        We have sent the order confirmation details to{" "}
        <span
          className="text-ui-fg-medium-plus font-semibold"
          data-testid="order-email"
        >
          {order.email}
        </span>
        .
      </Text>
      <Text className="mt-2">
        Order date:{" "}
        <span data-testid="order-date">
          {new Intl.DateTimeFormat("en-PK", {
            dateStyle: "medium",
            timeZone: "Asia/Karachi",
          }).format(new Date(order.created_at))}
        </span>
      </Text>
      <div className="flex flex-wrap items-center justify-between gap-4 mt-2">
        <Text className="text-ui-fg-interactive">
          Order number: <span data-testid="order-id">#{order.display_id}</span>
        </Text>

        {!isCanceled && !isDispatched && (
          <CancelOrderButton orderId={order.id} displayId={order.display_id} />
        )}
      </div>

      {!isCanceled && isDispatched && (
        <p className="mt-2 text-xs text-neutral-500 italic">
          Order is in transit with courier. To arrange a refusal or return, please contact concierge.
        </p>
      )}

      <div className="flex items-center text-compact-small gap-x-4 mt-4">
        {showStatus && (
          <>
            <Text>
              Order status:{" "}
              <span className="text-ui-fg-subtle" data-testid="order-status">
                {isCanceled ? "Canceled" : formatStatus(order.fulfillment_status)}
              </span>
            </Text>
            <Text>
              Payment status:{" "}
              <span
                className="text-ui-fg-subtle"
                data-testid="order-payment-status"
              >
                {isCanceled ? "Canceled" : formatStatus(order.payment_status)}
              </span>
            </Text>
          </>
        )}
      </div>
    </div>
  )
}

export default OrderDetails
