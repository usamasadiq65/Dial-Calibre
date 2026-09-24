import { Metadata } from "next"
import { notFound } from "next/navigation"

import { getCollectionByHandle, listCollections } from "@lib/data/collections"
import { listRegions } from "@lib/data/regions"
import { StoreCollection, StoreRegion } from "@medusajs/types"
import CollectionTemplate from "@modules/collections/templates"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import { parseOptionValueIds } from "@lib/util/product-option-filters"

type Props = {
  params: Promise<{ handle: string; countryCode: string }>
  searchParams: Promise<
    Record<string, string | string[] | undefined> & {
      page?: string
      sortBy?: SortOptions
      optionValueIds?: string | string[]
    }
  >
}

export const PRODUCT_LIMIT = 12

export async function generateStaticParams() {
  const { collections } = await listCollections({
    fields: "*products",
  })

  if (!collections) {
    return []
  }

  const countryCodes = await listRegions().then(
    (regions: StoreRegion[]) =>
      regions
        ?.map((r) => r.countries?.map((c) => c.iso_2))
        .flat()
        .filter(Boolean) as string[]
  )

  const collectionHandles = collections.map(
    (collection: StoreCollection) => collection.handle
  )

  const staticParams = countryCodes
    ?.map((countryCode: string) =>
      collectionHandles.map((handle: string | undefined) => ({
        countryCode,
        handle,
      }))
    )
    .flat()

    collectionHandles.push(
      ...MAISON_COLLECTIONS.map((m) => m.handle)
    )

    return staticParams
  }

  import { getCategoryByHandle } from "@lib/data/categories"
  import { MAISON_COLLECTIONS } from "@lib/constants/maison-collections"

  async function resolveCollectionOrCategory(rawHandle: string) {
    const maisonDef = MAISON_COLLECTIONS.find(
      (m) => m.handle === rawHandle || m.id === rawHandle
    )
    if (maisonDef) {
      return {
        id: maisonDef.id,
        title: maisonDef.label,
        handle: maisonDef.handle,
        description: maisonDef.caption,
        isMaisonCollection: true,
        brandKey: maisonDef.brandKey,
      } as unknown as StoreCollection
    }

    const collection = await getCollectionByHandle(rawHandle)
    if (collection) return collection

    let category = await getCategoryByHandle([rawHandle])
    if (!category && rawHandle === "chronograph") {
      category = await getCategoryByHandle(["chronographs"])
    }
    if (!category && rawHandle === "chronographs") {
      category = await getCategoryByHandle(["chronograph"])
    }
    if (category) {
      return {
        id: category.id,
        title: category.name,
        handle: category.handle,
        description: (category as unknown as { description?: string }).description || `Explore our ${category.name} collection timepieces.`,
        isCategory: true,
      } as unknown as StoreCollection
    }

    return null
  }

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  const collection = await resolveCollectionOrCategory(params.handle)

  if (!collection) {
    notFound()
  }

  const metadata = {
    title: `${collection.title} | Dial Calibre`,
    description: `${collection.title} collection`,
  } as Metadata

  return metadata
}

export default async function CollectionPage(props: Props) {
  const searchParams = await props.searchParams
  const params = await props.params
  const { sortBy, page } = searchParams
  const optionValueIds = parseOptionValueIds(searchParams)

  const collection = await resolveCollectionOrCategory(params.handle)

  if (!collection) {
    notFound()
  }

  return (
    <CollectionTemplate
      collection={collection}
      page={page}
      sortBy={sortBy}
      countryCode={params.countryCode}
      optionValueIds={optionValueIds}
    />
  )
}
