import { Metadata } from "next"
import Hero from "@modules/home/components/hero"
import FeaturedProduct from "@modules/home/components/featured-products"
import CollectionShowcase from "@modules/account/components/CollectionShowcase"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "Medusa Next.js Starter Template",
  description:
    "A performant frontend ecommerce starter template with Next.js 15 and Medusa.",
}

export default async function Home({
  params,
}: {
  params: { countryCode: string }
}) {
  const region = await getRegion(params.countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  if (!collections || !region) return null

  return (
    <>
      <Hero />

      <div className="py-12">
        <CollectionShowcase />

        <div className="flex flex-col">
          <FeaturedProduct />
        </div>
      </div>
    </>
  )
}
