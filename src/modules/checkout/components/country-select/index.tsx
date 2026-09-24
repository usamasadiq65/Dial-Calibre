"use client"

import { forwardRef, useImperativeHandle, useMemo, useRef } from "react"

import NativeSelect, {
  NativeSelectProps,
} from "@modules/common/components/native-select"
import { HttpTypes } from "@medusajs/types"

const CountrySelect = forwardRef<
  HTMLSelectElement,
  NativeSelectProps & {
    region?: HttpTypes.StoreRegion
  }
>(({ placeholder = "Country", region: _region, defaultValue: _defaultValue = "pk", value, name = "country_code", ...props }, ref) => {
  const innerRef = useRef<HTMLSelectElement>(null)

  useImperativeHandle<HTMLSelectElement | null, HTMLSelectElement | null>(
    ref,
    () => innerRef.current
  )

  // ONLY Pakistan is available and selected
  const countryOptions = useMemo(() => {
    return [{ value: "pk", label: "Pakistan" }]
  }, [])

  return (
    <>
      <input type="hidden" name={name} value="pk" />
      <NativeSelect
        ref={innerRef}
        placeholder={placeholder}
        value={value || "pk"}
        disabled
        {...props}
      >
        {countryOptions.map(({ value, label }, index) => (
          <option key={index} value={value}>
            {label}
          </option>
        ))}
      </NativeSelect>
    </>
  )
})

CountrySelect.displayName = "CountrySelect"

export default CountrySelect
