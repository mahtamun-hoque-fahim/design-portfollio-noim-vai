import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import Link from "next/link";

const clients = [
  { slug: "nexus-studio", name: "Nexus Studio", category: "Creative Agency", desc: "Complete brand identity and visual system for a forward-thinking creative agency.", tags: ["Brand Identity","Logo Design","Brand Guidelines"] },
  { slug: "prism-creative", name: "Prism Creative", category: "Design Studio", desc: "Premium packaging design for an artisan cosmetics brand.", tags: ["Packaging","Visual Identity"] },
  { slug: "lunar-agency", name: "Lunar Agency", category: "Digital Agency", desc: "Bold typographic campaign for a cutting-edge digital agency.", tags: ["Typography","Campaign"] },
];

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 100, minHeight: "100vh" }}>
        <div style={{ padding: "60px 5% 100px", maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".7rem", color: "#3b82f6", letterSpacing: ".15em", textTransform: "uppercase", marginBottom: "1rem" }}>// Our Work</div>
          <h1 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "clamp(2.5rem,5vw,4rem)", color: "#f1f5f9", marginBottom: ".75rem" }}>Our <span style={{ color: "#3b82f6" }}>Portfolio</span></h1>
          <p style={{ color: "#64748b", fontSize: "1rem", maxWidth: 500, marginBottom: "3rem", lineHeight: 1.7 }}>Brands we&rsquo;ve had the pleasure of working with, creating lasting visual impact.</p>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "1.5px", background: "#334155", borderRadius: 16, overflow: "hidden" }}>
            {clients.map((c, i) => (
              <Link key={c.slug} href={`/portfolio/${c.slug}`} style={{ textDecoration: "none", background: "#07090f", display: "block", gridColumn: i === 0 ? "span 2" : "span 1" }}>
                <div style={{ width: "100%", aspectRatio: i === 0 ? "21/9" : "16/10", background: "linear-gradient(135deg,#0d1420,#111c30)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: "40%", opacity: .5, display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ height: 4, borderRadius: 2, background: "#2563eb", width: "40%" }} />
                    <div style={{ height: 50, borderRadius: 6, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }} />
                  </div>
                </div>
                <div style={{ padding: "1.5rem" }}>
                  <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: "1.15rem", color: "#f1f5f9" }}>{c.name}</div>
                  <div style={{ fontSize: ".7rem", color: "#64748b", fontFamily: "'JetBrains Mono',monospace", marginBottom: ".75rem" }}>{c.category}</div>
                  <div style={{ fontSize: ".85rem", color: "#64748b", marginBottom: "1rem" }}>{c.desc}</div>
                  <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
                    {c.tags.map(t => <span key={t} style={{ fontSize: ".65rem", fontFamily: "'JetBrains Mono',monospace", color: "#60a5fa", background: "rgba(37,99,235,0.1)", border: "1px solid rgba(59,130,246,0.25)", padding: ".2rem .6rem", borderRadius: 20 }}>{t}</span>)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
