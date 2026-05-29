import Image from "next/image";

export default function Usluge() {
  const services = [
    "Instalaterski radovi",
    "Ugradnja sanitarne opreme",
    "Ugradnja klimatizacijskih uređaja",
    "Projektiranje i 3D vizualizacija",
    "Servisna služba",
    "Ugradnja vodomjera",
  ];

  return (
    <main className="bg-zinc-50 text-[#1f2a44]">
      <section className="relative h-[350px] md:h-[520px] overflow-hidden">
        <Image
          src="/image/profi.jpg"
          alt="Usluge"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 flex items-center justify-center text-center px-5">
          <div>
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-4">
              Usluge
            </h1>
            <p className="text-white/90 text-lg md:text-2xl max-w-3xl">
              Kompletna rješenja za kupaonice, instalacije, servis i opremanje prostora.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-gray-100"
            >
              <div className="w-14 h-14 rounded-2xl bg-cyan-400 text-white flex items-center justify-center text-2xl font-bold mb-6">
                {index + 1}
              </div>

              <h3 className="text-xl font-bold mb-4">
                {service}
              </h3>

              <p className="text-gray-600 leading-7">
                Profesionalna izvedba, kvalitetni materijali i pouzdana usluga
                prilagođena stambenim i poslovnim objektima.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          <div className="relative h-[320px] lg:h-auto">
            <Image
              src="/image/working.jpg"
              alt="Durtech usluge"
              fill
              className="object-cover"
            />
          </div>

          <div className="p-8 md:p-12">
            <p className="text-cyan-500 font-bold mb-3">DURTECH GROUP</p>

            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Kompletna usluga od ideje do izvedbe
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              Specijalizirani smo za kompletno projektiranje i izvođenje radova
              u stanovima, kupaonicama, velikim i malim objektima.
            </p>

            <p className="text-gray-600 leading-8 mb-5">
              Naša usluga obuhvaća projektiranje, izvođenje radova, dobavu i
              ugradnju sanitarne opreme, servis i stručnu podršku.
            </p>

            <p className="text-gray-600 leading-8">
              Cilj nam je da klijent na jednom mjestu dobije sigurnu,
              kvalitetnu i brzu realizaciju projekta.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}