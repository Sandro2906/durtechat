"use client";

import { useEffect, useState } from "react";

export default function Slideshow() {
  const slides = [
    {
      image: "/image/slika1.jpg",
      title: "Moderni enterijeri",
      text: "Kvalitetna rješenja za vaš dom i poslovni prostor.",
    },
    {
      image: "/image/slika2.webp",
      title: "Profesionalne usluge",
      text: "Brza i pouzdana izrada po vašoj mjeri.",
    },
    {
      image: "/image/slika3.jpg",
      title: "Dugogodišnje iskustvo",
      text: "Spoj modernog dizajna i kvalitetne izvedbe.",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full px-5 md:px-6 py-2">
      
      <div
        className="
          relative
          w-full
          h-[75vh]
          md:h-[650px]
          rounded-3xl
          overflow-hidden
          shadow-2xl
        "
      >
        
        {/* IMAGE */}
        <img
          src={slides[current].image}
          alt={slides[current].title}
          className="w-full h-full object-cover"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/10"></div>

        {/* INNER SHADOW */}
        <div className="absolute inset-0 shadow-[inset_0_-120px_120px_rgba(0,0,0,0.45)]"></div>

        {/* TEXT */}
        <div
          className="
            absolute inset-0
            flex items-center
            justify-center md:justify-start
            text-center md:text-left
            px-6 md:px-14
          "
        >
          <div className="max-w-xl text-white">
            
            <h1
              className="
                text-4xl
                md:text-6xl
                font-bold
                mb-4
                leading-tight
              "
            >
              {slides[current].title}
            </h1>

            <p className="text-base md:text-xl leading-relaxed">
              {slides[current].text}
            </p>

          </div>
        </div>

        {/* LEFT BUTTON */}
        <button
          onClick={prevSlide}
          className="
            absolute
            left-3 md:left-5
            top-1/2
            -translate-y-1/2
            w-12 h-12
            rounded-full
            bg-white/70
            hover:bg-blue-100
            backdrop-blur-sm
            transition
            text-2xl
            font-bold
          "
        >
          ‹
        </button>

        {/* RIGHT BUTTON */}
        <button
          onClick={nextSlide}
          className="
            absolute
            right-3 md:right-5
            top-1/2
            -translate-y-1/2
            w-12 h-12
            rounded-full
            bg-white/70
            hover:bg-blue-100
            backdrop-blur-sm
            transition
            text-2xl
            font-bold
          "
        >
          ›
        </button>

        {/* DOTS */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`
                w-3 h-3 rounded-full transition
                ${current === index ? "bg-white" : "bg-white/40"}
              `}
            ></div>
          ))}
        </div>

      </div>
    </section>
  );
}