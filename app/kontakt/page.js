// components/Contact.jsx
"use client";

import { useState } from "react";

const inputStyle = (focused, name) => ({
  width: "100%",
  padding: "12px 16px",
  fontSize: "14px",
  border: `1px solid ${focused === name ? "#111" : "#e5e7eb"}`,
  borderRadius: "10px",
  outline: "none",
  background: focused === name ? "#fff" : "#fafafa",
  color: "#111",
  transition: "all 0.2s",
  boxSizing: "border-box",
  fontFamily: "inherit",
});

const labelStyle = {
  fontSize: "10px",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: "#9ca3af",
  display: "block",
  marginBottom: "7px",
  fontWeight: 600,
};

export default function Contact() {
  const [form, setForm] = useState({ ime: "", email: "", telefon: "", predmet: "", poruka: "" });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState(null);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .contact-header { flex-direction: column !important; align-items: flex-start !important; gap: 8px !important; }
          .info-strip { grid-template-columns: 1fr 1fr !important; }
          .name-phone-row { grid-template-columns: 1fr !important; }
          .contact-cards { grid-template-columns: 1fr 1fr !important; }
          .map-wrap { min-height: 240px !important; }
        }
        @media (max-width: 480px) {
          .info-strip { grid-template-columns: 1fr !important; }
          .contact-cards { grid-template-columns: 1fr !important; }
          .contact-root { padding: 40px 16px !important; }
          .form-card { padding: 24px 20px !important; }
        }
        .submit-btn:hover { background: #333 !important; }
        .field-group { display: flex; flex-direction: column; gap: 5px; }
      `}</style>

      <div
        className="contact-root"
        style={{ minHeight: "100vh", background: "#f7f6f4", padding: "64px 32px", fontFamily: "system-ui, sans-serif" }}
      >
        <div style={{ maxWidth: 1020, margin: "0 auto" }}>

          {/* ── Header ── */}
          <div style={{ marginBottom: 44, paddingBottom: 32, borderBottom: "1px solid #e5e7eb" }}>
            <p style={{ fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: "#9ca3af", marginBottom: 10, fontWeight: 600 }}>
              Durtech Group d.o.o.
            </p>
            <div className="contact-header" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12 }}>
              <h1 style={{ fontSize: 40, fontWeight: 700, color: "#111", margin: 0, letterSpacing: "-0.025em", lineHeight: 1 }}>
                Kontaktirajte nas
              </h1>
              <p style={{ fontSize: 13, color: "#9ca3af", lineHeight: 1.65, margin: 0, maxWidth: 260 }}>
                Odgovaramo u roku od jednog radnog dana.
              </p>
            </div>
          </div>

          {/* ── Info strip ── */}
          <div
            className="info-strip"
            style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: "#e5e7eb", borderRadius: 14, overflow: "hidden", marginBottom: 32 }}
          >
            {[
              { label: "Adresa", value: "Avenija Dubrava 213", sub: "10040 Zagreb, Hrvatska" },
              { label: "Telefon", value: "+385 1 2063 644", sub: null },
              { label: "Email", value: "info@durtech.hr", sub: null },
              { label: "Radno vrijeme", value: "Pon – Pet", sub: "08:00 – 16:00" },
            ].map((item) => (
              <div key={item.label} style={{ background: "#fff", padding: "18px 22px" }}>
                <p style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#9ca3af", marginBottom: 5, fontWeight: 600 }}>
                  {item.label}
                </p>
                <p style={{ fontSize: 13, color: "#111", fontWeight: 600, margin: 0, lineHeight: 1.4 }}>
                  {item.value}
                </p>
                {item.sub && (
                  <p style={{ fontSize: 12, color: "#9ca3af", margin: "2px 0 0", lineHeight: 1.4 }}>
                    {item.sub}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* ── Main grid ── */}
          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

            {/* Form card */}
            <div
              className="form-card"
              style={{ background: "#fff", borderRadius: 18, border: "1px solid #e9eaec", padding: "36px 32px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}
            >
              <h2 style={{ fontSize: 14, fontWeight: 700, color: "#111", margin: "0 0 26px", letterSpacing: "-0.01em" }}>
                Pošaljite upit
              </h2>

              {sent ? (
                <div style={{ padding: "52px 0", textAlign: "center" }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: "50%",
                    border: "1px solid #e5e7eb",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 20px",
                  }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2">
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "#111", margin: "0 0 6px" }}>Upit je poslan</p>
                  <p style={{ fontSize: 13, color: "#9ca3af", margin: 0 }}>Javit ćemo vam se uskoro.</p>
                  <button
                    onClick={() => { setSent(false); setForm({ ime: "", email: "", telefon: "", predmet: "", poruka: "" }); }}
                    style={{ marginTop: 24, fontSize: 12, color: "#6b7280", background: "none", border: "none", cursor: "pointer", textDecoration: "underline", fontFamily: "inherit" }}
                  >
                    Pošalji novi upit
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>

                  <div className="name-phone-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    <div className="field-group">
                      <label style={labelStyle}>Ime i prezime *</label>
                      <input name="ime" required value={form.ime} onChange={handle}
                        onFocus={() => setFocused("ime")} onBlur={() => setFocused(null)}
                        style={inputStyle(focused, "ime")} />
                    </div>
                    <div className="field-group">
                      <label style={labelStyle}>Telefon</label>
                      <input name="telefon" value={form.telefon} onChange={handle}
                        onFocus={() => setFocused("telefon")} onBlur={() => setFocused(null)}
                        style={inputStyle(focused, "telefon")} />
                    </div>
                  </div>

                  <div className="field-group">
                    <label style={labelStyle}>Email *</label>
                    <input type="email" name="email" required value={form.email} onChange={handle}
                      onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
                      style={inputStyle(focused, "email")} />
                  </div>

                  <div className="field-group">
                    <label style={labelStyle}>Predmet *</label>
                    <input name="predmet" required value={form.predmet} onChange={handle}
                      onFocus={() => setFocused("predmet")} onBlur={() => setFocused(null)}
                      style={inputStyle(focused, "predmet")} />
                  </div>

                  <div className="field-group">
                    <label style={labelStyle}>Poruka *</label>
                    <textarea name="poruka" required value={form.poruka} onChange={handle}
                      onFocus={() => setFocused("poruka")} onBlur={() => setFocused(null)}
                      rows={5}
                      style={{ ...inputStyle(focused, "poruka"), resize: "vertical", lineHeight: 1.65 }} />
                  </div>

                  <button
                    type="submit"
                    className="submit-btn"
                    style={{
                      width: "100%", padding: "14px", background: "#111", color: "#fff",
                      border: "none", borderRadius: 10, fontSize: 11, fontWeight: 700,
                      letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer",
                      transition: "background 0.15s", fontFamily: "inherit", marginTop: 2,
                    }}
                  >
                    Pošalji upit →
                  </button>
                </form>
              )}
            </div>

            {/* Right column */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

              {/* Map */}
              <div
                className="map-wrap"
                style={{ borderRadius: 18, overflow: "hidden", border: "1px solid #e9eaec", flex: 1, minHeight: 320, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}
              >
                <iframe
                  title="Lokacija Durtech"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2782.3640836823!2d16.037!3d45.812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4765d18c3c39a1c5%3A0x2a2f4bda45e6c5a2!2sAvenija%20Dubrava%20213%2C%2010040%2C%20Zagreb!5e0!3m2!1shr!2shr!4v1700000000000!5m2!1shr!2shr"
                  width="100%"
                  height="100%"
                  style={{ display: "block", border: "none", minHeight: 320 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Contact cards */}
              <div className="contact-cards" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  {
                    label: "Pozovite nas",
                    value: "+385 1 2063 644",
                    sub: "Pon – Pet, 08:00 – 16:00",
                    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.1 10.82a19.79 19.79 0 01-3.07-8.67A2 2 0 012 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
                  },
                  {
                    label: "Pišite nam",
                    value: "info@durtech.hr",
                    sub: "Odgovaramo u 24h",
                    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
                  },
                ].map((card) => (
                  <div
                    key={card.label}
                    style={{
                      background: "#fff", border: "1px solid #e9eaec",
                      borderRadius: 14, padding: "18px 20px",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                    }}
                  >
                    <div style={{ marginBottom: 10, opacity: 0.7 }}>{card.icon}</div>
                    <p style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "#9ca3af", marginBottom: 4, fontWeight: 600 }}>
                      {card.label}
                    </p>
                    <p style={{ fontSize: 13, fontWeight: 700, color: "#111", margin: "0 0 2px", wordBreak: "break-all" }}>
                      {card.value}
                    </p>
                    <p style={{ fontSize: 11, color: "#9ca3af", margin: 0 }}>{card.sub}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}