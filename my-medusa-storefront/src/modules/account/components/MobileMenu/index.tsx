"use client"

import { useState } from "react"
import { Bars3Icon, XMarkIcon, PlusIcon, MinusIcon } from "@heroicons/react/24/outline"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

type Props = {
  categories: HttpTypes.StoreProductCategory[]
  countryCode: string
}

const MobileMenu = ({ categories, countryCode }: Props) => {
  const [isOpen, setIsOpen] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [searchValue, setSearchValue] = useState("")

  const toggleCategory = (id: string) => {
    setExpanded(expanded === id ? null : id)
  }

  return (
    <div className="md:hidden">
      {/* Hamburger Icon */}
      <button onClick={() => setIsOpen(!isOpen)} className="p-2">
        {isOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
      </button>

      {/* Slide-in Menu */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-white z-50 p-4 shadow-lg border-t">
          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search products..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full px-4 py-2 mb-4 border rounded"
          />

          {/* Categories */}
          <div className="space-y-2">
            {categories
              .filter((cat) => !cat.parent_category)
              .map((cat) => (
                <div key={cat.id}>
                  <button
                    className="flex items-center justify-between w-full px-4 py-2 text-left bg-gray-100 rounded"
                    onClick={() => toggleCategory(cat.id)}
                  >
                    <span>{cat.name}</span>
                    {expanded === cat.id ? (
                      <MinusIcon className="w-4 h-4" />
                    ) : (
                      <PlusIcon className="w-4 h-4" />
                    )}
                  </button>
                  {expanded === cat.id && cat.category_children?.length > 0 && (
                    <div className="ml-4 mt-1 space-y-1">
                      {cat.category_children.map((child) => (
                        <LocalizedClientLink
                          key={child.id}
                          href={`/${countryCode}/categories/${child.handle}`}
                          className="block px-4 py-1 text-sm text-gray-700 hover:underline"
                        >
                          {child.name}
                        </LocalizedClientLink>
                      ))}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default MobileMenu
