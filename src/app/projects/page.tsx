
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
      <section className="bg-[#121110] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-5xl font-bold md:text-6xl">Our Project Areas</h1>
          <p className="mt-5 max-w-2xl text-lg text-gray-300">
            Property development and real estate information across the twin cities.
          </p>
        </div>
      </section>
      <ProjectCards showInformationNotice />
      <Footer />
    </div>
  );
}
