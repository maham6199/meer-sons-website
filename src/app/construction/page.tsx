import ContentPage from "../content-page";

export const metadata = {
  "title": "Construction | Meer Sons Group of Companies",
  "description": "Construction solutions focused on quality, functionality and long-term value.",
  "alternates": {
    "canonical": "https://meersonsgroupofcompanies.com/construction"
  }
};

export default function Page() {
  return <ContentPage data={{
  "title": "Construction",
  "heading": "Professional Construction Services",
  "intro": "Construction solutions focused on quality, functionality and long-term value.",
  "sections": [
    {
      "title": "Residential Construction",
      "text": "Discuss construction requirements for homes and residential spaces."
    },
    {
      "title": "Commercial Construction",
      "text": "Explore construction solutions tailored to commercial property requirements."
    },
    {
      "title": "Project Planning",
      "text": "Define your project objectives, scope and requirements before construction begins."
    },
    {
      "title": "Quality & Coordination",
      "text": "We prioritize responsible execution, communication and attention to project requirements."
    }
  ],
  "services": true
}} />;
}
