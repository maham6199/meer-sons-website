import ContentPage from "../content-page";


export const metadata = {
  "title": "About Us | Meer Sons Group of Companies",
  "description": "Established in 2017, Meer Sons Group of Companies brings together real estate, construction, development and e-commerce services.",
  "alternates": {
    "canonical": "https://meersonsgroupofcompanies.com/about"
  }
};

export default function Page() {
  return <ContentPage data={{
  "title": "About Us",
  "heading": "About Meer Sons Group of Companies",
  "intro": "Established in 2017, Meer Sons Group of Companies brings together real estate, construction, development and e-commerce services.",
  "sections": [
    {
      "title": "Who We Are",
      "text": "We are a diversified group focused on supporting residential, commercial and business requirements in Islamabad and Rawalpindi."
    },
    {
      "title": "Our Vision",
      "text": "To create lasting value through responsible development, professional services and innovative business solutions."
    },
    {
      "title": "Our Mission",
      "text": "To understand client requirements and deliver dependable solutions with integrity, quality and professionalism."
    },
    {
      "title": "Our Core Values",
      "text": "Integrity, transparency, commitment, quality and client satisfaction are central to our approach."
    }
  ],
  "video": true,
  "leadership": true
}} />;
}
