import Link from "next/link";
import CinematicHero from "./cinematic-hero";
import { ProjectCards } from "./project-cards";
import { Leadership } from "./leadership";
import { Header, Footer } from "./site-chrome";
import ServiceGallery from "./service-gallery";

export const metadata = {
  title: "Meer Sons Group of Companies | Real Estate & Construction",
  description: "Professional real estate, construction, development, property rental and e-commerce services in Islamabad and Rawalpindi.",
  alternates: { canonical: "https://meersonsgroupofcompanies.com/" },
};

export default function Home() {
  return <div className="meer-page">
    <Header />
    <main>
      <CinematicHero />
      <section className="meer-highlights">
        <div className="meer-container meer-highlights-grid">
          <div><strong>2017</strong><span>Established</span></div>
          <div><strong>Twin Cities</strong><span>Islamabad & Rawalpindi</span></div>
          <div><strong>6 Services</strong><span>Diversified business solutions</span></div>
        </div>
      </section>
      <ProjectCards />
      <section className="meer-services-section"><div className="meer-container meer-section">
        <div className="meer-section-heading" data-reveal=""><div><div className="meer-rule" /><h2>Our expertise</h2><p>Integrated solutions for property, development and business requirements.</p></div><Link href="/services" className="meer-inline-link">View all services <span aria-hidden="true">↗</span></Link></div>
        <ServiceGallery />
      </div></section>
      <section className="meer-about-section">
        <div className="meer-container meer-about-grid" data-reveal="">
          <div className="meer-brand-video">
            <video controls playsInline preload="metadata" poster="/logo.jpg" src="/brand-landscape.mp4" className="hidden aspect-video w-full object-contain md:block" />
            <video controls playsInline preload="metadata" poster="/logo.jpg" src="/brand-vertical.mp4" className="mx-auto max-h-[480px] w-full object-contain md:hidden" />
          </div>
          <div className="meer-about-copy"><div className="meer-rule" /><p className="meer-eyebrow">ABOUT MEER SONS</p><h2>A diversified group. A shared vision for growth.</h2><p>Established in 2017, Meer Sons Group of Companies Pvt. Ltd. provides real estate, construction, property development and e-commerce services.</p><p>We focus on professional service, responsible business practices, quality and long-term client relationships.</p><Link href="/about" className="meer-button meer-button-gold">Discover our company <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>
      <Leadership />
      <section className="meer-container meer-section">
        <div className="meer-section-heading" data-reveal=""><div><div className="meer-rule" /><h2>Why choose Meer Sons?</h2></div></div>
        <div className="meer-values-grid">{[
          ["Client-focused approach","Personalized consultation and communication."],
          ["Diversified services","Property, development, construction and e-commerce solutions."],
          ["Commitment to quality","Attention to detail and dependable professional service."],
        ].map(([title, description]) => <article key={title} data-reveal="" className="meer-value-card"><div className="meer-rule"/><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section id="contact" className="meer-cta" data-reveal=""><div className="meer-container meer-cta-inner"><div><h2>Let&apos;s build your future together.</h2><p>Speak with our team about your property, construction or business requirements.</p></div><div className="meer-actions"><a href="tel:+92515426606" className="meer-button meer-button-outline">Call office</a><Link href="/contact" className="meer-button meer-button-gold">Contact Us <span aria-hidden="true">↗</span></Link></div></div></section>
    </main>
    <Footer />
  </div>;
}
