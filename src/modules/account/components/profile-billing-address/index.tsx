"use client"

import React, { useActionState, useEffect, useMemo, useRef, useCallback } from "react"
import Input from "@modules/common/components/input"
import NativeSelect from "@modules/common/components/native-select"
import CountrySelect from "@modules/checkout/components/country-select"
import { addCustomerAddress, updateCustomerAddress } from "@lib/data/customer"
import { HttpTypes } from "@medusajs/types"
import AccountInfo from "../account-info"

type MyInformationProps = {
  customer: HttpTypes.StoreCustomer
  regions: HttpTypes.StoreRegion[]
}

const PAKISTAN_PROVINCES = [
  "Punjab",
  "Sindh",
  "Khyber Pakhtunkhwa (KP)",
  "Balochistan",
]

const ProfileBillingAddress: React.FC<MyInformationProps> = ({
  customer,
  regions,
}) => {
  const [successState, setSuccessState] = React.useState(false)

  const billingAddress = customer.addresses?.find(
    (addr) => addr.is_default_billing
  )

  const initialState: Record<string, unknown> = useMemo(() => ({
    isDefaultBilling: true,
    isDefaultShipping: false,
    addressId: billingAddress?.id,
    error: null,
    success: false,
  }), [billingAddress?.id])

  const [state, formAction] = useActionState(
    billingAddress ? updateCustomerAddress : addCustomerAddress,
    initialState
  )

  const lastStateRef = useRef(state)

  const clearState = useCallback(() => {
    setSuccessState(false)
  }, [])

  useEffect(() => {
    if (state !== lastStateRef.current) {
      lastStateRef.current = state
      if (state.success) {
        setSuccessState(true)
      }
    }
  }, [state])

  const currentInfo = useMemo(() => {
    if (!billingAddress) {
      return "No billing address"
    }

    return (
      <div className="flex flex-col font-medium" data-testid="current-info">
        <span>
          {billingAddress.first_name} {billingAddress.last_name}
        </span>
        {billingAddress.company ? <span>{billingAddress.company}</span> : null}
        <span>
          {billingAddress.address_1}
          {billingAddress.address_2 ? `, ${billingAddress.address_2}` : ""}
        </span>
        <span>
          {billingAddress.postal_code}, {billingAddress.city}
        </span>
        <span>
          {billingAddress.province ? `${billingAddress.province}, ` : ""}Pakistan
        </span>
      </div>
    )
  }, [billingAddress])

  return (
    <form action={formAction} onReset={() => clearState()} className="w-full">
      <input type="hidden" name="addressId" value={billingAddress?.id || ""} />
      <AccountInfo
        label="Billing address"
        currentInfo={currentInfo}
        isSuccess={successState}
        isError={!!state.error}
        errorMessage={typeof state.error === "string" ? state.error : undefined}
        clearState={clearState}
        data-testid="account-billing-address-editor"
      >
        <div className="grid grid-cols-1 gap-y-2">
          <div className="grid grid-cols-2 gap-x-2">
            <Input
              label="First name"
              name="first_name"
              defaultValue={billingAddress?.first_name || customer?.first_name || ""}
              required
              data-testid="billing-first-name-input"
            />
            <Input
              label="Last name"
              name="last_name"
              defaultValue={billingAddress?.last_name || customer?.last_name || ""}
              required
              data-testid="billing-last-name-input"
            />
          </div>
          <Input
            label="Company"
            name="company"
            defaultValue={billingAddress?.company || ""}
            data-testid="billing-company-input"
          />
          <Input
            label="Phone"
            name="phone"
            type="phone"
            autoComplete="phone"
            defaultValue={billingAddress?.phone ?? customer?.phone ?? ""}
            data-testid="billing-phone-input"
          />
          <Input
            label="Address"
            name="address_1"
            defaultValue={billingAddress?.address_1 || ""}
            required
            data-testid="billing-address-1-input"
          />
          <Input
            label="Apartment, suite, etc."
            name="address_2"
            defaultValue={billingAddress?.address_2 || ""}
            data-testid="billing-address-2-input"
          />
          <div className="grid grid-cols-[144px_1fr] gap-x-2">
            <Input
              label="Postal code"
              name="postal_code"
              defaultValue={billingAddress?.postal_code || ""}
              required
              data-testid="billing-postcal-code-input"
            />
            <Input
              label="City"
              name="city"
              defaultValue={billingAddress?.city || ""}
              required
              data-testid="billing-city-input"
            />
          </div>
          <NativeSelect
            name="province"
            placeholder="Select Province"
            defaultValue={billingAddress?.province || "Punjab"}
            required
            data-testid="billing-province-select"
          >
            {PAKISTAN_PROVINCES.map((prov) => (
              <option key={prov} value={prov}>
                {prov}
              </option>
            ))}
          </NativeSelect>
          <CountrySelect
            region={regions?.[0]}
            name="country_code"
            data-testid="billing-country-code-select"
          />
        </div>
      </AccountInfo>
    </form>
  )
}

export default ProfileBillingAddress
