
import { Header, Footer } from "../site-chrome";
import InquiryForm from "./inquiry-form";

export const metadata = {
  title: "Contact Us | Meer Sons Group of Companies",
  description: "Contact Meer Sons Group in Bahria Town Phase 7, Rawalpindi, for property, construction and business inquiries."
};

export default function ContactPage() {
  return (
    <div>
      <Header />
      <section className="bg-[#121110] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-5xl font-bold">Contact Us</h1>
          <p className="mt-5 text-lg text-gray-300">Let us discuss your property and business requirements.</p>
        </div>
      </section>
      <main className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">Get in Touch</h2>
          <p className="mt-6 font-bold text-[#916b15]">HEAD OFFICE</p>
          <p className="mt-3 leading-relaxed text-gray-600">
            Office No. 13, 1st Floor, Plaza No. 6, Bahria Expressway,
            Wallayat Complex, Phase 7, Bahria Town, Rawalpindi/Islamabad, Pakistan.
          </p>
          <a href="https://www.google.com/maps/search/?api=1&query=Wallayat+Complex+Bahria+Town+Phase+7+Rawalpindi" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block underline">
            Search office address on Google Maps
          </a>
          <h3 className="mt-8 text-xl font-bold">Contact Numbers</h3>
          <div className="mt-5 flex flex-col gap-3 text-lg">
            <a href="tel:+92515426606">Office: 051-5426606</a>
            <a href="tel:+923333339707">0333 3339707</a>
            <a href="tel:+923334004449">0333 4004449</a>
            <a href="tel:+923452519696">0345 2519696</a>
          </div>
          <a href="https://wa.me/923452519696" target="_blank" rel="noopener noreferrer" className="mt-7 inline-block bg-[#15803d] px-7 py-4 font-bold text-white">
            Chat on WhatsApp
          </a>
        </div>
        <div className="border-t-4 border-[#d4af37] bg-[#f7f7f7] p-8 shadow-lg">
          <h2 className="mb-7 text-3xl font-bold">Send an Inquiry</h2>
          <InquiryForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
