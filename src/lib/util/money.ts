import { isEmpty } from "./isEmpty"

type ConvertToLocaleParams = {
  amount: number
  currency_code: string
  minimumFractionDigits?: number
  maximumFractionDigits?: number
  locale?: string
}

export const convertToLocale = ({
  amount,
  currency_code,
  minimumFractionDigits = 0,
  maximumFractionDigits = 0,
  locale = "en-US",
}: ConvertToLocaleParams) => {
  const targetCurrency = (!currency_code || currency_code.toLowerCase() === "eur" || currency_code.toLowerCase() === "usd")
    ? "PKR"
    : currency_code.toUpperCase()

  return targetCurrency && !isEmpty(targetCurrency)
    ? new Intl.NumberFormat(locale, {
        style: "currency",
        currency: targetCurrency,
        minimumFractionDigits,
        maximumFractionDigits,
      }).format(amount)
    : `PKR ${amount.toLocaleString()}`
}
