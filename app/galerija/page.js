// components/Gallery.jsx
"use client";

import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Projekt Rudeš EG19",
    location: "Zagreb",
    images: [
      "/galerija2/projekt-rudes-1.jpeg",
      "/galerija2/projekt-rudes-2.jpeg",
      "/galerija2/projekt-rudes-3.jpeg",
      "/galerija2/projekt-rudes-4.jpeg",
      "/galerija2/projekt-rudes-5.jpeg",
      "/galerija2/projekt-rudes-6.jpeg",
      "/galerija2/projekt-rudes-7.jpeg",
      "/galerija2/projekt-rudes-8.jpeg",
      "/galerija2/projekt-rudes-10.jpeg",
      "/galerija2/20190813_103221_1.jpg",
      "/galerija2/20190813_103221_2.jpg",
      "/galerija2/20190813_103221.jpg",
    ],
  },
  {
    id: 2,
    title: "Projekt Admirabilis A18/19",
    location: "Brač",
    images: [
        "/galerija/admirabilis-3.jpg",
      "/galerija/admirabilis-1.jpg",
      "/galerija/admirabilis-2.jpg",
      
      "/galerija/admirabilis-4.jpg",
      "/galerija/admirabilis-5.jpg",
      "/galerija/admirabilis-6.jpg",
      "/galerija/admirabilis-7.jpg",
      "/galerija/admirabilis-8.jpg",
      "/galerija/admirabilis-9.jpg",
      "/galerija/admirabilis-10.jpg",
      "/galerija/admirabilis-11.jpg",
      "/galerija/admirabilis-12.jpg",
      "/galerija/admirabilis-13.jpg",
      "/galerija/admirabilis-14.jpg",
      "/galerija/admirabilis-15.jpg",
      "/galerija/admirabilis-16.jpg",
      "/galerija/admirabilis-18.jpg",
      "/galerija/admirabilis-20.jpg",
      "/galerija/admirabilis-21.jpg",
    ],
  },
];

function Gallery({ project }) {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const total = project.images.length;

  const goto = (i) => {
    if (i === current) return;
    setFading(true);
    setTimeout(() => { setCurrent(i); setFading(false); }, 160);
  };

  const prev = () => goto((current - 1 + total) % total);
  const next = () => goto((current + 1) % total);

  return (
    <div style={{ marginBottom: 64 }}>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111", margin: "0 0 3px", letterSpacing: "-0.01em" }}>
            {project.title}
          </h2>
          <p style={{ fontSize: 12, color: "#9ca3af", margin: 0 }}>{project.location}</p>
        </div>
        <span style={{ fontSize: 12, color: "#9ca3af", fontFamily: "monospace" }}>
          {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      {/* Main image */}
      <div style={{ position: "relative", borderRadius: 14, overflow: "hidden", background: "#e5e7eb", aspectRatio: "16/9", marginBottom: 10 }}>
        <img
          src={project.images[current]}
          alt={`${project.title} – ${current + 1}`}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: fading ? 0 : 1, transition: "opacity 0.18s ease" }}
        />

        {/* Prev */}
        <button onClick={prev} style={navBtn("left")}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>

        {/* Next */}
        <button onClick={next} style={navBtn("right")}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>
        </button>

        {/* Counter */}
        <span style={{ position: "absolute", bottom: 12, right: 14, background: "rgba(0,0,0,0.45)", color: "#fff", fontSize: 11, padding: "3px 10px", borderRadius: 99 }}>
          {current + 1} / {total}
        </span>
      </div>

      {/* Thumbnails */}
      <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 2 }}>
        {project.images.map((img, i) => (
          <button
            key={i}
            onClick={() => goto(i)}
            style={{
              flexShrink: 0, width: 68, height: 46, padding: 0, borderRadius: 6, overflow: "hidden",
              border: i === current ? "2px solid #111" : "2px solid transparent",
              opacity: i === current ? 1 : 0.4,
              transition: "all 0.15s", cursor: "pointer", background: "none",
            }}
          >
            <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

const navBtn = (side) => ({
  position: "absolute", [side === "left" ? "left" : "right"]: 12, top: "50%", transform: "translateY(-50%)",
  width: 38, height: 38, borderRadius: 8, background: "rgba(0,0,0,0.4)",
  border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
});

export default function GalleryPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#f7f6f4", padding: "64px 32px", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>

        {/* Page header */}
        <div style={{ marginBottom: 48, paddingBottom: 28, borderBottom: "1px solid #e5e7eb" }}>
          <p style={{ fontSize: 10, letterSpacing: "0.28em", textTransform: "uppercase", color: "#9ca3af", marginBottom: 10, fontWeight: 600 }}>
            Durtech Group d.o.o.
          </p>
          <h1 style={{ fontSize: 38, fontWeight: 700, color: "#111", margin: 0, letterSpacing: "-0.025em" }}>
            Galerija radova
          </h1>
        </div>

        {/* Galleries */}
        {projects.map((p, i) => (
          <div key={p.id}>
            <Gallery project={p} />
            {i < projects.length - 1 && (
              <div style={{ height: 1, background: "#e5e7eb", marginBottom: 56 }} />
            )}
          </div>
        ))}

      </div>
    </div>
  );
}