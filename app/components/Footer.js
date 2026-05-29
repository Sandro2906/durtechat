export default function Footer() {
  return (
    <footer className="bg-[#20211d] text-gray-300 px-5 py-14">
      <div className="max-w-7xl mx-auto">

        <div className="bg-white/5 rounded-3xl p-6 md:p-10 text-center mb-14 shadow-xl">
          <h2 className="text-white text-2xl md:text-4xl font-bold mb-4">
            Ne propustite nijednu ponudu
          </h2>

          <p className="text-gray-300 text-base md:text-xl mb-6">
            Prijavite se na naš newsletter za najnovije akcije
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <input
              type="email"
              placeholder="E-mail adresa"
              className="w-full sm:max-w-md px-5 bg-white py-3 rounded-xl text-black outline-none"
            />

            <button className="bg-sky-500 hover:bg-sky-600 text-white font-bold px-7 py-3 rounded-xl transition">
              PRIJAVI SE
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          <div className="md:col-span-2">
            <h3 className="text-white font-bold text-lg mb-4">
              UPOZNAJTE NAS
            </h3>

            <p className="leading-8 text-gray-400">
              Tvrtka Durtech group osnovana je sa ciljem da krajnjem korisniku
              približi vrhunski doživljaj svjetski poznatih sanitarija sa
              kompletnim pregledom na jednom mjestu po najboljim cijenama u
              ovome dijelu Europe!
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">
              DURTECH d.o.o.
            </h3>

            <p>Avenija Dubrava 213</p>
            <p>10000 Zagreb</p>
            <p>
              E-mail: <span className="text-sky-400">info@durtech.hr</span>
            </p>
            <p>
              Tel: <span className="text-sky-400">+385 1 2063 644</span>
            </p>
            <p>Pon-Pet: 08:00 – 16:00h</p>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">
              LINKOVI
            </h3>

            <ul className="space-y-2 text-sky-400">
              <li>Načini plaćanja</li>
              <li>Usluge i dostava</li>
              <li>Kartice i rate</li>
              <li>Kontakt</li>
            </ul>

            <div className="flex gap-4 mt-6">
              <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sky-500 transition">
                f
              </span>
              <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sky-500 transition">
                ◎
              </span>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 mt-12 pt-6 text-center md:text-left">
          <p className="text-gray-500">
            Copyright © 2007 – 2025 Durtech group d.o.o.
          </p>
        </div>

      </div>
    </footer>
  );
}