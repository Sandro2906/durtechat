export default function Partners() {
  const partners = [
    {
      title: "Naš partner za izvođenje radova",
      logo: "/image/vodoterm_logo.png",
      text: "Sve za Vašu kupaonicu na jednom mjestu",
      link: "#",
    },
    {
      title: "Naš partner za sanitarnu opremu",
      logo: "/image/sanitarije-logo.png",
      text: "Sve za Vašu kupaonicu na jednom mjestu",
      link: "#",
    },
  ];

  return (
    <section className="w-full bg-white px-5 py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {partners.map((partner, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-xl p-8 text-center border border-gray-100 transition duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <h3 className="text-xl md:text-2xl font-bold text-[#1f2a44] mb-6">
              {partner.title}
            </h3>

            <img
              src={partner.logo}
              alt={partner.title}
              className="h-16 mx-auto object-contain mb-6"
            />

            <p className="text-gray-600 font-medium mb-8">
              {partner.text}
            </p>

            <a
              href={partner.link}
              className="inline-block bg-cyan-400 hover:bg-cyan-500 text-white font-bold px-7 py-3 rounded-full transition"
            >
              POSJETITE STRANICU
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}