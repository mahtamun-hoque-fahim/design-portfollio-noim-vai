import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";

const reviews = [
  { initials: "AR", color: "#2563eb", name: "Arif Rahman", role: "CEO, Nexus Studio", rating: 5, short: "Transformative work that exceeded all expectations.", full: "Mahtamun didn't just design a logo — he decoded what our agency stands for and made it visible. The process was collaborative, fast, and the results were beyond what we imagined possible." },
  { initials: "NS", color: "#7c3aed", name: "Nadia Sultana", role: "Marketing Director, Prism Creative", rating: 5, short: "Our product line was completely transformed.", full: "The packaging design elevated us to shelf-ready in a way we didn't think was achievable in the timeline. Every detail was considered. Clients now comment on our packaging before our product." },
  { initials: "KH", color: "#0f766e", name: "Kamal Hassan", role: "Founder, Lunar Agency", rating: 5, short: "Bold designs that drove real business results.", full: "We closed two major clients the week after our rebrand launched. The ROI was immediate. Mahtamun understood our audience better than we did, and it showed in every deliverable." },
];

export default function ReviewsPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 100, minHeight: "100vh" }}>
        <div style={{ padding: "60px 5% 100px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".7rem", color: "#3b82f6", letterSpacing: ".15em", textTransform: "uppercase", marginBottom: "1rem" }}>// Social Proof</div>
          <h1 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "clamp(2.5rem,5vw,4rem)", color: "#f1f5f9", marginBottom: ".75rem" }}>Client <span style={{ color: "#3b82f6" }}>Reviews</span></h1>
          <p style={{ color: "#64748b", fontSize: "1rem", maxWidth: 480, marginBottom: "3rem", lineHeight: 1.7 }}>Hear from the brands we&rsquo;ve helped transform through design.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1px", background: "#334155", borderRadius: 12, overflow: "hidden" }}>
            {reviews.map(r => (
              <div key={r.name} style={{ background: "#07090f", padding: "2rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: ".75rem", marginBottom: "1.25rem" }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg,${r.color},#60a5fa)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, color: "#fff", flexShrink: 0 }}>{r.initials}</div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: ".9rem", color: "#f1f5f9" }}>{r.name}</div>
                    <div style={{ fontSize: ".75rem", color: "#64748b" }}>{r.role}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 3, marginBottom: "1rem" }}>{"★★★★★".split("").map((s,i) => <span key={i} style={{ color: "#f59e0b" }}>{s}</span>)}</div>
                <p style={{ fontSize: ".85rem", color: "#64748b", fontStyle: "italic", marginBottom: ".75rem" }}>&ldquo;{r.short}&rdquo;</p>
                <p style={{ fontSize: ".85rem", color: "#94a3b8", lineHeight: 1.7 }}>{r.full}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
