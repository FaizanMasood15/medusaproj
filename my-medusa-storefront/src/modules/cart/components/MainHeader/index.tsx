// app/components/MainHeader.tsx
"use client"
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline"
import {
  Bars3Icon,
  PlusIcon,
  MinusIcon,
  UserIcon,
  ShoppingCartIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/outline"
import { useEffect, useRef, useState } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { HttpTypes } from "@medusajs/types"

type Props = {
  children: React.ReactNode
  categories: HttpTypes.StoreProductCategory[]
  countryCode: string
  regions: HttpTypes.StoreRegion[] | null
}

export default function MainHeader({
  children,
  categories,
  countryCode,
  regions,
}: Props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false)
  const [searchValue, setSearchValue] = useState("")
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)
  const debounceTimeout = useRef<NodeJS.Timeout | null>(null)
  const router = useRouter()
 useEffect(() => {
  console.log("Main categories", categories)
}, [categories])

  useEffect(() => {
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current)
    if (searchValue.length > 0) {
      setLoading(true)
      debounceTimeout.current = setTimeout(async () => {
        const res = await fetch(`http://localhost:9000/store/products?q=${searchValue}`)
        const data = await res.json()
        setResults(data?.products || [])
        setLoading(false)
      }, 500)
    } else {
      setResults([])
    }
    return () => {
      if (debounceTimeout.current) clearTimeout(debounceTimeout.current)
    }
  }, [searchValue])

  const handleSearch = () => {
    if (searchValue) {
      router.push(`/search?q=${searchValue}`)
      setSearchValue("")
      setResults([])
    }
  }

  const toggleCategory = (id: string) => {
    setExpandedCategory(prev => (prev === id ? null : id))
  }

  return (
    <>
      {/* MOBILE HEADER */}
      <div className="md:hidden w-full">
        {/* Row 1 - PromotionalBanner is added in Nav.tsx */}
        
        {/* Row 2 - Logo only */}
        <div className="flex justify-center py-2">
          <LocalizedClientLink href="/">
            <img src="/images/logo.png" alt="Logo" className="h-10" />
          </LocalizedClientLink>
        </div>

        {/* Row 3 - Hamburger, Account, Currency, Cart */}
        <div className="flex justify-between items-center px-4 py-2 border-t border-b">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Bars3Icon className="h-6 w-6" />
          </button>

          <div className="flex items-center gap-4">
            {/* Account */}
            <LocalizedClientLink href="/account">
              <UserIcon className="h-6 w-6" />
            </LocalizedClientLink>

            {/* Currency Dropdown */}
            <div className="relative">
              <button onClick={() => setShowCurrencyDropdown(prev => !prev)}>
                <CurrencyDollarIcon className="h-6 w-6" />
              </button>
              {showCurrencyDropdown && (
                <div className="absolute right-0 top-full mt-1 w-24 bg-white border rounded shadow z-50">
                  <ul>
                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">EURO (€)</li>
                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">USD ($)</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Cart + Checkout */}
            {children}
          </div>
        </div>

        {/* Slide-out Menu */}
        {isMenuOpen && (
          <div className="px-4 py-4 space-y-4 bg-white border-t">
            {/* Search Bar */}
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search products"
              className="w-full px-4 py-2 border border-gray-300"
            />

            {/* Category List with Expandable Subcategories */}
            <div>
              {categories
                .filter((cat) => !cat.parent_category)
                .map((cat) => (
                  <div key={cat.id} className="border-b py-2">
                    <div
                      className="flex justify-between items-center cursor-pointer"
                      onClick={() => toggleCategory(cat.id)}
                    >
                      <Link
                        href={`/${countryCode}/categories/${cat.handle}`}
                        className="uppercase"
                      >
                        {cat.name}
                      </Link>
                      {expandedCategory === cat.id ? (
                        <MinusIcon className="h-4 w-4" />
                      ) : (
                        <PlusIcon className="h-4 w-4" />
                      )}
                    </div>
                    {expandedCategory === cat.id &&
                      cat.category_children?.map((sub) => (
                        <Link
                          key={sub.id}
                          href={`/${countryCode}/categories/${sub.handle}`}
                          className="block ml-4 py-1 text-sm text-gray-600"
                        >
                          {sub.name}
                        </Link>
                      ))}
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* DESKTOP HEADER (md and up) */}
      <div className="hidden md:flex items-center justify-between px-6 py-4">
       <div className="flex-1 max-w-xs">
  <div className="relative">
    <MagnifyingGlassIcon className="absolute right-2 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
    <input
      type="text"
      value={searchValue}
      onChange={(e) => setSearchValue(e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      placeholder="Search for products..."
      className="w-full pl-10 pr-4 py-2 border-b border-gray-300 focus:outline-none"
    />
  </div>
</div>


        {/* Logo */}
        <div className="mx-16">
          <LocalizedClientLink href="/">
            <img src="/images/logo.png" alt="Logo" className="h-14" />
          </LocalizedClientLink>
        </div>

        {/* Account, Currency, Cart, Checkout */}
        <div className="flex items-center gap-x-4">
          <LocalizedClientLink href="/account">
            <UserIcon className="h-6 w-6" />
          </LocalizedClientLink>

          {/* Currency Dropdown (hover) */}
          <div className="relative group cursor-pointer">
            <CurrencyDollarIcon className="h-6 w-6 font-bold" />
            <div className="absolute right-0 top-full mt-2 w-28 bg-white border rounded shadow opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              <ul>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">EURO (€)</li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">USD ($)</li>
              </ul>
            </div>
          </div>

          {/* Cart + Checkout */}
          {children}
        </div>
      </div>
    </>
  )
}
