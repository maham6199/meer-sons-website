import ContentPage from "../content-page";

export const metadata = {
  "title": "Property Rental | Meer Sons Group of Companies",
  "description": "Property rental assistance for tenants, owners and businesses.",
  "alternates": {
    "canonical": "https://meersonsgroupofcompanies.com/property-rental"
  }
};

export default function Page() {
  return <ContentPage data={{
  "title": "Property Rental",
  "heading": "Residential & Commercial Rental Services",
  "intro": "Property rental assistance for tenants, owners and businesses.",
  "sections": [
    {
      "title": "Residential Rentals",
      "text": "Search for rental spaces suitable for your lifestyle and location preferences."
    },
    {
      "title": "Commercial Rentals",
      "text": "Discuss offices, shops and other commercial rental requirements."
    },
    {
      "title": "For Property Owners",
      "text": "Contact our team to discuss your available rental property."
    },
    {
      "title": "For Tenants",
      "text": "Share your location, space and budget requirements for rental assistance."
    }
  ],
  "services": true
}} />;
}
