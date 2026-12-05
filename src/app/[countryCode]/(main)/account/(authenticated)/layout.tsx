import { retrieveCustomer } from "@lib/data/customer"
import AccountLayout from "@modules/account/templates/account-layout"
import { redirect } from "next/navigation"

export default async function AuthenticatedAccountLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ countryCode: string }>
}) {
  const [{ countryCode }, customer] = await Promise.all([
    params,
    retrieveCustomer().catch(() => null),
  ])

  if (!customer) {
    redirect(`/${countryCode}/account`)
  }

  return <AccountLayout customer={customer}>{children}</AccountLayout>
}
