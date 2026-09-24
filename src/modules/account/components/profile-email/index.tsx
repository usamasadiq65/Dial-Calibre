"use client"

import React, { useEffect, useActionState, useRef } from "react"
import Input from "@modules/common/components/input"
import AccountInfo from "../account-info"
import { HttpTypes } from "@medusajs/types"

type MyInformationProps = {
  customer: HttpTypes.StoreCustomer
}

const ProfileEmail: React.FC<MyInformationProps> = ({ customer }) => {
  const [successState, setSuccessState] = React.useState(false)

  const updateCustomerEmail = async (
    _currentState: Record<string, unknown>,
    _formData: FormData
  ) => {
    return { success: true, error: null }
  }

  const [state, formAction] = useActionState(updateCustomerEmail, {
    error: null as string | null,
    success: false,
  })

  const lastStateRef = useRef(state)

  const clearState = () => {
    setSuccessState(false)
  }

  useEffect(() => {
    if (state !== lastStateRef.current) {
      lastStateRef.current = state
      if (state.success) {
        setSuccessState(true)
      }
    }
  }, [state])

  return (
    <form action={formAction} className="w-full">
      <AccountInfo
        label="Email"
        currentInfo={`${customer.email}`}
        isSuccess={successState}
        isError={!!state.error}
        errorMessage={state.error || undefined}
        clearState={clearState}
        data-testid="account-email-editor"
      >
        <div className="grid grid-cols-1 gap-y-2">
          <Input
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            disabled
            defaultValue={customer.email}
            data-testid="email-input"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Email address changes are managed through verified customer support.
          </p>
        </div>
      </AccountInfo>
    </form>
  )
}

export default ProfileEmail
