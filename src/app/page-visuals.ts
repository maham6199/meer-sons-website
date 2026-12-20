export const visuals = {
  "real-estate": "/visuals/real-estate.webp",
  construction: "/visuals/construction.webp",
  development: "/visuals/development.webp",
  sale: "/visuals/sale.webp",
  rental: "/visuals/rental.webp",
  commerce: "/visuals/commerce.webp",
  about: "/visuals/about.webp",
  blog: "/visuals/blog.webp",
  contact: "/visuals/contact.webp",
} as const;
export type VisualKey = keyof typeof visuals;
export function visualFor(value: string): VisualKey {
  const s = value.toLowerCase();
  if (s.includes("construction")) return "construction";
  if (s.includes("rental") || s.includes("rent")) return "rental";
  if (s.includes("sale") || s.includes("purchase")) return "sale";
  if (s.includes("commerce")) return "commerce";
  if (s.includes("blog") || s.includes("insight")) return "blog";
  if (s.includes("contact")) return "contact";
  if (s.includes("about") || s.includes("company")) return "about";
  if (s.includes("development") || s.includes("project")) return "development";
  if (s.includes("real-estate") || s.includes("real estate")) return "real-estate";
  return "about";
}
