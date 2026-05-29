// components/BathroomPackages.jsx
"use client";

import { useState } from "react";

const packages = [
  {
    id: "silver",
    title: "Silver",
    price: "od 20.000 kn",
    color: "#4e5d6e",
    images: [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&q=80",
      "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&q=80",
    ],
    rows: [
      { label: "Veličina kupaone", value: "do 4 m²" },
      { label: "Oprema", value: "Standard" },
      { label: "Materijal", value: "Kompletan" },
      { label: "Postavljanje", value: "Uključeno" },
    ],
  },
  {
    id: "gold",
    title: "Gold",
    price: "od 30.000 kn",
    color: "#b07d2e",
    images: [
      "https://dupqmgrdwnev6.cloudfront.net/wp-content/uploads/2018/03/Trendovi-u-kupaonica-Roca-Hrvatska-Roca_Moodbook.jpg?x89610",
      "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?w=800&q=80",
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&q=80",
    ],
    rows: [
      { label: "Veličina kupaone", value: "do 4 m²" },
      { label: "Oprema", value: "Gold" },
      { label: "Materijal", value: "Kompletan" },
      { label: "Postavljanje", value: "Uključeno" },
    ],
  },
  {
    id: "premium",
    title: "Premium",
    price: "od 50.000 kn",
    color: "#5a3fa0",
    images: [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
      "https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=800&q=80",
      "https://life-decor.com/cdn/shop/products/paneli-kuhinje-staklo-PKU271_1.jpg?v=1617278643&width=1500",
    ],
    rows: [
      { label: "Veličina kupaone", value: "do 5 m²" },
      { label: "Oprema", value: "Premium" },
      { label: "Materijal", value: "Kompletan" },
      { label: "Postavljanje", value: "Uključeno" },
    ],
  },
];

export default function BathroomPackages() {
  const [activePkg, setActivePkg] = useState(0);
  const [activeImg, setActiveImg] = useState(0);
  const [imgFading, setImgFading] = useState(false);

  const pkg = packages[activePkg];

  const switchPackage = (i) => {
    if (i === activePkg) return;
    setImgFading(true);
    setTimeout(() => {
      setActivePkg(i);
      setActiveImg(0);
      setImgFading(false);
    }, 220);
  };

  const switchImage = (i) => {
    if (i === activeImg) return;
    setImgFading(true);
    setTimeout(() => {
      setActiveImg(i);
      setImgFading(false);
    }, 180);
  };

  return (
    <div className="min-h-screen bg-[#f7f6f4] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-4xl">

        {/* Header */}
        <div className="mb-10 text-center">
          <p className="text-xs tracking-[0.25em] uppercase text-gray-400 mb-2">
            Usluge renovacije
          </p>
          <h1 className="text-3xl font-semibold text-gray-800 tracking-tight">
            Renovacija kupaone
          </h1>
        </div>

        {/* Tab switcher */}
        <div className="flex gap-2 mb-8 bg-white rounded-2xl p-1.5 shadow-sm border border-gray-100">
          {packages.map((p, i) => (
            <button
              key={p.id}
              onClick={() => switchPackage(i)}
              className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-250"
              style={{
                background: activePkg === i ? pkg.color : "transparent",
                color: activePkg === i ? "#fff" : "#6b7280",
              }}
            >
              {p.title}
              <span
                className="block text-xs font-normal mt-0.5 transition-all duration-250"
                style={{ opacity: activePkg === i ? 0.75 : 0.6 }}
              >
                {p.price}
              </span>
            </button>
          ))}
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">

          {/* Left — images */}
          <div className="flex flex-col gap-3">
            {/* Main image */}
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-gray-100">
              <img
                src={pkg.images[activeImg]}
                alt={pkg.title}
                className="w-full h-full object-cover transition-all duration-300"
                style={{
                  opacity: imgFading ? 0 : 1,
                  transform: imgFading ? "scale(1.02)" : "scale(1)",
                }}
              />
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2">
              {pkg.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => switchImage(i)}
                  className="flex-1 rounded-xl overflow-hidden aspect-[3/2] transition-all duration-200"
                  style={{
                    opacity: activeImg === i ? 1 : 0.45,
                    outline: activeImg === i ? `2px solid ${pkg.color}` : "2px solid transparent",
                    outlineOffset: "2px",
                  }}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right — info */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col gap-5">

            {/* Title */}
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-2xl font-semibold text-gray-800">
                  {pkg.title}
                </h2>
                <span
                  className="text-xs font-medium px-3 py-1 rounded-full"
                  style={{
                    background: pkg.color + "18",
                    color: pkg.color,
                  }}
                >
                  {pkg.price}
                </span>
              </div>
              <p className="text-sm text-gray-400">
                Kompletna renovacija s materijalom i ugradnjom
              </p>
            </div>

            <div className="h-px bg-gray-100" />

            {/* Rows */}
            <div className="flex flex-col">
              {pkg.rows.map((row, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0"
                >
                  <span className="text-sm text-gray-500">{row.label}</span>
                  <span className="text-sm font-medium text-gray-800">{row.value}</span>
                </div>
              ))}
            </div>

            <div className="h-px bg-gray-100" />

            {/* What's included */}
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">
                Što je uključeno
              </p>
              <div className="flex flex-col gap-2">
                {["Demontaža i odvoz starog", "Vodovodne instalacije", "Električne instalacije", "Keramika i fugiranje", "Sanitarije i ugradnja"].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-gray-600">
                    <div
                      className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: pkg.color + "18" }}
                    >
                      <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2.5 2.5L8 3" stroke={pkg.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              className="w-full py-3.5 rounded-xl text-white text-sm font-semibold tracking-wide transition-all duration-150 active:scale-95 mt-auto"
              style={{ background: pkg.color }}
              onClick={() => alert(`Zatražena ponuda za ${pkg.title} paket`)}
            >
              Zatražite ponudu →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}