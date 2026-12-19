import { SocialLinks } from "./social-links";

import Image from "next/image";
import Link from "next/link";

export const serviceLinks = [
  { href: "/real-estate", label: "Real Estate" },
  { href: "/construction", label: "Construction" },
  { href: "/development-projects", label: "Development Projects" },
  { href: "/property-sale-purchase", label: "Property Sale & Purchase" },
  { href: "/property-rental", label: "Property Rental Services" },
  { href: "/e-commerce", label: "E-Commerce" },
];

const menu = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/real-estate", label: "Real Estate" },
  { href: "/services", label: "Our Services" },
  { href: "/e-commerce", label: "E-Commerce" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
];

export function Header() {
  return (
    <>
      <div className="border-b border-[#d4af37]/40 bg-[#0b0b0b] px-5 py-3 text-sm text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2">
          <a href="tel:+92515426606">+92 51 5426606</a>
          <span>Bahria Town Phase 7, Rawalpindi</span>
          <SocialLinks compact />
        </div>
      </div>
      <header className="relative z-50 bg-[#121110] text-white shadow-lg lg:sticky lg:top-0">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-2">
          <Link href="/">
            <Image src="/logo.jpg" alt="Meer Sons Group of Companies" width={1448} height={1086} className="h-auto w-40" priority />
          </Link>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-3 pb-3 text-sm font-semibold lg:pb-0">
            {menu.map(item => (
              <Link key={item.href} href={item.href} className="hover:text-[#d4af37]">
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="rounded-sm bg-[#d4af37] px-5 py-3 font-bold text-black">
              Contact Us
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0b0b0b] px-6 py-12 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div>
          <Image src="/logo.jpg" alt="Meer Sons Group" width={1448} height={1086} className="h-auto w-44" />
          <p className="text-sm leading-relaxed text-gray-400">Real estate, construction, development and e-commerce solutions.</p>
          <div className="mt-5"><SocialLinks /></div>
        </div>
        <div>
          <h3 className="mb-5 text-xl font-bold text-[#d4af37]">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm text-gray-300">
            {menu.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </div>
        </div>
        <div>
          <h3 className="mb-5 text-xl font-bold text-[#d4af37]">Our Services</h3>
          <div className="flex flex-col gap-3 text-sm text-gray-300">
            {serviceLinks.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </div>
        </div>
        <div>
          <h3 className="mb-5 text-xl font-bold text-[#d4af37]">Contact Us</h3>
          <p className="text-gray-300">Office No. 13, 1st Floor, Plaza No. 6, Wallayat Complex, Bahria Expressway, Phase 7, Bahria Town, Rawalpindi/Islamabad, Pakistan</p>
          <div className="mt-4 flex flex-col gap-2 text-[#eac568]">
          <a href="tel:+92515426606">051-5426606</a>
          <a href="tel:+923333339707">0333 3339707</a>
          <a href="tel:+923334004449">0333 4004449</a>
          <a href="tel:+923452519696">0345 2519696</a>
        </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-gray-800 pt-6 text-center text-sm text-gray-400">
        © 2026 Meer Sons Group of Companies Pvt. Ltd. All Rights Reserved.
      </div>
    </footer>
  );
}
