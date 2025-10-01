import Image from "next/image";
import Link from "next/link";

interface HeroSectionProps {
  data: {
    image: string;
    title: string;
    subtitle: string;
    link: string;
  };
}

export default function HeroSection({ data }: HeroSectionProps) {
  return (
    <section className="relative w-full h-[60vh] md:h-[90vh]">
  <Link href="/categories/sweatshirts" className="block w-full h-full relative">
    <Image
      src="/images/Screenshot 2025-09-17 111430.png"
      alt="Moda"
      fill
      className="object-cover object-center w-full h-full"
      priority
      sizes="(max-width: 768px) 100vw, 100vw"
    />
  </Link>
</section>

  );
}
