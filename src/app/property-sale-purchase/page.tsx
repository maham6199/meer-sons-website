import ContentPage from "../content-page";

export const metadata = {
  "title": "Property Sale & Purchase | Meer Sons Group of Companies",
  "description": "Personalized support for residential and commercial property transactions.",
  "alternates": {
    "canonical": "https://meersonsgroupofcompanies.com/property-sale-purchase"
  }
};

export default function Page() {
  return <ContentPage data={{
  "title": "Property Sale & Purchase",
  "heading": "Property Buying & Selling Services",
  "intro": "Personalized support for residential and commercial property transactions.",
  "sections": [
    {
      "title": "For Buyers",
      "text": "Discuss your preferred locations, property type and budget with our team."
    },
    {
      "title": "For Sellers",
      "text": "Connect with us to discuss your property and selling requirements."
    },
    {
      "title": "Property Search",
      "text": "Explore suitable options based on your individual requirements."
    },
    {
      "title": "Professional Assistance",
      "text": "Our team focuses on clear communication throughout the property search and transaction process."
    }
  ],
  "services": true
}} />;
}
