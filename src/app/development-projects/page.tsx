import ContentPage from "../content-page";

export const metadata = {
  "title": "Development Projects | Meer Sons Group of Companies",
  "description": "Development services designed to support modern living and business requirements.",
  "alternates": {
    "canonical": "https://meersonsgroupofcompanies.com/development-projects"
  }
};

export default function Page() {
  return <ContentPage data={{
  "title": "Development Projects",
  "heading": "Property Development Solutions",
  "intro": "Development services designed to support modern living and business requirements.",
  "sections": [
    {
      "title": "Development Planning",
      "text": "Understand project objectives, site requirements and development priorities."
    },
    {
      "title": "Residential Development",
      "text": "Discuss development solutions for residential property requirements."
    },
    {
      "title": "Commercial Development",
      "text": "Explore development requirements for commercial and business spaces."
    },
    {
      "title": "Project Consultation",
      "text": "Contact our team to discuss the scope and requirements of your proposed development."
    }
  ],
  "services": true
}} />;
}
