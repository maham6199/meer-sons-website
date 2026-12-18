import ContentPage from "../content-page";

export const metadata = {
  "title": "Our Services | Meer Sons Group of Companies",
  "description": "Explore our diversified property, construction, development and e-commerce services.",
  "alternates": {
    "canonical": "https://meersonsgroupofcompanies.com/services"
  }
};

export default function Page() {
  return <ContentPage data={{
  "title": "Our Services",
  "heading": "Integrated Business Solutions",
  "intro": "Explore our diversified property, construction, development and e-commerce services.",
  "sections": [
    {
      "title": "Property & Real Estate",
      "text": "Professional assistance for property search, sale, purchase and rental requirements."
    },
    {
      "title": "Construction & Development",
      "text": "Practical construction and development solutions aligned with client needs."
    },
    {
      "title": "E-Commerce",
      "text": "Digital commerce and business solutions for evolving market requirements."
    }
  ],
  "services": true
}} />;
}
