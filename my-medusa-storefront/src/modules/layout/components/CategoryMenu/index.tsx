// app/components/CategoryMenu.tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { HttpTypes } from "@medusajs/types"
import { PlusIcon, MinusIcon } from "@heroicons/react/24/outline"

type Props = {
  categories: HttpTypes.StoreProductCategory[]
  countryCode: string
}

export default function CategoryMenu({ categories, countryCode }: Props) {
  const [hovered, setHovered] = useState<string | null>(null)
  const [openSub, setOpenSub] = useState<string | null>(null)

  const mainCategories = categories.filter((cat) => !cat.parent_category)

  return (
    <>
      {/* ✅ Desktop / Tablet View */}
      <div className="hidden md:flex gap-4 h-full items-center relative">
        {mainCategories.map((cat) => (
          <div
            key={cat.id}
            className="relative h-full"
            onMouseEnter={() => setHovered(cat.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <Link
              href={`/${countryCode}/categories/${cat.handle}`}
              className="px-3 py-2 hover:text-ui-fg-base uppercase"
            >
              {cat.name}
            </Link>
            {/* Subcategories on hover */}
            {hovered === cat.id && cat.category_children?.length > 0 && (
              <div className="absolute left-0 top-full bg-white border shadow-lg z-50 min-w-[200px]">
                {cat.category_children.map((child) => (
                  <Link
                    key={child.id}
                    href={`/${countryCode}/categories/${child.handle}`}
                    className="block px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    {child.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ✅ Mobile View - Inside SideMenu */}
      <div className="md:hidden flex flex-col gap-2 px-4">
        {mainCategories.map((cat) => (
          <div key={cat.id}>
            <button
              onClick={() => setOpenSub(openSub === cat.id ? null : cat.id)}
              className="flex items-center justify-between w-full py-2 text-left border-b"
            >
              <span className="uppercase">{cat.name}</span>
              {openSub === cat.id ? (
                <MinusIcon className="h-4 w-4" />
              ) : (
                <PlusIcon className="h-4 w-4" />
              )}
            </button>
            {openSub === cat.id && cat.category_children?.length > 0 && (
              <div className="ml-4 mt-2 flex flex-col gap-1">
                {cat.category_children.map((child) => (
                  <Link
                    key={child.id}
  href={`/${countryCode}/categories/${child.handle}`} // ✅ Correct
                    className="text-sm text-gray-700 hover:underline"
                  >
                    {child.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  )
}
