"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Item = { href: string; label: string };

export default function SiteNavigation({ menu, services, projectLinks }: { menu: Item[]; services: Item[]; projectLinks: Item[] }) {
  const [desktop, setDesktop] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);

  function close() {
    setDesktop(null);
    setMobile(false);
  }

  useEffect(() => {
    function onPointer(e: PointerEvent) {
      if (wrapper.current && !wrapper.current.contains(e.target as Node)) {
        setDesktop(null);
        setMobile(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDesktop(null);
        setMobile(false);
      }
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function dropdownItems(item: Item) {
    if (item.href === "/services") return [{ href: "/services", label: "All Services" }, ...services];
    if (item.href === "/projects") return [{ href: "/projects", label: "All Projects" }, ...projectLinks];
    return [];
  }

  return (
    <div ref={wrapper} className="ml-auto">
      <nav aria-label="Main navigation" className="hidden items-center gap-4 text-sm font-semibold lg:flex xl:gap-6">
        {menu.map(item => {
          const children = dropdownItems(item);
          return children.length ? (
            <div key={item.href} className="relative">
              <button type="button" onClick={() => setDesktop(desktop === item.href ? null : item.href)}
                aria-expanded={desktop === item.href}
                className="inline-flex items-center gap-1 py-3 hover:text-[#eac568] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#eac568]">
                {item.label}<span aria-hidden="true" className="text-xs text-[#eac568]">▾</span>
              </button>
              {desktop === item.href && (
                <div className="absolute left-0 top-full z-50 min-w-[244px] overflow-hidden rounded-b-lg border-t-4 border-[#d4af37] bg-[#181614] p-2 shadow-2xl">
                  {children.map(child => (
                    <Link key={child.href} href={child.href} onClick={close}
                      className="block rounded px-4 py-3 text-left text-sm font-medium hover:bg-[#d4af37] hover:text-black focus-visible:bg-[#d4af37] focus-visible:text-black">
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Link key={item.href} href={item.href} onClick={close} className="py-3 hover:text-[#eac568]">{item.label}</Link>
          );
        })}
        <Link href="/contact" onClick={close} className="rounded bg-[#d4af37] px-5 py-3 font-bold text-black hover:bg-[#eac568]">Contact Us</Link>
      </nav>

      <button type="button" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile}
        onClick={() => setMobile(!mobile)}
        className="flex items-center gap-2 rounded border border-[#d4af37]/60 px-3 py-2 text-[#eac568] lg:hidden">
        <span aria-hidden="true" className="text-xl leading-none">{mobile ? "×" : "☰"}</span>
        <span className="text-sm font-semibold">Menu</span>
      </button>

      {mobile && (
        <nav aria-label="Mobile navigation" className="absolute left-0 right-0 top-full z-50 max-h-[72vh] overflow-y-auto border-t border-[#d4af37]/40 bg-[#121110] p-4 shadow-xl lg:hidden">
          {menu.map(item => {
            const children = dropdownItems(item);
            return children.length ? (
              <details key={item.href} className="border-b border-white/10">
                <summary className="cursor-pointer px-3 py-3 font-semibold">{item.label}</summary>
                <div className="pb-3 pl-3">
                  {children.map(child => <Link key={child.href} href={child.href} onClick={close}
                    className="block px-3 py-2 text-sm text-gray-300 hover:text-[#eac568]">{child.label}</Link>)}
                </div>
              </details>
            ) : (
              <Link key={item.href} href={item.href} onClick={close}
                className="block border-b border-white/10 px-3 py-3 font-semibold hover:text-[#eac568]">{item.label}</Link>
            );
          })}
          <Link href="/contact" onClick={close} className="mt-4 block rounded bg-[#d4af37] px-4 py-3 text-center font-bold text-black">Contact Us</Link>
        </nav>
      )}
    </div>
  );
}
