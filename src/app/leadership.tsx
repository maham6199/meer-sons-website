
import Image from "next/image";
import Link from "next/link";

export function Leadership() {
  return (
    <section data-reveal="" className="bg-white px-6 py-12 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="mx-auto w-full max-w-sm overflow-hidden rounded-xl border border-[#c9ab6d] bg-[#faf7f0] p-2 shadow-lg">
          <Image
            src="/ceo.png"
            alt="Meer Nadir Khan Dasti Baloch, Founder and CEO"
            width={1086}
            height={1448}
            className="h-auto w-full"
          />
        </div>
        <div>
          <p className="font-bold tracking-widest text-[#916b15]">OUR LEADERSHIP</p>
          <h2 className="mt-5 font-serif text-4xl font-medium">Meet Our Founder & CEO</h2>
          <h3 className="mt-6 text-2xl font-bold text-[#916b15]">
            Meer Nadir Khan Dasti Baloch
          </h3>
          <p className="mt-2 font-medium">Founder & Chief Executive Officer</p>
          <p className="mt-6 text-lg leading-relaxed text-gray-600">
            Since 2017, our leadership has focused on creating meaningful value through real estate, construction, development, property services and e-commerce.
          </p>
          <p className="mt-4 leading-relaxed text-gray-600">
            Our vision is to support modern communities and sustainable business growth through professionalism, transparency and long-term client relationships.
          </p>
          <Link href="/contact" className="mt-8 meer-button meer-button-gold">
            Connect With Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
