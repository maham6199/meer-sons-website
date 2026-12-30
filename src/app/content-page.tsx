import type { ReactNode } from "react";
import { Leadership } from "./leadership";
import { Tribute } from "./tribute";
import Link from "next/link";
import Image from "next/image";
import { Header, Footer } from "./site-chrome";
import PageHero from "./page-hero";
import ServiceGallery from "./service-gallery";
import { visualFor, visuals, type VisualKey } from "./page-visuals";

type PageData = {
  title: string; heading: string; intro: string; sections: { title: string; text: string }[];
  video?: boolean; services?: boolean; leadership?: boolean;
};

const related: Record<VisualKey, VisualKey> = { "real-estate":"sale", construction:"development", development:"construction", sale:"real-estate", rental:"real-estate", commerce:"commerce", about:"blog", blog:"development", contact:"about" };

export default function ContentPage({ data, children }: { data: PageData; children?: ReactNode }) {
  const visual = visualFor(data.title);
  return <div className="meer-page">
    <Header />
    <main>
      <PageHero title={data.title} heading={data.heading} intro={data.intro} visual={visual} />
      {children}
      <section className="meer-container meer-content-section">
        {data.leadership ? <>
          <div className="meer-about-intro">
            <div className="meer-content-lead"><div className="meer-rule"/><h2>{data.sections[0].title}</h2><p>{data.sections[0].text}</p><Link href="/contact" className="meer-button meer-button-gold">Get in touch ↗</Link></div>
            <figure className="meer-editorial-image"><Image src={visuals.about} width={512} height={340} alt="Illustrative company image" className="meer-cover" /></figure>
          </div>
          <div className="meer-values-grid meer-about-values">{data.sections.slice(1).map(section=><article className="meer-value-card" key={section.title}><div className="meer-rule"/><h3>{section.title}</h3><p>{section.text}</p></article>)}</div>
        </> : data.sections.length > 0 && <div className="meer-editorial">
          <div className="meer-editorial-content">
            {data.sections.map((section, i) => <article key={section.title} data-reveal="" className={i === 0 ? "meer-content-lead" : "meer-content-row"}>
              <div className="meer-rule" /><h2>{section.title}</h2><p>{section.text}</p>
            </article>)}
          </div>
          <div className="meer-editorial-side" data-reveal="">
            <figure className="meer-editorial-image"><Image src={visuals[related[visual]]} width={512} height={340} alt="Illustrative visual related to the page subject" className="meer-cover" /></figure>
            <div className="meer-inquiry-panel"><div className="meer-rule" /><h3>Discuss your requirements</h3><p>Speak with our team about your property or business needs.</p><Link href="/contact" className="meer-button meer-button-gold">Get in touch <span aria-hidden="true">↗</span></Link><a href="tel:+92515426606" className="meer-phone-link">+92 51 5426606</a></div>
          </div>
        </div>}
        {data.video && <section data-reveal="" className="meer-brand-video">
          <video controls playsInline preload="metadata" poster="/logo.jpg" src="/brand-landscape.mp4" className="hidden w-full md:block" />
          <video controls playsInline preload="metadata" poster="/logo.jpg" src="/brand-vertical.mp4" className="mx-auto max-h-[550px] w-full md:hidden" />
        </section>}
        {data.services && <section className="meer-content-section"><div className="meer-section-heading"><h2>Explore Our Services</h2></div><ServiceGallery /></section>}
      </section>
      {data.leadership && <><Leadership /><Tribute /></>}
      <section className="meer-cta" data-reveal=""><div className="meer-container meer-cta-inner"><div><h2>Connect With Our Team</h2><p>Discuss your property, construction or business requirements with us.</p></div><div className="meer-actions"><a href="tel:+92515426606" className="meer-button meer-button-outline">Call Now</a><Link href="/contact" className="meer-button meer-button-gold">Contact Us <span aria-hidden="true">↗</span></Link></div></div></section>
    </main>
    <Footer />
  </div>;
}
