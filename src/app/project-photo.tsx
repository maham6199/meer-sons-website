import Image from "next/image";

type Wide = { small: number; width: number; height: number };
const wideBySlug: Record<string, Wide> = {
  "diamond-excellency": { small: 737, width: 1474, height: 560 },
  "dha": { small: 786, width: 1572, height: 822 },
  "faisal-hills": { small: 786, width: 1572, height: 826 },
  "multi-gardens-b17": { small: 786, width: 1572, height: 1184 },
  "bahria-town": { small: 786, width: 1572, height: 950 },
  "faisal-town-phase-2": { small: 786, width: 1572, height: 1180 },
};
const cardSizes = "(max-width: 767px) 82vw, (max-width: 1100px) 48vw, 32vw";
const wideCardSizes = "(min-width: 1344px) 850px, 65vw";
const heroSizes = "(max-width: 767px) 100vw, (min-width: 1600px) 800px, 50vw";

function imagePath(slug: string, kind: "card" | "wide", width: number) {
  return `/projects/client-v2/${slug}-${kind}-${width}.webp`;
}

function srcSet(slug: string, kind: "card" | "wide", widths: number[]) {
  return widths.map((width) => `${imagePath(slug, kind, width)} ${width}w`).join(", ");
}

/**
 * Local WebP variants keep the selected framing at every breakpoint.
 * Browser chooses a matching width based on the viewport and pixel density.
 */
export default function ProjectPhoto({ slug, name, fallback, variant = "card", featured = false }: {
  slug: string;
  name: string;
  fallback: string;
  variant?: "card" | "hero";
  featured?: boolean;
}) {
  const wide = wideBySlug[slug];
  const alt = name + " — client-provided project image";

  if (!wide) {
    return <Image src={fallback} alt={alt} fill unoptimized sizes={cardSizes} className="meer-client-project-photo" />;
  }

  if (variant === "hero") {
    return (
      <picture className="meer-project-detail-picture">
        <source type="image/webp" srcSet={srcSet(slug, "wide", [wide.small, wide.width])} sizes={heroSizes} />
        <Image src={imagePath(slug, "wide", wide.width)} alt={alt} width={wide.width} height={wide.height}
          unoptimized loading="eager" fetchPriority="high" className="meer-project-detail-photo" />
      </picture>
    );
  }

  return (
    <picture className="meer-project-card-picture">
      {featured && <source type="image/webp" media="(min-width: 1101px)"
        srcSet={srcSet(slug, "wide", [wide.small, wide.width])} sizes={wideCardSizes} />}
      <source type="image/webp" srcSet={srcSet(slug, "card", [393, 786, 1572])} sizes={cardSizes} />
      <Image src={imagePath(slug, "card", 786)} alt={alt} fill unoptimized sizes={cardSizes} className="meer-client-project-photo" />
    </picture>
  );
}
