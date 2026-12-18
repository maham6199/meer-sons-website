import Link from "next/link";
import { Header, Footer } from "../../site-chrome";
import { projects } from "../../project-data";

export const metadata = {"title": "Faisal Town Phase 2 | Meer Sons Group of Companies", "description": "RDA issued an enforcement notice concerning advertising of this scheme in February 2024. Current approval must be independently confirmed."};
const project = projects[2];

export default function ProjectDetail() {
  return (
    <div>
      <Header />
      <section className="bg-[#121110] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <Link href="/projects" className="text-[#eac568]">All Projects</Link>
          <h1 className="mt-5 text-4xl font-bold md:text-6xl">{project.name}</h1>
          <p className="mt-5 text-lg">{project.location}</p>
        </div>
      </section>
      <main className="mx-auto max-w-6xl px-6 py-16">
        {!project.restricted && (
          <div className="mx-auto max-w-xl">
            <div role="img" aria-label="Illustrative architectural image" className="aspect-square rounded-lg bg-no-repeat"
              style={{backgroundImage:"url('/project-visuals.png')",backgroundSize:"300% 200%",backgroundPosition:project.position}} />
            <p className="mt-2 text-sm text-gray-600">Illustrative image, not an actual project photograph.</p>
          </div>
        )}
        <h2 className="mt-10 text-3xl font-bold">Project Overview</h2>
        <p className="mt-5 text-lg leading-relaxed text-gray-600">{project.description}</p>
        <h2 className="mt-10 text-2xl font-bold">Approval & Verification</h2>
        <p className="mt-4 border-l-4 border-[#d4af37] bg-gray-100 p-6">{project.status}</p>
        <a href={project.source} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block font-semibold text-[#916b15] underline">
          View reference information
        </a>
        {!project.restricted && (
          <p className="mt-8 text-gray-600">Specific prices, property availability and documents must be confirmed for the relevant property.</p>
        )}
      </main>
      <Footer />
    </div>
  );
}
