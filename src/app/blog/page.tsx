import ContentPage from "../content-page";

export const metadata = {
  "title": "Blog | Meer Sons Group of Companies",
  "description": "Explore practical information about property, construction and business development.",
  "alternates": {
    "canonical": "https://meersonsgroupofcompanies.com/blog"
  }
};

export default function Page() {
  return <ContentPage data={{
  "title": "Blog",
  "heading": "Property & Business Insights",
  "intro": "Explore practical information about property, construction and business development.",
  "sections": [
    {
      "title": "What to Consider Before Buying Property",
      "text": "Start by defining your location preferences, budget, intended use and space requirements. Visit the property and ask questions about access, condition and available documentation."
    },
    {
      "title": "Planning Your Construction Project",
      "text": "A well-defined project scope helps align expectations. Discuss your requirements, design preferences, material selections and communication process before work begins."
    },
    {
      "title": "Choosing a Rental Property",
      "text": "Consider location, accessibility, space, condition and the proposed rental terms. Visit the property and clarify your responsibilities before proceeding."
    }
  ]
}} />;
}
