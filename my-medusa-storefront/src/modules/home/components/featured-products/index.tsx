"use client"
import Image from "next/image"
import Link from "next/link"

export default function FeaturedProducts() {
  const featuredImages = [
    {
      src: "/images/a.png",
      alt: "Feature 1",
      link: "/categories/shirts",
    },
    {
      src: "/images/b.png",
      alt: "Feature 2",
      link: "/categories/sweatshirts",
    },
    {
      src: "/images/c.png",
      alt: "Feature 3",
      link: "/categories/pants",
    },
  ]

  return (
      <div>
    <h2 className="text-2xl md:text-3xl text-center font-bold mb-4">
  The New Collections
</h2>
<p className="text-sm md:text-2xl text-center uppercase">
  new season styles now online and in store
</p>

<div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row  px-6 py-10">

      {featuredImages.map((item, index) => (
        <div key={index} className="text-center">
          <Image
            src={item.src}
            alt={item.alt}
            width={400}
            height={400}
            className=" object-cover mx-auto"
          />
          <Link href={item.link}>
              <button className="mt-4 mb-4 px-16 py-2 border border-black bg-white text-black font-bold hover:bg-black hover:text-white transition">
              Shop Now
            </button>
          </Link>
        </div>
      ))}
    </div>
      </div>

  )
}
