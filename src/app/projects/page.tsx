import PageHero from "../page-hero";

import { Header, Footer } from "../site-chrome";
import { ProjectCards } from "../project-cards";

export const metadata = {
  title: "Property Projects | Meer Sons Group of Companies",
  description: "Explore property projects and locations in Islamabad and Rawalpindi, with relevant verification information."
};

export default function ProjectsPage() {
  return (
    <div>
      <Header />
      <PageHero title={"Projects"} heading={"Our Project Areas"} intro={"Property development and real estate information across the twin cities."} visual="development" />
      <ProjectCards showInformationNotice />
      <Footer />
    </div>
  );
}
