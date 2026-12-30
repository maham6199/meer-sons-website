import type { Metadata } from "next";
import { Suspense } from "react";
import { Header, Footer } from "../site-chrome";
import { SocialLinks } from "../social-links";
import PageHero from "../page-hero";
import ContactRequestForm from "./contact-request-form";

export const metadata: Metadata = {
  title: "Contact Us | Meer Sons Group of Companies",
  description: "Get in touch with Meer Sons Group of Companies in Bahria Town Phase 7 for property, construction, development and business inquiries.",
  alternates: { canonical: "/contact" },
};
const phones = [
  { label: "Office", display: "051-5426606", href: "tel:+92515426606" },
  { label: "Mobile", display: "0333 3339707", href: "tel:+923333339707" },
  { label: "Mobile", display: "0333 4004449", href: "tel:+923334004449" },
  { label: "Mobile", display: "0345 2519696", href: "tel:+923452519696" },
];
export default function ContactPage() {
  return <div className="meer-page"><Header/><main>
    <PageHero title="Contact Us" heading="Contact Us" intro="Connect with our team for property, construction, development and business inquiries." visual="contact"/>
    <section className="meer-container meer-content-section meer-contact-layout">
      <article className="meer-contact-channel">
        <div className="meer-rule"/><h2 className="meer-serif-heading">Get in Touch</h2>
        <h3>Our head office</h3><address>Office No. 13, 1st Floor, Plaza No. 6, Wallayat Complex, Bahria Expressway, Phase 7, Bahria Town, Rawalpindi/Islamabad, Pakistan.</address>
        <h3>Call us directly</h3><div className="meer-contact-phone-list">{phones.map(phone=><a key={phone.href} href={phone.href}><span>{phone.label}</span><strong>{phone.display}</strong></a>)}</div>
        <a href="https://wa.me/923452519696" target="_blank" rel="noopener noreferrer" className="meer-button meer-button-green">Chat on WhatsApp ↗</a>
        <h3>Follow us</h3><SocialLinks/>
      </article>
      <div className="meer-contact-form-card" id="inquiry"><div className="meer-rule"/><h2>Send an Inquiry</h2><p>Tell us what you are looking for and connect with our team.</p><Suspense fallback={<p>Loading inquiry form…</p>}><ContactRequestForm/></Suspense></div>
    </section>
  </main><Footer/></div>;
}
