export default function Banner() {
  return (
    <section className="w-full px-3 sm:px-5 md:px-8 py-8 md:py-12">
      <div
        className="
          relative w-full
          h-[280px] sm:h-[350px] md:h-[450px] lg:h-[520px]
          rounded-2xl md:rounded-3xl
          overflow-hidden shadow-2xl group
        "
      >
        <img
          src="/image/banner.png"
          alt="Banner"
          className="
            w-full h-full object-cover
            transition-all duration-700
            group-hover:scale-105
          "
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5">
          <h1
            className="
              text-white font-bold leading-tight
              text-2xl sm:text-3xl md:text-4xl lg:text-5xl
              max-w-[95%] md:max-w-5xl
              mb-6
            "
          >
            Uz Durtech: opustite se, oslikajte svoj prostor, odmorite se i
            uljepšajte svoju kupaonicu
          </h1>

          <button
            className="
              bg-cyan-400 hover:bg-cyan-500
              text-white font-bold
              px-6 py-3 md:px-8 md:py-4
              text-sm md:text-base
              rounded-full transition hover:scale-105 shadow-xl
            "
          >
            KONTAKTIRAJTE NAS
          </button>
        </div>
      </div>
    </section>
  );
}