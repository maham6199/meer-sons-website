import ContentPage from "../content-page";

export const metadata = {
  "title": "Real Estate | Meer Sons Group of Companies",
  "description": "Discover property solutions designed around your residential and commercial requirements.",
  "alternates": {
    "canonical": "https://meersonsgroupofcompanies.com/real-estate"
  }
};

export default function Page() {
  return <ContentPage data={{
  "title": "Real Estate",
  "heading": "Real Estate Services in Islamabad & Rawalpindi",
  "intro": "Discover property solutions designed around your residential and commercial requirements.",
  "sections": [
    {
      "title": "Residential Properties",
      "text": "Explore property options that match your location, budget and lifestyle requirements."
    },
    {
      "title": "Commercial Properties",
      "text": "Discuss suitable commercial spaces and property opportunities for your business."
    },
    {
      "title": "Property Consultation",
      "text": "Our approach focuses on understanding your requirements and supporting informed property decisions."
    },
    {
      "title": "Sale, Purchase & Rental",
      "text": "Connect with our team for assistance across buying, selling and rental requirements."
    }
  ],
  "services": true
}} />;
}
