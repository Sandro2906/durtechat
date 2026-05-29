// components/References.jsx
"use client";

import { useState } from "react";

const categories = [
  { id: "sve", label: "Sve" },
  { id: "poslovni", label: "Poslovni" },
  { id: "stambeni", label: "Stambeni" },
  { id: "javni", label: "Javni" },
  { id: "renoviranje", label: "Renoviranje" },
  { id: "ostalo", label: "Ostalo" },
];

const projects = [
  { name: "Lagermax Rijeka", desc: "Skladišta i uredi", category: "poslovni" },
  { name: "Tvornica elektroda Zagreb", desc: "Industrijski objekt", category: "poslovni" },
  { name: "Pan Pek", desc: "Uprava i poslovni prostor", category: "poslovni" },
  { name: "Hotel Arupinum Rovinj", desc: "Hotelski objekt", category: "poslovni" },
  { name: "POS Sesvete", desc: "Poslovno-stambeni objekti", category: "poslovni" },
  { name: "Poslovno stambeni objekti Lanište", desc: "Poslovno-stambeni kompleks", category: "poslovni" },
  { name: "Muller Zagreb", desc: "Rekonstrukcija poslovnice", category: "poslovni" },
  { name: "KBC Šalata", desc: "Rekonstrukcija", category: "javni" },
  { name: "PB Vrapče", desc: "Rekonstrukcija", category: "javni" },
  { name: "Dom zdravlja Laginjina", desc: "Zagreb", category: "javni" },
  { name: "Dom za stare i nemoćne Udbina", desc: "Socijalni objekt", category: "javni" },
  { name: "Stambeni objekti Sesvete", desc: "Stambeni kompleks", category: "stambeni" },
  { name: "Stambeni objekti Laščina", desc: "Stambeni kompleks", category: "stambeni" },
  { name: "Stambeni objekti Tuškanac", desc: "Stambeni kompleks", category: "stambeni" },
  { name: "Stambeni objekti Gračani", desc: "Stambeni kompleks", category: "stambeni" },
  { name: "Stambeni objekti Dubrava", desc: "Stambeni kompleks", category: "stambeni" },
  { name: "Stambeni objekti Linz", desc: "Austrija", category: "stambeni" },
  { name: "Urbane vile Prilesje", desc: "Tuškanac, Gračani, Šalata", category: "stambeni" },
  { name: "Obiteljske kuće Hrvatska", desc: "Individualne kuće diljem Hrvatske", category: "stambeni" },
  { name: "Apartmani Drašnice, Pag, Zadar", desc: "Stambeno-turistički objekti", category: "stambeni" },
  { name: "Urbana vila s apartmanima Jakišnica", desc: "Pag", category: "stambeni" },
  { name: "Renoviranje kupaonica", desc: "Silver, Gold i Premium paketi", category: "renoviranje" },
  { name: "Adaptacije kupaonica – Bauhaus", desc: "Servis i adaptacija", category: "renoviranje" },
  { name: "Adaptacije kupaonica – Baumax", desc: "Servis i adaptacija", category: "renoviranje" },
  { name: "Renoviranje kupaonica i objekata – Baumax", desc: "Kompleksna obnova", category: "renoviranje" },
  { name: "Ugradnja filtera i suspenzora kamenca", desc: "Po objektima", category: "ostalo" },
  { name: "Ugradnja vanjskih bazena i sauna", desc: "Hidromasažne kade, kabine, saune", category: "ostalo" },
  { name: "Ugradnja i održavanje vodomjera", desc: "Zagreb – očitanje i servis", category: "ostalo" },
];

const catAccent = {
  poslovni:    "#1a3a5c",
  stambeni:    "#1a3a2c",
  javni:       "#5c1a1a",
  renoviranje: "#2e1a5c",
  ostalo:      "#3a3020",
};

const catLabel = {
  poslovni: "Poslovni",
  stambeni: "Stambeni",
  javni: "Javni",
  renoviranje: "Renoviranje",
  ostalo: "Ostalo",
};

export default function References() {
  const [active, setActive] = useState("sve");

  const filtered = active === "sve"
    ? projects
    : projects.filter((p) => p.category === active);

  return (
    <>
      <style>{`
        @media (max-width: 640px) {
          .ref-header { flex-direction: column !important; align-items: flex-start !important; }
          .ref-grid { grid-template-columns: 1fr !important; }
          .ref-root { padding: 40px 16px !important; }
          .ref-filters { gap: 6px !important; }
        }
        .ref-row:hover { background: #fafafa; }
        .ref-row:hover .ref-dot { background: var(--cat-color) !important; }
        .ref-row:hover .ref-name { color: #111 !important; }
        .ref-row:hover .ref-cat { opacity: 1 !important; }
      `}</style>

      <div className="ref-root" style={{ minHeight: "100vh", background: "#f7f6f4", padding: "64px 32px", fontFamily: "system-ui, sans-serif" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ marginBottom: 36, paddingBottom: 28, borderBottom: "1px solid #e5e7eb" }}>
            <p style={{ fontSize: 10, letterSpacing: "0.28em", textTransform: "uppercase", color: "#9ca3af", marginBottom: 10, fontWeight: 600 }}>
              Durtech Group d.o.o.
            </p>
            <div className="ref-header" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12 }}>
              <h1 style={{ fontSize: 38, fontWeight: 700, color: "#111", margin: 0, letterSpacing: "-0.025em", lineHeight: 1 }}>
                Reference
              </h1>
              <p style={{ fontSize: 13, color: "#9ca3af", lineHeight: 1.6, margin: 0 }}>
                Završeni projekti diljem Hrvatske i regije.
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="ref-filters" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
            {categories.map((c) => {
              const count = c.id === "sve"
                ? projects.length
                : projects.filter((p) => p.category === c.id).length;
              return (
                <button
                  key={c.id}
                  onClick={() => setActive(c.id)}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 99,
                    fontSize: 12,
                    fontWeight: 500,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    transition: "all 0.15s",
                    background: active === c.id ? "#111" : "transparent",
                    color: active === c.id ? "#fff" : "#9ca3af",
                    border: active === c.id ? "1px solid #111" : "1px solid #e5e7eb",
                  }}
                >
                  {c.label}
                  <span style={{ marginLeft: 6, opacity: 0.5, fontSize: 11 }}>{count}</span>
                </button>
              );
            })}
          </div>

          {/* Project grid — 2 columns */}
          <div
            className="ref-grid"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, border: "1px solid #e9eaec", borderRadius: 14, overflow: "hidden", background: "#fff" }}
          >
            {filtered.map((project, i) => {
              const accent = catAccent[project.category];
              const isOdd = filtered.length % 2 !== 0 && i === filtered.length - 1;

              return (
                <div
                  key={project.name}
                  className="ref-row"
                  style={{
                    "--cat-color": accent,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "13px 20px",
                    borderBottom: i < filtered.length - (isOdd ? 1 : 2) ? "1px solid #f0f0f0" : "none",
                    borderRight: i % 2 === 0 && !isOdd ? "1px solid #f0f0f0" : "none",
                    transition: "background 0.12s",
                    gridColumn: isOdd ? "1 / -1" : "auto",
                    cursor: "default",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                    {/* Index */}
                    <span style={{ fontSize: 10, color: "#d1d5db", fontFamily: "monospace", flexShrink: 0, width: 18, textAlign: "right" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {/* Dot */}
                    <div
                      className="ref-dot"
                      style={{ width: 6, height: 6, borderRadius: "50%", background: "#e5e7eb", flexShrink: 0, transition: "background 0.15s" }}
                    />
                    {/* Text */}
                    <div style={{ minWidth: 0 }}>
                      <p
                        className="ref-name"
                        style={{ fontSize: 13, fontWeight: 600, color: "#374151", margin: 0, lineHeight: 1.3, transition: "color 0.12s", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
                      >
                        {project.name}
                      </p>
                      <p style={{ fontSize: 11, color: "#9ca3af", margin: "2px 0 0", lineHeight: 1.2 }}>
                        {project.desc}
                      </p>
                    </div>
                  </div>

                  {/* Category */}
                  <span
                    className="ref-cat"
                    style={{ fontSize: 9, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: accent, opacity: 0.5, flexShrink: 0, marginLeft: 12, transition: "opacity 0.12s" }}
                  >
                    {catLabel[project.category]}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Count */}
          <p style={{ fontSize: 11, color: "#9ca3af", marginTop: 14, textAlign: "right" }}>
            {filtered.length} projekt{filtered.length === 1 ? "" : "a"}
          </p>

          {/* CTA */}
          <div style={{ marginTop: 40, paddingTop: 32, borderTop: "1px solid #e5e7eb", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111", margin: "0 0 4px", letterSpacing: "-0.01em" }}>
                Imate projekt na umu?
              </h2>
              <p style={{ fontSize: 13, color: "#9ca3af", margin: 0 }}>
                Kontaktirajte nas i realizirat ćemo ga prema najvišim standardima.
              </p>
            </div>
            <button
              style={{
                padding: "12px 28px", background: "#111", color: "#fff",
                border: "none", borderRadius: 10, fontSize: 12, fontWeight: 700,
                letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer",
                fontFamily: "inherit", flexShrink: 0,
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "#333"}
              onMouseLeave={(e) => e.currentTarget.style.background = "#111"}
            >
              Kontaktirajte nas →
            </button>
          </div>

        </div>
      </div>
    </>
  );
}