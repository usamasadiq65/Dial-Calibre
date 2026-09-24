"use client"

import { Label, RadioGroup, clx } from "@modules/common/components/ui"

type FilterRadioGroupProps = {
  title: string
  items: {
    value: string
    label: string
  }[]
  value: string
  handleChange: (value: string) => void
  "data-testid"?: string
}

const FilterRadioGroup = ({
  title,
  items,
  value,
  handleChange,
  "data-testid": dataTestId,
}: FilterRadioGroupProps) => {
  return (
    <div className="flex flex-col gap-y-3">
      <span className="eyebrow text-[10px] text-muted-foreground">{title}</span>
      <RadioGroup data-testid={dataTestId} className="flex flex-col gap-y-2">
        {items?.map((i) => {
          const active = i.value === value
          return (
            <div
              key={i.value}
              className="flex items-center gap-x-2.5"
            >
              <RadioGroup.Item
                checked={active}
                onChange={() => handleChange(i.value)}
                className="hidden peer"
                id={i.value}
                value={i.value}
              />
              <Label
                htmlFor={i.value}
                className={clx(
                  "text-xs tracking-wide cursor-pointer transition-colors",
                  {
                    "text-foreground font-medium": active,
                    "text-muted-foreground hover:text-foreground": !active,
                  }
                )}
                data-testid="radio-label"
                data-active={active}
              >
                {active ? "• " : ""}{i.label}
              </Label>
            </div>
          )
        })}
      </RadioGroup>
    </div>
  )
}

export default FilterRadioGroup
