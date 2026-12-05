import { Metadata } from "next"
import ProfilePhone from "@modules/account/components/profile-phone"
import ProfileBillingAddress from "@modules/account/components/profile-billing-address"
import ProfileEmail from "@modules/account/components/profile-email"
import ProfileName from "@modules/account/components/profile-name"
import { notFound } from "next/navigation"
import { listRegions } from "@lib/data/regions"
import { retrieveCustomer } from "@lib/data/customer"
import { SectionHeading } from "@modules/account/components/account-ui"

export const metadata: Metadata = {
  title: "Personal Details — Dial Calibre",
  description: "View and edit your personal profile details.",
}

export default async function Profile() {
  const customer = await retrieveCustomer()
  const regions = await listRegions()

  if (!customer || !regions) {
    notFound()
  }

  return (
    <div className="space-y-12" data-testid="profile-page-wrapper">
      <SectionHeading
        eyebrow="Profile"
        title="Personal details"
        description="These details appear on your order correspondence and delivery paperwork."
      />

      <div className="flex flex-col gap-y-6 w-full max-w-3xl">
        <ProfileName customer={customer} />
        <ProfileEmail customer={customer} />
        <ProfilePhone customer={customer} />
        <ProfileBillingAddress customer={customer} regions={regions} />
      </div>
    </div>
  )
}
