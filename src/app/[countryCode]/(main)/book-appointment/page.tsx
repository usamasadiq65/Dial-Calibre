import { Metadata } from "next"
import { listProducts } from "@lib/data/products"
import { adaptMedusaToWatch } from "@lib/util/watch-adapter"
import { getProductPrice } from "@lib/util/get-product-price"
import AppointmentBookingTemplate, {
  AppointmentWatchItem,
} from "@modules/appointments/templates/appointment-booking-template"

export const metadata: Metadata = {
  title: "Book an Appointment — Private Watch Review | Dial Calibre",
  description:
    "Schedule a one-on-one video or call appointment with our horological team to examine condition reports, macro loupe details, and ask questions before placing your order.",
}

type Props = {
  params: Promise<{ countryCode: string }>
  searchParams: Promise<{ watch?: string }>
}

export default async function BookAppointmentPage(props: Props) {
  const params = await props.params
  const searchParams = await props.searchParams
  const countryCode = params.countryCode || "pk"
  const initialWatchHandle = searchParams.watch

  const {
    response: { products },
  } = await listProducts({
    countryCode,
    queryParams: { limit: 100 },
  }).catch(() => ({ response: { products: [] } }))

  const adaptedWatches: AppointmentWatchItem[] = (products || [])
    .filter(
      (p) =>
        !["sweatshirt", "t-shirt", "sweatpants", "shorts"].includes(
          p.handle?.toLowerCase() || ""
        )
    )
    .map((product) => {
      const watch = adaptMedusaToWatch(product)
      const { cheapestPrice } = getProductPrice({ product })
      const meta = (product.metadata as Record<string, unknown>) || {}

      const rawCondition = (meta.condition as string) || watch.tag || "Excellent"
      // Clean condition: extract just "Good", "Excellent", "Fair" without the long explanation
      const cleanCondition = rawCondition.split("(")[0].trim() || rawCondition
      const conditionDetail = rawCondition.includes("(")
        ? rawCondition.slice(rawCondition.indexOf("(") + 1).replace(/\)$/, "").trim()
        : ""
      const combinedImperfections = [
        conditionDetail,
        (meta.imperfections as string) || "",
      ]
        .filter(Boolean)
        .join("; ")

      return {
        id: product.id,
        title: watch.name || product.title,
        handle: product.handle,
        thumbnail: watch.images[0] || product.thumbnail || undefined,
        priceText: cheapestPrice?.calculated_price || watch.price,
        maison: watch.maison || (meta.maison as string) || (meta.brand as string) || "Maison",
        reference: (meta.reference as string) || watch.reference || "",
        condition: cleanCondition,
        caseSize: (meta.caseSize as string) || "",
        movement: (meta.movement as string) || "",
        year: (meta.year as string) || "",
        boxAndPapers: (meta.boxAndPapers as string) || "",
        imperfections: combinedImperfections || (meta.imperfections as string) || "",
      }
    })

  return (
    <AppointmentBookingTemplate
      watches={adaptedWatches}
      initialWatchHandle={initialWatchHandle}
      countryCode={countryCode}
    />
  )
}
