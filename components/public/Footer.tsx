import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ padding: "60px 5% 40px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", gap: "60px", marginBottom: "60px" }}>
          <div>
            <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "1.1rem", color: "#f1f5f9", display: "block", marginBottom: "1rem" }}>
              MAHTAMUN<span style={{ color: "#3b82f6" }}>.</span>
            </span>
            <p style={{ fontSize: ".85rem", color: "#64748b", lineHeight: 1.7, maxWidth: 220 }}>
              Crafting bold visual identities and memorable brand experiences for ambitious companies across Bangladesh.
            </p>
          </div>
          <div>
            <h4 style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".65rem", color: "#64748b", letterSpacing: ".15em", textTransform: "uppercase", marginBottom: "1.25rem" }}>Navigation</h4>
            {[["/" ,"Home"], ["/portfolio","Portfolio"], ["/reviews","Reviews"], ["/contact","Contact"], ["/contact","Book a Meeting"]].map(([href, label]) => (
              <Link key={label} href={href} style={{ display: "block", color: "#64748b", textDecoration: "none", fontSize: ".875rem", marginBottom: ".6rem" }}>{label}</Link>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".65rem", color: "#64748b", letterSpacing: ".15em", textTransform: "uppercase", marginBottom: "1.25rem" }}>Connect</h4>
            {[["https://instagram.com","Instagram"],["https://behance.net","Behance"],["https://dribbble.com","Dribbble"]].map(([href, label]) => (
              <Link key={label} href={href} target="_blank" style={{ display: "block", color: "#64748b", textDecoration: "none", fontSize: ".875rem", marginBottom: ".6rem" }}>{label}</Link>
            ))}
            <span style={{ display: "block", color: "#64748b", fontSize: ".875rem" }}>mahtamunhoquefahim@pm.me</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "2rem", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
          <p style={{ fontSize: ".75rem", color: "#64748b" }}>© 2024 Mahtamun. All rights reserved.</p>
          <p style={{ fontSize: ".75rem", color: "#64748b" }}>Designed with passion in Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}
