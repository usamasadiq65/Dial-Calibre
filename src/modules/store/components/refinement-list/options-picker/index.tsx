"use client"

import { Check } from "lucide-react"

export type FacetValue = {
  id: string
  label: string
  count?: number
}

export type FacetGroup = {
  id: string
  title: string
  values: FacetValue[]
}

type OptionsPickerProps = {
  selectedValueIds: string[]
  setOptionValueIds: (valueIds: string[]) => void
  facets?: FacetGroup[]
}

export const DEFAULT_WATCH_FACETS: FacetGroup[] = [
  {
    id: "maison",
    title: "MAISON",
    values: [
      { id: "maison:Rolex", label: "Rolex" },
      { id: "maison:TAG Heuer", label: "TAG Heuer" },
      { id: "maison:Breitling", label: "Breitling" },
      { id: "maison:Tissot", label: "Tissot" },
      { id: "maison:Rado", label: "Rado" },
      { id: "maison:Seiko", label: "Seiko" },
      { id: "maison:Citizen", label: "Citizen" },
      { id: "maison:Orient", label: "Orient" },
      { id: "maison:Ricoh", label: "Ricoh" },
      { id: "maison:Western", label: "Western / West End" },
      { id: "maison:Omax", label: "Omax" },
      { id: "maison:Alba", label: "Alba" },
      { id: "maison:Casio", label: "Casio" },
      { id: "maison:Ballast", label: "Ballast" },
      { id: "maison:Louis Vuitton", label: "Louis Vuitton" },
    ],
  },
  {
    id: "movement",
    title: "MOVEMENT",
    values: [
      { id: "movement:Automatic", label: "Automatic" },
      { id: "movement:Hand-winding", label: "Hand-winding" },
      { id: "movement:Quartz", label: "Quartz" },
    ],
  },
  {
    id: "material",
    title: "MATERIAL",
    values: [
      { id: "material:Stainless Steel", label: "Stainless Steel" },
      { id: "material:Two-Tone", label: "Two-Tone" },
      { id: "material:Yellow Gold", label: "Yellow Gold" },
    ],
  },
  {
    id: "condition",
    title: "CONDITION",
    values: [
      { id: "condition:Excellent", label: "Excellent" },
      { id: "condition:Very Good", label: "Very Good" },
      { id: "condition:Good", label: "Good" },
      { id: "condition:Fair", label: "Fair" },
    ],
  },
]

const OptionsPicker = ({
  selectedValueIds,
  setOptionValueIds,
  facets = DEFAULT_WATCH_FACETS,
}: OptionsPickerProps) => {
  const toggleValue = (valueId: string) => {
    const isSelected = selectedValueIds.includes(valueId)
    const nextSelections = isSelected
      ? selectedValueIds.filter((id) => id !== valueId)
      : [...selectedValueIds, valueId]

    setOptionValueIds(Array.from(new Set(nextSelections)))
  }

  return (
    <div className="divide-y divide-border pt-2">
      {facets.map((group) => (
        <div key={group.id} className="py-5 first:pt-0">
          <p className="eyebrow text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">
            {group.title}
          </p>
          <ul className="mt-3.5 space-y-2">
            {group.values.map((value) => {
              const active = selectedValueIds.includes(value.id)
              return (
                <li key={value.id}>
                  <button
                    data-testid="filter-option"
                    data-value={value.id}
                    aria-pressed={active}
                    onClick={() => toggleValue(value.id)}
                    className="group flex w-full items-center gap-3 text-left text-sm py-0.5"
                  >
                    <span
                      className={`grid size-4 shrink-0 place-items-center border transition ${
                        active
                          ? "border-signal bg-signal text-background"
                          : "border-border bg-background"
                      }`}
                    >
                      {active ? <Check className="size-3" strokeWidth={2.4} /> : null}
                    </span>
                    <span
                      className={`min-w-0 flex-1 truncate transition-colors text-xs ${
                        active
                          ? "text-foreground font-medium"
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      {value.label}
                    </span>
                    {typeof value.count === "number" && (
                      <span className="shrink-0 text-[11px] text-muted-foreground">
                        {value.count}
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default OptionsPicker
