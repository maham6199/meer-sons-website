import PageHero from "./page-hero";
import Link from "next/link";
import { Header, Footer } from "./site-chrome";
import type { Project } from "./project-data";

const tabs = [["overview","Overview"],["approval","Approval"],["types","Types & Sizes"],["highlights","Highlights"],["rates","Rates & Plans"],["faqs","FAQs"]];

export default function ProjectDetail({ project }: { project: Project }) {
  return <div className="meer-page">
    <Header />
    <main>
      <PageHero title={project.name} heading={project.name} intro={project.description} location={project.location} visual="development" projectImage={project.image} projectSlug={project.slug} parent={{href:"/projects",label:"Projects"}} />
      <div className="meer-project-facts"><div className="meer-container">
        {[["Location",project.location],["Property types",project.types],["Developer",project.developer],["Sizes",project.sizes]].map(([label,value])=><div key={label}><small>{label}</small><strong>{value}</strong></div>)}
      </div></div>
      <nav className="meer-project-tabs" aria-label="Project sections"><div className="meer-container">{tabs.map(([id,label])=><a href={"#"+id} key={id}>{label}</a>)}</div></nav>
      <div className="meer-container meer-project-detail-main meer-detail-grid">
        <article className="meer-detail-content">
          {project.restricted && <div className="meer-regulatory"><strong>Public information only</strong><p>Current final approval has not been independently verified. No bookings or sales are offered for this scheme on this website.</p></div>}
          <section id="overview"><div className="meer-rule"/><h2>Project Overview</h2><p>{project.description}</p><div className="meer-detail-pair"><div><h3>Developer</h3><p>{project.developer}</p></div><div><h3>Location & Accessibility</h3><p>{project.access}</p></div></div></section>
          <section id="approval"><h2>NOC & Approval Status</h2><div className="meer-regulatory"><p>{project.status}</p><p>{project.verification}</p></div><div className="meer-source-links"><a href={project.source} target="_blank" rel="noopener noreferrer">Verification reference ↗</a>{project.projectSource!==project.source && <a href={project.projectSource} target="_blank" rel="noopener noreferrer">{project.restricted ? "Earlier regulatory notice" : "Project information"} ↗</a>}</div></section>
          <section id="types"><h2>Property Types & Sizes</h2><p>{project.propertyTypes}</p>{project.prices.length>0 && <ul className="meer-size-list">{project.prices.map(r=><li key={r.label}>{r.label}</li>)}</ul>}</section>
          <section id="highlights"><h2>Project Highlights</h2><div className="meer-detail-pair">{project.features.map(f=><div key={f.label}><h3>{f.label}</h3><p>{f.text}</p></div>)}</div></section>
          <section id="rates"><h2>Market Rates & Payment Plans</h2>{project.market && <p>{project.market}</p>}{project.prices.length>0 && <dl className="meer-price-list">{project.prices.map(r=><div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}</dl>}{project.payment && <p><strong>Payment Plan:</strong> {project.payment}</p>}<p className="meer-qualification">Indicative figures and plans supplied by the client are not independently verified or binding quotations. Confirm current availability, costs, approvals and terms directly before any transaction.{project.restricted && " No booking or sale is offered here."}</p></section>
          <section id="faqs"><h2>Frequently Asked Questions</h2>{[
            ["Are the prices confirmed offers?","No. The indicative figures are for information only; current prices and availability require confirmation."],
            ["How do I verify approvals?","Request current NOC, approved layout, ownership or allotment documents and transfer details from the competent authority."],
            ["What assistance does Meer Sons provide?",project.restricted ? "This page is informational only. Meer Sons does not offer bookings or sales for this scheme here." : "Meer Sons provides real estate consultation, sale, purchase and rental services. This page does not claim ownership or development of the project."]
          ].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
        </article>
        <aside className="meer-detail-consultation"><div className="meer-rule"/><h2>{project.restricted ? "Public Status Information" : "Property Consultation"}</h2><p>{project.restricted ? "Verify current approval and documents with the relevant authority." : "Discuss your requirements with Meer Sons. Confirm project and property-specific documents before proceeding."}</p>{project.restricted ? <Link href="/projects" className="meer-button meer-button-outline">Back to projects</Link> : <><a href="tel:+92515426606" className="meer-button meer-button-gold">Call our office</a><a href={"https://wa.me/923452519696?text="+encodeURIComponent("Hello, I would like information about "+project.name+".")} target="_blank" rel="noopener noreferrer" className="meer-button meer-button-green">WhatsApp inquiry</a><Link href={"/contact?area="+encodeURIComponent(project.name)+"#inquiry"} className="meer-button meer-button-outline">Contact us</Link></>}</aside>
      </div>
    </main>
    <Footer />
  </div>;
}
