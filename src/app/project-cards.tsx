
import Link from "next/link";
import { projects } from "./project-data";

export function ProjectCards() {
  return (
    <section className="bg-[#f7f7f7] px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-4xl font-bold md:text-5xl">
          Property Projects & Locations
        </h2>
        <div className="mx-auto mt-5 h-1 w-20 bg-[#d4af37]" />
        <p className="mx-auto mt-5 max-w-3xl text-center text-gray-600">
          Explore property areas and project information across Islamabad and Rawalpindi.
        </p>
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(project => (
            <article key={project.slug} className="flex flex-col overflow-hidden rounded-lg bg-white shadow-lg">
              {project.restricted ? (
                <div className="flex aspect-square items-center justify-center bg-[#eeeae1] p-8 text-center">
                  <p className="text-xl font-bold text-[#916b15]">Regulatory Status Notice</p>
                </div>
              ) : (
                <>
                  <div
                    className="aspect-square bg-no-repeat"
                    role="img"
                    aria-label="Illustrative architectural image, not an actual project photograph"
                    style={{
                      backgroundImage: "url('/project-visuals.png')",
                      backgroundSize: "300% 200%",
                      backgroundPosition: project.position
                    }}
                  />
                  <p className="bg-gray-100 px-5 py-2 text-xs text-gray-600">
                    Illustrative image — not an actual project photograph
                  </p>
                </>
              )}
              <div className="flex flex-1 flex-col border-t-4 border-[#d4af37] p-6">
                <p className="text-sm font-semibold text-[#916b15]">{project.location}</p>
                <h3 className="mt-3 text-2xl font-bold">{project.name}</h3>
                <p className="mt-4 leading-relaxed text-gray-600">{project.description}</p>
                <p className="mt-4 text-sm font-semibold text-gray-700">{project.status}</p>
                <Link href={"/projects/" + project.slug}
                  className="mt-6 inline-block bg-[#121110] px-5 py-3 text-center font-semibold text-white hover:bg-[#916b15]">
                  {project.restricted ? "Read Status Notice" : "View Details"}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
