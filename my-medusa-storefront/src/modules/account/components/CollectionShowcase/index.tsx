"use client"

import { useEffect, useState } from "react"
import { listCollections } from "@lib/data/collections"
import { HttpTypes } from "@medusajs/types"
import Image from "next/image"
import Link from "next/link"
import { useKeenSlider } from "keen-slider/react"
import { sdk } from "@lib/config"

export default function CollectionShowcase() {
  const [collections, setCollections] = useState<HttpTypes.StoreCollection[]>([])
  const [productsMap, setProductsMap] = useState<Record<string, HttpTypes.StoreProduct[]>>({})

  const [sliderRef] = useKeenSlider<HTMLDivElement>({
    loop: true,
    slides: {
      perView: 2,
      spacing: 10,
    },
    breakpoints: {
      "(min-width: 768px)": {
        slides: { perView: 4, spacing: 15 },
      },
    },
  })

  useEffect(() => {
    async function fetchData() {
      const { collections } = await listCollections()
      console.log("✅ Fetched collections:", collections)
      setCollections(collections)

      const map: Record<string, HttpTypes.StoreProduct[]> = {}

      for (const col of collections) {
        try {
          const res = await sdk.client.products.list({
            collection_id: [col.id],
          })

          console.log(`📦 Products for ${col.title}:`, res.products)
          map[col.id] = res.products || []
        } catch (err) {
          console.error(`❌ Error fetching products for ${col.title}`, err)
          map[col.id] = [] // fallback to empty array
        }
      }

      setProductsMap(map)
      console.log("🗺️ Products Map:", map)
    }

    fetchData()
  }, [])

  // ✅ Show loading message while fetching
  if (collections.length === 0) {
    return <p className="text-center py-10">Loading collections...</p>
  }

  // ✅ Optionally show message if collections are loaded but empty
  const noProducts = Object.values(productsMap).every((products) => products.length === 0)
  if (noProducts) {
    return <p className="text-center py-10">No products found in any collection.</p>
  }

  return (
    <div className="space-y-12 px-4 md:px-12 my-12">
      {collections.map((collection) => {
        const products = productsMap[collection.id] || []
        if (!products.length) return null

        return (
          <section key={collection.id}>
            <h2 className="text-xl md:text-2xl font-semibold mb-4">
              {collection.title}
            </h2>

            <div ref={sliderRef} className="keen-slider">
              {products.map((product) => (
                <div key={product.id} className="keen-slider__slide min-w-[150px]">
                  <Link href={`/products/${product.handle}`} className="block border p-2">
                    <Image
                      src={product.thumbnail || "/placeholder.png"}
                      alt={product.title}
                      width={200}
                      height={200}
                      className="w-full h-[180px] object-cover"
                    />
                    <p className="mt-2 text-sm">{product.title}</p>
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
