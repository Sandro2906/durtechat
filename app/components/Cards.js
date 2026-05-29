export default function Cards() {
  const cards = [
    {
      image: "/image/homeenterior1.jpg",
      title: "SANITARNA OPREMA",
      text: "Nudimo Vam vrhunski doživljaj svjetski poznatih sanitarija sa kompletnim pregledom na jednom mjestu po najboljim cijenama.",
    },
    {
      image: "/image/homeenterior2.jpg",
      title: "MONTAŽA",
      text: "Specijalizirani smo za kompletno projektiranje i izvođenje radova u stanovima, kupaonicama, velikim i malim objektima.",
    },
    {
      image: "/image/homeenterior3.jpg",
      title: "KUPAONICE IZ SNOVA",
      text: "Naši stručnjaci su samo za Vas isprojektirali gotove kupaonice koje možete izabrati po fiksnim cijenama.",
    },
  ];

  return (
    <section className="w-full px-5 py-16 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className="
              bg-[#f1f5f4]
              rounded-3xl
              overflow-hidden
              shadow-xl
              hover:shadow-2xl
              transition-all
              duration-300
              hover:scale-105
            "
          >
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-72 object-cover"
            />

            <div className="p-8 text-center">
              <h3 className="text-xl font-bold text-[#1f2a44] tracking-widest mb-5">
                {card.title}
              </h3>

              <p className="text-gray-600 leading-8">
                {card.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}