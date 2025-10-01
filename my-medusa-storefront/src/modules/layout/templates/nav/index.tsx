// app/components/Nav.tsx
import {
  GiftIcon,
  TruckIcon,
  ShoppingBagIcon,
} from "@heroicons/react/24/outline"
import { Suspense } from "react"
import { listRegions } from "@lib/data/regions"
import { listCategories } from "@lib/data/categories"
import SideMenu from "@modules/layout/components/side-menu"
import CategoryMenu from "@modules/layout/components/CategoryMenu"
import PromotionalBanner from "@modules/account/components/PromotionalBanner"
import MainHeader from "@modules/cart/components/MainHeader"
import CartButton from "@modules/layout/components/cart-button"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default async function Nav({
  params,
}: {
  params: { countryCode: string }
}) {
  const { countryCode } = params
  const categories = await listCategories()
  const regions = await listRegions()

  return (
    <div className="top-0 inset-x-0 z-50">
      <header className="relative w-full mx-auto duration-200 bg-white border-b border-ui-border-base">
        <PromotionalBanner />

        {/* Pass CartButton and Checkout as children */}
        <MainHeader
          categories={categories}
          countryCode={countryCode}
          regions={regions}
        >
          <Suspense fallback={<span>🛒</span>}>
            <CartButton />
          </Suspense>
          <LocalizedClientLink
            href="/checkout?step=address"
            className="px-8 py-3 ml-4 text-sm font-semibold text-white uppercase bg-black border border-black hover:bg-white hover:text-black  transition-colors"
          >
            CHECK OUT
          </LocalizedClientLink>
        </MainHeader>

        {/* Categories Menu for large screens */}
        <div className="hidden md:flex justify-center py-2 border-b border-ui-border-base">
          <CategoryMenu categories={categories} countryCode={countryCode} />
        </div>

        {/* Bottom promo section */}
      <div className="hidden md:flex justify-around py-3 text-sm bg-gray-100">
  <div className="flex items-center gap-2">
    <GiftIcon className="w-5 h-5 text-gray-600" />
    <span className="text-gray-600">THE VOYAGE - SHOP NEW AW 2025</span>
  </div>
  <div className="flex items-center gap-2">
    <TruckIcon className="w-5 h-5 text-gray-600" />
    <span className="text-gray-600">FREE UK MAINLAND DELIVERY</span>
  </div>
  <div className="flex items-center gap-2">
    <ShoppingBagIcon className="w-5 h-5 text-gray-600" />
    <span className="text-gray-600">
      SHOP NOW. PAY OVER TIME WITH KLARNA
    </span>
  </div>
</div>

      </header>
    </div>
  )
}
