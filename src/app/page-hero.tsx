import Link from "next/link";
import Image from "next/image";
import ProjectPhoto from "./project-photo";
import { visuals, type VisualKey } from "./page-visuals";

export default function PageHero({ title, heading, intro, visual, location, projectImage, projectSlug, parent }: {
  title: string; heading: string; intro: string; visual: VisualKey; location?: string; projectImage?: string; projectSlug?: string; parent?: { href: string; label: string };
}) {
  return (
    <section className="meer-page-hero">
      <div className="meer-page-hero-inner">
        <div className="meer-page-hero-copy">
          <nav aria-label="Breadcrumb" className="meer-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span>{parent && <><Link href={parent.href}>{parent.label}</Link><span aria-hidden="true">/</span></>}<span aria-current="page">{title}</span></nav>
          <div className="meer-rule" />
          <h1>{heading}</h1>
          {location && <p className="meer-location">{location}</p>}
          <p className="meer-page-intro">{intro}</p>
        </div>
        <figure className={projectImage && projectSlug ? "meer-page-hero-image meer-project-detail-figure" : "meer-page-hero-image"}>
          {projectImage && projectSlug ? <ProjectPhoto slug={projectSlug} name={title} fallback={projectImage} variant="hero" /> : projectImage ? <Image src={projectImage} alt={title + " — client-provided project image"} fill unoptimized sizes="(max-width:767px) 100vw, 52vw" priority className="meer-client-project-photo" /> :
           <Image src={visuals[visual]} alt="Illustrative image representing the subject of this page" width={512} height={340} sizes="(max-width: 767px) 100vw, 52vw" priority className="meer-cover" />}
        </figure>
      </div>
    </section>
  );
}
