"use client"

import React from "react"
import AddAddress from "../address-card/add-address"
import EditAddress from "../address-card/edit-address-modal"
import { HttpTypes } from "@medusajs/types"
import { SectionHeading } from "../account-ui"

type AddressBookProps = {
  customer: HttpTypes.StoreCustomer
  region: HttpTypes.StoreRegion
}

const AddressBook: React.FC<AddressBookProps> = ({ customer, region }) => {
  const { addresses } = customer
  return (
    <div className="space-y-12" data-testid="account-addresses">
      <SectionHeading
        eyebrow="Addresses"
        title="Delivery addresses"
        description="Every dispatch is fully insured and requires a signature, so please keep these details current."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <AddAddress region={region} addresses={addresses} />
        {addresses.map((address) => {
          return (
            <EditAddress region={region} address={address} key={address.id} />
          )
        })}
      </div>
    </div>
  )
}

export default AddressBook
