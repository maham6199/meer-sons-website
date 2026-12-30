import ProjectPhoto from "./project-photo";
import Link from "next/link";
import { projects } from "./project-data";

export function ProjectCards({ showInformationNotice = false }: { showInformationNotice?: boolean }) {
  return <section id="projects" className="meer-project-section">
    <div className="meer-container meer-section">
      <div className="meer-section-heading" data-reveal=""><div><div className="meer-rule"/><h2>Explore property projects</h2><p>Property locations and project information across Islamabad and Rawalpindi.</p></div>{!showInformationNotice && <Link href="/projects" className="meer-inline-link">View all projects <span aria-hidden="true">↗</span></Link>}</div>
      <div className="meer-project-grid">
        {projects.map((project, index) => <article key={project.slug} data-reveal="" className="meer-project-card">
          <Link href={"/projects/" + project.slug} aria-label={"Read about " + project.name} className="meer-project-image">
            <ProjectPhoto slug={project.slug} name={project.name} fallback={project.image} featured={index === 0} />
          </Link>
          <div className="meer-project-copy"><p className="meer-location">{project.location}</p><h3>{project.name}</h3><p className="meer-project-desc">{project.restricted ? "Public project information only. Current final approval requires verification; no bookings are offered." : project.description}</p><Link href={"/projects/" + project.slug} className="meer-project-link">View details <span aria-hidden="true">↗</span></Link></div>
        </article>)}
      </div>
      {showInformationNotice && <aside className="meer-notice" data-reveal=""><div><h3>Faisal Town Phase 2 — Public Information</h3><p>Current final approval has not been verified. No bookings are offered through this website.</p></div><Link href="/projects/faisal-town-phase-2" className="meer-inline-link">Read project status</Link></aside>}
    </div>
  </section>;
}
