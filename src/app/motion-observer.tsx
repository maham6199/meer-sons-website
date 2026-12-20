"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function MotionObserver() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-reveal-state", "visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -5% 0px", threshold: 0.04 });
    for (const el of els) {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.94) {
        el.dataset.revealState = "pending";
        observer.observe(el);
      }
    }
    return () => {
      observer.disconnect();
      els.forEach(el => el.removeAttribute("data-reveal-state"));
    };
  }, [pathname]);
  return null;
}
