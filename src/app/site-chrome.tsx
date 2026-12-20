import SiteNavigation from "./site-navigation";
import { projects } from "./project-data";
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
  { href: "/", label: "Home" }, { href: "/about", label: "About Us" },
  { href: "/real-estate", label: "Real Estate" }, { href: "/services", label: "Our Services" },
  { href: "/e-commerce", label: "E-Commerce" }, { href: "/projects", label: "Projects" }, { href: "/blog", label: "Blog" },
];
export function Header() {
  return <>
    <div className="meer-topbar"><div className="meer-container meer-topbar-inner">
      <a href="tel:+92515426606">+92 51 5426606</a>
      <span className="meer-top-location">Bahria Town Phase 7, Rawalpindi</span>
      <SocialLinks compact />
    </div></div>
    <header className="meer-header">
      <div className="meer-container meer-header-inner">
        <Link href="/" className="meer-brand" aria-label="Meer Sons Group of Companies home">
          <Image src="/logo-light.webp" alt="Meer Sons Group of Companies" width={720} height={453} className="meer-logo" priority />
        </Link>
        <SiteNavigation menu={menu} services={serviceLinks} projectLinks={projects.filter(p => !p.restricted).map(p => ({href: "/projects/" + p.slug, label: p.name, position:p.position}))} />
      </div>
    </header>
  </>;
}
export function Footer() {
  return <footer className="meer-footer">
    <div className="meer-container meer-footer-grid">
      <div><Link href="/"><Image src="/logo.jpg" alt="Meer Sons Group" width={1448} height={1086} className="meer-footer-logo" /></Link>
        <p className="meer-footer-description">Real estate, construction, development and e-commerce solutions.</p>
        <SocialLinks />
      </div>
      <div><h3>Quick Links</h3><div className="meer-footer-links">{menu.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div></div>
      <div><h3>Our Services</h3><div className="meer-footer-links">{serviceLinks.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div></div>
      <div><h3>Contact Us</h3><p>Office No. 13, 1st Floor, Plaza No. 6, Wallayat Complex, Bahria Expressway, Phase 7, Bahria Town, Rawalpindi/Islamabad, Pakistan</p>
        <div className="meer-footer-phone"><a href="tel:+92515426606">051-5426606</a><a href="tel:+923333339707">0333 3339707</a><a href="tel:+923334004449">0333 4004449</a><a href="tel:+923452519696">0345 2519696</a></div>
      </div>
    </div>
    <div className="meer-container meer-footer-visual-reference">Architectural, service and office imagery is provided for visual reference; it is not verified photography of named projects, staff or premises.</div>
    <div className="meer-container meer-footer-bottom">© 2026 Meer Sons Group of Companies Pvt. Ltd. All Rights Reserved.</div>
  </footer>;
}
