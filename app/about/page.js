import Image from "next/image";

export default function About() {
  return (
    <main className="bg-white text-[#1f2a44]">

      <section className="px-5 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-cyan-500 font-bold mb-3">O NAMA</p>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Durtech group d.o.o.
            </h1>

            <p className="text-gray-600 leading-8 mb-5">
              Durtech group d.o.o. je specijalizirana tvrtka za izvođenje
              radova na uređenju interijera, te na veleprodaji i maloprodaji
              sanitarne opreme.
            </p>

            <p className="text-gray-600 leading-8 mb-5">
              Svi naši djelatnici rade po visokim standardima tvrtke Durtech
              group, koja godinama usavršava znanje i vještine svojih
              djelatnika po najvećim europskim tvornicama i tvrtkama.
            </p>

            <p className="text-gray-600 leading-8">
              Durtech group — Vaš partner kroz život.
            </p>
          </div>

          <div className="relative h-[350px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/image/logobg.png"
              alt="Durtech kupatilo"
              fill
              className="object-cover"
            />
          </div>

        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="p-8 rounded-3xl shadow-xl bg-gray-50 hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-4">Projektiranje</h3>
            <p className="text-gray-600 leading-7">
              Kompletno planiranje i projektiranje kupaonica, stanova i
              poslovnih prostora.
            </p>
          </div>

          <div className="p-8 rounded-3xl shadow-xl bg-gray-50 hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-4">Izvođenje radova</h3>
            <p className="text-gray-600 leading-7">
              Instalateri, keramičari, električari i voditelji projekata na
              jednom mjestu.
            </p>
          </div>

          <div className="p-8 rounded-3xl shadow-xl bg-gray-50 hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-4">Sanitarna oprema</h3>
            <p className="text-gray-600 leading-7">
              Veleprodaja i maloprodaja kvalitetne sanitarne opreme poznatih
              europskih brandova.
            </p>
          </div>

        </div>
      </section>

      <section className="px-5 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Naši partneri i brandovi
          </h2>

          <p className="text-gray-600 mb-10">
            Sarađujemo sa poznatim evropskim proizvođačima sanitarne opreme.
          </p>

          <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10">
            <Image
              src="/image/brandovi.jpg"
              alt="Durtech brandovi"
              width={1000}
              height={1200}
              className="w-full h-auto object-contain rounded-2xl"
            />
          </div>

        </div>
      </section>

    </main>
  );
}