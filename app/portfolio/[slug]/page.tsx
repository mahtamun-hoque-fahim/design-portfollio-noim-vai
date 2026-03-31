import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import Link from "next/link";

const clientData: Record<string, any> = {
  "nexus-studio": {
    name: "Nexus Studio", category: "Creative Agency",
    description: "Nexus Studio needed a complete brand overhaul to match their ambitious vision. I crafted a comprehensive visual identity system that included everything from logo design to full marketing collateral.",
    role: "Lead Brand Designer",
    impact: "Increased brand recognition by 300% within the first quarter of launch.",
    contributions: ["Brand Identity","Logo Design","Marketing Collateral","Brand Guidelines"],
    images: ["/placeholder1.jpg","/placeholder2.jpg","/placeholder3.jpg"],
  },
  "prism-creative": {
    name: "Prism Creative", category: "Design Studio",
    description: "Premium packaging design system for an artisan cosmetics brand. Every touchpoint crafted to feel luxury.",
    role: "Packaging Designer",
    impact: "Product line launched to retail shelves within Q2.",
    contributions: ["Packaging Design","Visual Identity","Typography"],
    images: ["/placeholder1.jpg","/placeholder2.jpg"],
  },
  "lunar-agency": {
    name: "Lunar Agency", category: "Digital Agency",
    description: "Bold typographic campaign that repositioned Lunar as a cutting-edge digital-first agency.",
    role: "Creative Director",
    impact: "Two major enterprise clients onboarded post-rebrand.",
    contributions: ["Typography","Campaign Design","Brand Identity"],
    images: ["/placeholder1.jpg","/placeholder2.jpg"],
  },
};

export default function ClientPage({ params }: { params: { slug: string } }) {
  const client = clientData[params.slug];
  if (!client) return <div style={{ padding: 100, color: "#f1f5f9" }}>Client not found.</div>;

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 64, minHeight: "100vh" }}>
        {/* Hero banner */}
        <div style={{ width: "100%", height: 280, background: "linear-gradient(135deg,#0d1420,#111c30,#0f1828)", position: "relative", display: "flex", alignItems: "flex-end", padding: "0 5% 2rem" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 60% 40%,rgba(37,99,235,0.15),transparent 60%)" }} />
        </div>

        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 5% 100px", position: "relative" }}>
          {/* Client info row */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", marginTop: "-40px", marginBottom: "2rem", position: "relative", zIndex: 2 }}>
            <div style={{ width: 72, height: 72, borderRadius: 12, background: "#111520", border: "1px solid rgba(255,255,255,0.1)", flexShrink: 0 }} />
            <div>
              <h1 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "2rem", color: "#f1f5f9", lineHeight: 1 }}>{client.name}</h1>
              <div style={{ fontSize: ".85rem", color: "#64748b", marginTop: 4 }}>{client.category}</div>
            </div>
          </div>

          <Link href="/portfolio" style={{ color: "#64748b", textDecoration: "none", fontSize: ".8rem", fontFamily: "'JetBrains Mono',monospace", display: "inline-flex", alignItems: "center", gap: ".5rem", marginBottom: "3rem" }}>← Back to Clients</Link>

          {/* About */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, marginBottom: "4rem" }}>
            <div>
              <h2 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "1.5rem", color: "#f1f5f9", marginBottom: "1rem" }}>About My Work</h2>
              <p style={{ color: "#64748b", fontSize: ".95rem", lineHeight: 1.75, marginBottom: "1.5rem" }}>{client.description}</p>
              <div style={{ marginBottom: ".75rem" }}>
                <div style={{ fontSize: ".65rem", color: "#64748b", fontFamily: "'JetBrains Mono',monospace", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: ".35rem" }}>Role</div>
                <div style={{ fontWeight: 600, color: "#f1f5f9", fontSize: ".95rem" }}>{client.role}</div>
              </div>
              <div>
                <div style={{ fontSize: ".65rem", color: "#64748b", fontFamily: "'JetBrains Mono',monospace", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: ".35rem" }}>Impact</div>
                <div style={{ color: "#e2e8f0", fontSize: ".9rem" }}>{client.impact}</div>
              </div>
            </div>
            <div>
              <div style={{ fontSize: ".65rem", color: "#64748b", fontFamily: "'JetBrains Mono',monospace", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: "1rem" }}>Contributions</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: ".5rem" }}>
                {client.contributions.map((c: string) => (
                  <span key={c} style={{ fontSize: ".75rem", color: "#60a5fa", background: "rgba(37,99,235,0.1)", border: "1px solid rgba(59,130,246,0.25)", padding: ".35rem .9rem", borderRadius: 20, fontFamily: "'JetBrains Mono',monospace" }}>{c}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Gallery */}
          <h2 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "1.5rem", color: "#f1f5f9", marginBottom: "1.5rem" }}>Design Gallery</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem", marginBottom: "5rem" }}>
            {[1,2,3].map(i => (
              <div key={i} style={{ aspectRatio: "4/3", borderRadius: 10, background: "linear-gradient(135deg,#0d1420,#111c30)", border: "1px solid rgba(255,255,255,0.07)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ opacity: .4, textAlign: "center" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: "rgba(37,99,235,0.3)", margin: "0 auto 8px" }} />
                  <div style={{ fontSize: ".65rem", color: "#64748b", fontFamily: "'JetBrains Mono',monospace" }}>image {i}</div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: "center", padding: "4rem 2rem", background: "rgba(37,99,235,0.05)", borderRadius: 16, border: "1px solid rgba(59,130,246,0.15)" }}>
            <h3 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "2rem", color: "#f1f5f9", marginBottom: ".75rem" }}>Like What You See?</h3>
            <p style={{ color: "#64748b", marginBottom: "1.75rem" }}>Let&rsquo;s create something amazing for your brand.</p>
            <Link href="/contact" style={{ background: "#2563eb", color: "#fff", padding: ".85rem 2rem", borderRadius: 8, textDecoration: "none", fontSize: ".9rem", fontWeight: 500 }}>Book a Meeting</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
