import Image from "next/image";

const services = [
  {
    id: "real-estate",
    title: "Real Estate",
    description:
      "Professional real estate services in Islamabad and Rawalpindi for residential and commercial property requirements.",
  },
  {
    id: "construction",
    title: "Construction",
    description:
      "Construction solutions focused on quality, functionality and long-term value for residential and commercial developments.",
  },
  {
    id: "development",
    title: "Development Projects",
    description:
      "Property development solutions designed to support modern living and sustainable business growth.",
  },
  {
    id: "sale-purchase",
    title: "Property Sale & Purchase",
    description:
      "Personalized assistance for buyers and sellers seeking suitable residential and commercial properties.",
  },
  {
    id: "rental",
    title: "Property Rental Services",
    description:
      "Rental assistance for property owners, tenants and businesses across Islamabad and Rawalpindi.",
  },
  {
    id: "e-commerce",
    title: "E-Commerce",
    description:
      "Modern digital commerce and business solutions designed to support evolving market requirements.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#171717]">

      <div className="bg-[#0b0b0b] border-b border-[#d4af37]/40 px-5 py-3 text-sm text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2">
          <a href="tel:+92515426606" className="hover:text-[#d4af37]">
            +92 51 5426606
          </a>
          <span>Bahria Town Phase 7, Rawalpindi</span>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-[#121110] text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-2">
          <a href="#home">
            <Image
              src="/logo.jpg"
              alt="Meer Sons Group of Companies Pvt Ltd"
              width={1448}
              height={1086}
              className="h-28 w-40 object-contain"
              priority
            />
          </a>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
            <a className="hover:text-[#d4af37]" href="#home">
              Home
            </a>
            <a className="hover:text-[#d4af37]" href="#about">
              About Us
            </a>
            <a className="hover:text-[#d4af37]" href="#real-estate">
              Real Estate
            </a>
            <a className="hover:text-[#d4af37]" href="#construction">
              Construction
            </a>
            <a className="hover:text-[#d4af37]" href="#services">
              Our Services
            </a>
            <a className="hover:text-[#d4af37]" href="#e-commerce">
              E-Commerce
            </a>
            <a
              href="#contact"
              className="rounded-sm bg-[#d4af37] px-5 py-3 text-black"
            >
              Contact Us
            </a>
          </nav>
        </div>
      </header>

      <section
        id="home"
        className="flex min-h-[620px] scroll-mt-40 items-center bg-cover bg-center px-6 py-20 text-white"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(0,0,0,.92), rgba(0,0,0,.30)), url('https://images.unsplash.com/photo-1778166166419-792a411e197c?auto=format&fit=crop&w=2000&q=85')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-5 font-semibold tracking-widest text-[#eac568]">
            MEER SONS GROUP OF COMPANIES — EST. 2017
          </p>

          <h1 className="max-w-5xl text-4xl font-bold leading-tight md:text-7xl">
            Building Your Future.
            <span className="block text-[#eac568]">
              Creating Lasting Value.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-200">
            Professional real estate, construction, property
            development and e-commerce solutions in Islamabad
            and Rawalpindi.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#services"
              className="rounded-sm bg-[#d4af37] px-7 py-4 font-bold text-black hover:bg-[#edcc75]"
            >
              Explore Our Services
            </a>

            <a
              href="#contact"
              className="rounded-sm border border-white px-7 py-4 font-bold hover:bg-white hover:text-black"
            >
              Contact Our Team
            </a>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="scroll-mt-40 bg-[#f7f7f7] px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold md:text-5xl">
              Our Core Business Services
            </h2>
            <div className="mx-auto mt-5 h-1 w-20 bg-[#d4af37]" />

            <p className="mx-auto mt-6 max-w-2xl text-gray-600">
              Integrated property, construction and business
              solutions for individuals, investors and organizations.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                id={service.id}
                key={service.id}
                className="scroll-mt-40 border-t-4 border-[#d4af37] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="text-2xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-4 leading-relaxed text-gray-600">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="mt-6 inline-block font-semibold text-[#916b15]"
                >
                  Get Consultation →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="scroll-mt-40 px-6 py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <p className="mb-4 font-bold tracking-widest text-[#916b15]">
              ABOUT OUR COMPANY
            </p>

            <h2 className="text-3xl font-bold leading-tight md:text-5xl">
              Your Partner in Property,
              Development & Business Growth
            </h2>

            <div className="mt-5 h-1 w-20 bg-[#d4af37]" />

            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              Established in 2017, Meer Sons Group of Companies
              Pvt. Ltd. offers diversified solutions across real
              estate, construction, property development and
              e-commerce.
            </p>

            <p className="mt-4 leading-relaxed text-gray-600">
              We focus on professional service, responsible
              business practices, quality and long-term client
              relationships.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-block rounded-sm bg-[#121110] px-7 py-4 font-bold text-white"
            >
              Connect With Us
            </a>
          </div>

          <div className="overflow-hidden rounded-lg bg-[#121110] shadow-xl">

            <video
              controls
              playsInline
              preload="metadata"
              poster="/logo.jpg"
              className="hidden aspect-video w-full object-contain md:block"
              src="/brand-landscape.mp4"
            />

            <video
              controls
              playsInline
              preload="metadata"
              poster="/logo.jpg"
              className="mx-auto aspect-[9/16] max-h-[550px] w-full object-contain md:hidden"
              src="/brand-vertical.mp4"
            />

          </div>
        </div>
      </section>

      <section className="bg-[#121110] px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-bold md:text-4xl">
            Why Choose Meer Sons Group?
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 bg-[#d4af37]" />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Established in 2017",
              "Diversified Business Services",
              "Client-Focused Approach",
              "Commitment to Quality",
            ].map((value) => (
              <div
                key={value}
                className="border border-[#d4af37]/40 p-7 text-center"
              >
                <h3 className="font-semibold text-[#eac568]">
                  {value}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-40 bg-[#f5f3ee] px-6 py-20 text-center"
      >
        <h2 className="text-3xl font-bold md:text-5xl">
          Let's Build Your Future Together
        </h2>

        <p className="mt-5 text-lg text-gray-600">
          Connect with our team for real estate, construction
          and business service inquiries.
        </p>

        <a
          href="tel:+92515426606"
          className="mt-8 inline-block rounded-sm bg-[#d4af37] px-8 py-4 font-bold text-black"
        >
          Call Now: +92 51 5426606
        </a>
      </section>

      <footer className="bg-[#0b0b0b] px-6 py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

          <div>
            <Image
              src="/logo.jpg"
              alt="Meer Sons Group of Companies"
              width={1448}
              height={1086}
              className="w-44"
            />
            <p className="mt-3 text-sm text-gray-400">
              Real Estate, Construction, Development
              & E-Commerce Solutions.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-xl font-bold text-[#d4af37]">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-gray-300">
              <a href="#home">Home</a>
              <a href="#about">About Us</a>
              <a href="#services">Our Services</a>
              <a href="#contact">Contact Us</a>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-xl font-bold text-[#d4af37]">
              Contact Information
            </h3>

            <p className="leading-relaxed text-gray-300">
              Bahria Town Phase 7, Rawalpindi, Pakistan
            </p>

            <a
              href="tel:+92515426606"
              className="mt-4 block text-[#eac568]"
            >
              +92 51 5426606
            </a>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-gray-800 pt-6 text-center text-sm text-gray-400">
          © 2026 Meer Sons Group of Companies
          Pvt. Ltd. All Rights Reserved.
        </div>
      </footer>

    </main>
  );
}