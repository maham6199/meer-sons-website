import Image from "next/image";

export function Tribute() {
  return (
    <section className="bg-[#171513] px-6 py-16 text-white md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[360px_minmax(0,1fr)]">
        <div className="mx-auto w-full max-w-sm overflow-hidden rounded-xl border-2 border-[#d4af37]">
          <Image src="/baba.jpg" alt="Sardar Haji Meer Khan Dasti Baloch (Late)" width={460} height={752} className="h-auto w-full" />
        </div>
        <div>
          <p className="font-bold tracking-widest text-[#eac568]">IN LOVING MEMORY</p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">Sardar Haji Meer Khan Dasti Baloch (Late)</h2>
          <p className="mt-4 text-lg text-[#eac568]">Son of Sardar Gashna Khan Dasti Baloch</p>
          <p className="mt-6 text-lg leading-relaxed text-gray-300">Remembering a life of leadership, dignity and legacy. A respected tribal leader, landowner, and political and social figure of Dera Ghazi Khan Division, his life remains a source of inspiration for his family.</p>
          <h3 className="mt-7 text-xl font-bold">Leadership & Social Recognition</h3>
          <ul className="mt-4 space-y-2 text-gray-300">
            <li>Former Chairman, Union Council Kala</li>
            <li>Chief of the Dasti Tribe, Dera Ghazi Khan Division</li>
            <li>Landowner</li>
            <li>Nambardar Moza Shero Dasti</li>
            <li>Political & Social Figure</li>
          </ul>
          <p className="mt-6 text-sm text-gray-300"><strong className="text-[#eac568]">Native Residence:</strong> Moza Shero Dasti, Post Office Kala, Union Council Kala, District & Division Dera Ghazi Khan, Pakistan.</p>
          <p className="mt-8 border-l-4 border-[#d4af37] pl-5 italic text-[#eac568]">His memory and legacy will forever remain in our hearts. May Allah Almighty grant him the highest rank in Jannat-ul-Firdous. Ameen.</p>
        </div>
      </div>
    </section>
  );
}
