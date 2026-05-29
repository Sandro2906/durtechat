"use client";

import { useEffect, useState } from "react";

import Slideshow from "./components/Slideshow";
import Cards from "./components/Cards";
import BannerHomePage from "./components/BannerHomePage";
import Partners from "./components/Partners";
import Loader from "./components/Loader";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
      <Slideshow />
      <Cards />
      <BannerHomePage />
      <Partners />
    </div>
  );
}