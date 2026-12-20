"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { visualFor, visuals } from "./page-visuals";

type Item = { href: string; label: string; position?: string };
export default function SiteNavigation({ menu, services, projectLinks }: { menu: Item[]; services: Item[]; projectLinks: Item[] }) {
  const pathname = usePathname();
  const [desktop, setDesktop] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  function close() { setDesktop(null); setMobile(false); }
  useEffect(() => {
    function pointer(e: PointerEvent) { if (wrapper.current && !wrapper.current.contains(e.target as Node)) { setDesktop(null); setMobile(false); } }
    function key(e: KeyboardEvent) { if (e.key === "Escape") { setDesktop(null); setMobile(false); } }
    document.addEventListener("pointerdown", pointer);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", pointer); document.removeEventListener("keydown", key); };
  }, []);
  function items(item: Item) {
    if (item.href === "/services") return services;
    if (item.href === "/projects") return projectLinks;
    return [];
  }
  function active(item: Item) {
    return pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href + "/")) || items(item).some(child => child.href === pathname);
  }
  return (
    <div ref={wrapper} className="meer-nav-wrapper">
      <nav aria-label="Main navigation" className="meer-desktop-nav">
        {menu.map(item => {
          const children = items(item);
          const opened = desktop === item.href;
          return children.length ? (
            <div key={item.href} className="meer-menu-group">
              <button type="button" className={"meer-nav-link " + (active(item) ? "is-current" : "")} onClick={() => setDesktop(opened ? null : item.href)} aria-expanded={opened} aria-controls={"menu-" + item.href.slice(1)}>
                {item.label}<span className={"meer-chevron " + (opened ? "is-open" : "")} aria-hidden="true" />
              </button>
              {opened && <div id={"menu-" + item.href.slice(1)} className="meer-dropdown">
                <div className="meer-dropdown-heading"><span>{item.label}</span><Link href={item.href} onClick={close}>View all <span aria-hidden="true">→</span></Link></div>
                <div className="meer-dropdown-grid">
                  {children.map(child => <Link key={child.href} href={child.href} onClick={close} className="meer-dropdown-card" aria-current={pathname === child.href ? "page" : undefined}>
                    {child.position ? <span aria-hidden="true" className="meer-dropdown-sprite" style={{backgroundImage:"url('/project-visuals.png')",backgroundSize:"300% 200%",backgroundPosition:child.position}} /> :
                    <Image src={visuals[visualFor(child.href)]} alt="" width={72} height={54} className="meer-dropdown-thumb" />}
                    <span>{child.label}</span><span aria-hidden="true" className="meer-dropdown-arrow">↗</span>
                  </Link>)}
                </div>
              </div>}
            </div>
          ) : <Link key={item.href} href={item.href} onClick={close} aria-current={active(item) ? "page" : undefined} className={"meer-nav-link " + (active(item) ? "is-current" : "")}>{item.label}</Link>;
        })}
        <Link href="/contact" onClick={close} className="meer-button meer-button-gold meer-nav-cta">Contact Us <span aria-hidden="true">↗</span></Link>
      </nav>
      <button type="button" className="meer-mobile-toggle" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} aria-controls="meer-mobile-nav" onClick={() => setMobile(!mobile)}><span>{mobile ? "×" : "☰"}</span> Menu</button>
      {mobile && <nav id="meer-mobile-nav" aria-label="Mobile navigation" className="meer-mobile-nav">
        {menu.map(item => {
          const children = items(item);
          return children.length ? <details key={item.href}><summary>{item.label}</summary><div className="meer-mobile-submenu"><Link href={item.href} onClick={close}>View All</Link>{children.map(child => <Link key={child.href} href={child.href} onClick={close}>{child.label}</Link>)}</div></details> : <Link key={item.href} href={item.href} onClick={close}>{item.label}</Link>;
        })}
        <Link href="/contact" onClick={close} className="meer-button meer-button-gold">Contact Us</Link>
      </nav>}
    </div>
  );
}
