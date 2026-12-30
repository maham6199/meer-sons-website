import Image from "next/image";
import Link from "next/link";
import { PURELINE_STORE_URL } from "../pureline-store";
import ContentPage from "../content-page";

export const metadata = {
  "title": "E-Commerce | Meer Sons Group of Companies",
  "description": "Supporting modern business opportunities through digital commerce.",
  "alternates": {
    "canonical": "https://meersonsgroupofcompanies.com/e-commerce"
  }
};

export default function Page() {
  return <ContentPage data={{
  "title": "E-Commerce",
  "heading": "Digital Commerce & Business Solutions",
  "intro": "Supporting modern business opportunities through digital commerce.",
  "sections": [
    {
      "title": "Digital Commerce",
      "text": "Explore business opportunities aligned with the evolving online marketplace."
    },
    {
      "title": "Business Development",
      "text": "Discuss your digital commerce requirements and business objectives."
    },
    {
      "title": "Customer-Focused Solutions",
      "text": "Focus on business solutions that respond to customer and market requirements."
    },
    {
      "title": "Business Inquiries",
      "text": "Connect with Meer Sons Group to learn more about our e-commerce activities."
    }
  ]
}}>
    <section className="meer-container meer-content-section meer-pureline">
      <Image src="/pureline/banner.webp" alt="Pureline Solutions — Shop Smart. Live Healthy." width={1600} height={600} unoptimized className="meer-pureline-banner" />
      <div className="meer-pureline-copy">
        <Image src="/pureline/logo.webp" alt="Pureline Solutions logo" width={600} height={600} unoptimized className="meer-pureline-logo" />
        <div><div className="meer-rule"/><h2>Pureline Solutions</h2><p className="meer-pureline-brand">by MSG Companies (Pvt Ltd)</p><p>Shop Smart. Live Healthy. Explore herbal products, health products, wellness essentials and natural care.</p>
          {PURELINE_STORE_URL ? <a href={PURELINE_STORE_URL} target="_blank" rel="noopener noreferrer" className="meer-button meer-button-green">Shop Now ↗</a> : <Link href="/contact?service=E-Commerce&intent=Pureline%20Solutions#inquiry" className="meer-button meer-button-green">Ask about Pureline store ↗</Link>}
        </div>
      </div>
    </section>
  </ContentPage>;
}
