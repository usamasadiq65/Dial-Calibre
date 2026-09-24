"use client"

import React, { useEffect } from "react"
import useToggleState from "@lib/hooks/use-toggle-state"
import { useFormStatus } from "react-dom"
import { FormMessage, GhostButton, PrimaryButton } from "../account-ui"

type AccountInfoProps = {
  label: string
  currentInfo: string | React.ReactNode
  isSuccess?: boolean
  isError?: boolean
  errorMessage?: string
  clearState: () => void
  children?: React.ReactNode
  'data-testid'?: string
}

const AccountInfo = ({
  label,
  currentInfo,
  isSuccess,
  isError,
  errorMessage = "An error occurred, please try again",
  clearState,
  children,
  'data-testid': dataTestid,
}: AccountInfoProps) => {
  const { state: isOpen, close, toggle } = useToggleState(false)
  const { pending } = useFormStatus()

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    clearState()
    toggle()
  }

  useEffect(() => {
    if (isSuccess) {
      close()
      const timer = setTimeout(() => {
        clearState()
      }, 4000)
      return () => clearTimeout(timer)
    }
  }, [isSuccess, close, clearState])

  return (
    <div className="border border-border p-6" data-testid={dataTestid}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="eyebrow text-[10px] text-black uppercase tracking-[0.14em] font-bold">{label}</p>
          <div className="mt-1 text-sm font-semibold text-black">
            {typeof currentInfo === "string" ? (
              <span data-testid="current-info">{currentInfo}</span>
            ) : (
              currentInfo
            )}
          </div>
        </div>
        <div>
          <GhostButton
            type="button"
            onClick={handleToggle}
            data-testid="edit-button"
            data-active={isOpen}
          >
            {isOpen ? "Cancel" : "Edit"}
          </GhostButton>
        </div>
      </div>

      {/* Success message */}
      {isSuccess && (
        <div className="mt-4 transition-all duration-300" data-testid="success-message">
          <FormMessage tone="success">{label} updated successfully</FormMessage>
        </div>
      )}

      {/* Error message */}
      {isError && (
        <div className="mt-4 transition-all duration-300" data-testid="error-message">
          <FormMessage tone="error">{errorMessage}</FormMessage>
        </div>
      )}

      {/* Edit Form Panel */}
      {isOpen && (
        <div className="mt-6 border-t border-border pt-6 transition-all duration-300">
          <div className="flex flex-col gap-y-4">
            <div>{children}</div>
            <div className="flex items-center justify-end mt-4">
              <PrimaryButton
                disabled={pending}
                type="submit"
                data-testid="save-button"
              >
                {pending ? "Saving…" : "Save changes"}
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AccountInfo
