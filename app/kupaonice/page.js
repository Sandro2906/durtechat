import Image from "next/image";
import ImageSlider from "../components/ImageSlider";

export default function Kupaonice() {
  return (
    <section className="w-full">
      
      <div
        className="
          relative
          w-full
          h-[300px]
          md:h-[500px]
          overflow-hidden
        "
      >
        
        {/* BACKGROUND IMAGE */}
        <Image
          src="/image/kupaoniceimg.jpeg"
          alt="Gotove kupaonice"
          fill
          className="object-cover"
          priority
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/45"></div>

        {/* TEXT */}
        <div
          className="
            absolute inset-0
            flex items-center justify-center
            text-center
            px-5
          "
        >
          <h1
            className="
              text-white
              text-4xl
              md:text-7xl
              font-bold
              drop-shadow-2xl
            "
          >
            Gotove kupaonice
          </h1>
        </div>
       
      </div>
           <ImageSlider />
    </section>
  );
}