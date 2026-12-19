import Link from "next/link";
import { projects } from "./project-data";

export function ProjectCards({ showInformationNotice = false }: { showInformationNotice?: boolean }) {
  return (
    <section className="bg-[#f7f6f2] px-6 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold md:text-5xl">Explore Property Projects & Areas</h2>
        <div className="mx-auto mt-5 h-1 w-20 bg-[#d4af37]" />
        <p className="mx-auto mt-5 max-w-3xl text-center text-gray-600">
          Discover property locations across Islamabad and Rawalpindi, with project information and relevant verification details.
        </p>
        <p className="mt-8 text-center text-xs text-gray-600">Gallery images are architectural illustrations, not photographs of the named developments.</p>
        <div className="mt-4 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {projects.filter(project => !project.restricted).map(project => (
            <article key={project.slug} className="group flex flex-col overflow-hidden rounded-xl border border-black/5 bg-white shadow-sm transition hover:shadow-xl">
              <div className="aspect-square overflow-hidden bg-no-repeat"
                role="img" aria-label="Illustrative architectural visual, not actual project photography"
                style={{backgroundImage:"url('/project-visuals.png')", backgroundSize:"300% 200%", backgroundPosition:project.position}} />
              <div className="flex flex-1 flex-col border-t-4 border-[#d4af37] p-6">
                <p className="text-sm font-semibold text-[#916b15]">{project.location}</p>
                <h3 className="mt-3 text-2xl font-bold">{project.name}</h3>
                <p className="mb-6 mt-4 leading-relaxed text-gray-600">{project.description}</p>
                <Link href={"/projects/" + project.slug} className="mt-auto block rounded bg-[#121110] px-5 py-3 text-center font-semibold text-white hover:bg-[#916b15]">
                  View Details
                </Link>
              </div>
            </article>
          ))}
        </div>
        {showInformationNotice && (
          <aside className="mt-12 rounded-lg border border-[#d4af37]/40 bg-white p-6 md:flex md:items-center md:justify-between">
            <div>
              <h3 className="font-bold text-[#171717]">Faisal Town Phase 2 — Public Information</h3>
              <p className="mt-2 text-sm text-gray-600">Current final approval has not been verified. No bookings are offered through this website.</p>
            </div>
            <Link href="/projects/faisal-town-phase-2" className="mt-4 inline-block shrink-0 font-semibold text-[#916b15] underline md:mt-0">Read project status</Link>
          </aside>
        )}
      </div>
    </section>
  );
}
