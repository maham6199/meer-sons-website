import Link from "next/link";
import Image from "next/image";
import { visuals, type VisualKey } from "./page-visuals";

export default function PageHero({ title, heading, intro, visual, location, projectPosition, parent }: {
  title: string; heading: string; intro: string; visual: VisualKey; location?: string; projectPosition?: string; parent?: { href: string; label: string };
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
        <figure className="meer-page-hero-image">
          {projectPosition ? <div role="img" aria-label="Illustrative architecture, not an actual project photograph" className="meer-project-hero-sprite" style={{backgroundImage:"url('/project-visuals.png')", backgroundSize:"300% auto",backgroundPosition:projectPosition}} /> :
           <Image src={visuals[visual]} alt="Illustrative image representing the subject of this page" width={512} height={340} sizes="(max-width: 767px) 100vw, 52vw" priority className="meer-cover" />}
        </figure>
      </div>
    </section>
  );
}
