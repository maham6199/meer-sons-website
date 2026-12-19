import { Leadership } from "./leadership";
import { Tribute } from "./tribute";

import Link from "next/link";
import { Header, Footer, serviceLinks } from "./site-chrome";

type PageData = {
  title: string;
  heading: string;
  intro: string;
  sections: { title: string; text: string }[];
  video?: boolean;
  services?: boolean;
  leadership?: boolean;
};

export default function ContentPage({ data }: { data: PageData }) {
  return (
    <div className="min-h-screen bg-white text-[#171717]">
      <Header />

      <section className="bg-[#121110] bg-gradient-to-br from-[#121110] via-[#252019] to-[#382d17] px-6 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-sm text-[#eac568]">
            <Link href="/">Home</Link> / {data.title}
          </p>
          <h1 className="text-4xl font-bold md:text-6xl">{data.heading}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-300">{data.intro}</p>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-7 md:grid-cols-2">
          {data.sections.map(section => (
            <article key={section.title} className="border-t-4 border-[#d4af37] bg-[#f7f7f7] p-8 shadow-sm">
              <h2 className="text-2xl font-bold">{section.title}</h2>
              <p className="mt-5 leading-relaxed text-gray-600">{section.text}</p>
            </article>
          ))}
        </div>

        {data.video && (
          <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-lg bg-black">
            <video controls playsInline preload="metadata" poster="/logo.jpg" src="/brand-landscape.mp4" className="hidden w-full md:block" />
            <video controls playsInline preload="metadata" poster="/logo.jpg" src="/brand-vertical.mp4" className="mx-auto max-h-[550px] w-full md:hidden" />
          </div>
        )}

        {data.services && (
          <section className="mt-16">
            <h2 className="mb-8 text-3xl font-bold">Explore Our Services</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {serviceLinks.map(item => (
                <Link key={item.href} href={item.href} className="border border-gray-200 p-6 font-bold hover:border-[#d4af37] hover:text-[#916b15]">
                  {item.label} →
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      {data.leadership && <><Leadership /><Tribute /></>}

      <section className="bg-[#f5f3ee] px-6 py-16 text-center">
        <h2 className="text-3xl font-bold">Connect With Our Team</h2>
        <p className="mt-4 text-gray-600">Discuss your property, construction or business requirements with us.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <a href="tel:+92515426606" className="bg-[#d4af37] px-7 py-4 font-bold text-black">Call Now</a>
          <Link href="/contact" className="bg-black px-7 py-4 font-bold text-white">Contact Us</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
