import Link from "next/link";
import { Header, Footer } from "./site-chrome";
import type { Project } from "./project-data";

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <div className="min-h-screen bg-white text-[#171717]">
      <Header />
      <section className="bg-gradient-to-br from-[#121110] via-[#211c14] to-[#382d17] px-6 py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm text-[#eac568]"><Link href="/">Home</Link> / <Link href="/projects">Projects</Link></p>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold md:text-6xl">{project.name}</h1>
          <p className="mt-5 text-lg text-[#eac568]">{project.location}</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-gray-300">{project.description}</p>
        </div>
      </section>
      <main className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <article className="min-w-0 space-y-10">
          {!project.restricted && (
            <figure className="max-w-lg overflow-hidden rounded-xl border border-gray-200">
              <div role="img" aria-label="Architectural illustration, not actual project photograph" className="aspect-square bg-no-repeat"
                style={{backgroundImage:"url('/project-visuals.png')", backgroundSize:"300% 200%", backgroundPosition:project.position}} />
              <figcaption className="bg-gray-50 px-4 py-3 text-xs text-gray-600">Architectural illustration, not an actual project photograph.</figcaption>
            </figure>
          )}
          <section>
            <h2 className="text-3xl font-bold">Project Overview</h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-700">{project.description}</p>
            <dl className="mt-6 grid gap-5 rounded-lg bg-[#f7f6f2] p-6 sm:grid-cols-2">
              <div><dt className="text-sm font-bold text-[#916b15]">Developer / Project Information</dt><dd className="mt-2 leading-relaxed">{project.developer}</dd></div>
              <div><dt className="text-sm font-bold text-[#916b15]">Location & Accessibility</dt><dd className="mt-2 leading-relaxed">{project.access}</dd></div>
            </dl>
          </section>
          <section id="approval">
            <h2 className="text-3xl font-bold">NOC & Approval Status</h2>
            <p className="mt-4 border-l-4 border-[#d4af37] bg-[#f7f6f2] p-5 leading-relaxed">{project.status}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-[#916b15]">
              <a href={project.source} target="_blank" rel="noopener noreferrer" className="underline">Verification reference</a>
              {project.projectSource !== project.source && <a href={project.projectSource} target="_blank" rel="noopener noreferrer" className="underline">{project.restricted ? "Earlier regulatory notice" : "Project information"}</a>}
            </div>
            <p className="mt-3 text-xs text-gray-600">Research reviewed 19 December 2026. Confirm the latest documents directly before a transaction.</p>
          </section>
          {!project.restricted && (
            <>
              <section>
                <h2 className="text-3xl font-bold">Property Types & Sizes</h2>
                <p className="mt-4 leading-relaxed text-gray-700">{project.sizeInfo}</p>
              </section>
              <section>
                <h2 className="text-3xl font-bold">Project Highlights</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {project.features.map(feature => <li key={feature} className="rounded border border-[#d4af37]/25 bg-[#f7f6f2] p-4 font-medium">{feature}</li>)}
                </ul>
              </section>
              <section>
                <h2 className="text-3xl font-bold">Market Rates & Payment Plans</h2>
                <p className="mt-4 leading-relaxed text-gray-700">{project.market}</p>
                <div className="mt-4 flex flex-col gap-2">
                  {project.priceSources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#916b15] underline">{source.label}</a>)}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-gray-600">Payment plans, availability, fees and transaction conditions must be checked for the individual property. Published examples may change or expire.</p>
              </section>
              <section>
                <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
                {[
                  ["What assistance does Meer Sons provide?", "Meer Sons provides real estate consultation and property sale, purchase and rental services. Project information is not a claim of ownership, development or authorized dealership."],
                  ["Are the prices confirmed offers?", "No. Public market examples are informational. Confirm the exact property, availability and quotation separately."],
                  ["How can I verify a property?", "Request the latest relevant approval documents, approved layout, title or allotment records, and transfer details from the developer and competent authority."]
                ].map(([question, answer]) => (
                  <details key={question} className="mt-4 rounded border border-gray-200 p-5">
                    <summary className="cursor-pointer font-bold">{question}</summary>
                    <p className="mt-3 leading-relaxed text-gray-600">{answer}</p>
                  </details>
                ))}
              </section>
            </>
          )}
        </article>
        <aside className="h-fit rounded-xl border border-[#d4af37]/30 bg-[#121110] p-7 text-white">
          {project.restricted ? (
            <>
              <h2 className="text-2xl font-bold text-[#eac568]">Public Status Information</h2>
              <p className="mt-4 leading-relaxed text-gray-300">No booking or sale is offered for this scheme on this website. Use the authority references to verify the current regulatory status.</p>
              <Link href="/projects" className="mt-6 inline-block text-[#eac568] underline">Back to project information</Link>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold">Property Consultation</h2>
              <p className="mt-4 leading-relaxed text-gray-300">Discuss your requirements with Meer Sons. Confirm project and property-specific documents before proceeding.</p>
              <a href="tel:+92515426606" className="mt-6 block rounded bg-[#d4af37] px-5 py-3 text-center font-bold text-black">Call Our Office</a>
              <a href={"https://wa.me/923452519696?text=" + encodeURIComponent("Hello, I would like information about " + project.name + ".")} target="_blank" rel="noopener noreferrer" className="mt-3 block rounded border border-[#d4af37] px-5 py-3 text-center font-bold text-[#eac568]">WhatsApp Inquiry</a>
              <Link href="/contact" className="mt-4 block text-center text-sm text-gray-300 underline">Contact Us</Link>
            </>
          )}
        </aside>
      </main>
      <Footer />
    </div>
  );
}
