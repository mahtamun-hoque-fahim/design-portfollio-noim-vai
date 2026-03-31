import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div style={{ minHeight: "100vh", background: "#07090f", padding: "2rem" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "3rem" }}>
          <div>
            <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "1.5rem", color: "#f1f5f9" }}>MAHTAMUN<span style={{ color: "#3b82f6" }}>.</span> Admin</div>
            <div style={{ fontSize: ".75rem", color: "#64748b", fontFamily: "'JetBrains Mono',monospace" }}>// dashboard</div>
          </div>
          <form action="/api/admin/logout" method="POST">
            <button style={{ background: "transparent", border: "1px solid #334155", color: "#64748b", padding: ".5rem 1rem", borderRadius: 6, cursor: "pointer", fontSize: ".8rem", fontFamily: "'DM Sans',sans-serif" }}>Logout</button>
          </form>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem", marginBottom: "3rem" }}>
          {[
            { label: "Messages", href: "/admin/messages", icon: "✉", desc: "View contact submissions" },
            { label: "Clients", href: "/admin/clients", icon: "🎨", desc: "Manage portfolio projects" },
            { label: "View Site", href: "/", icon: "↗", desc: "See the live portfolio" },
          ].map(card => (
            <Link key={card.label} href={card.href} style={{ background: "#0d1017", border: "1px solid #334155", borderRadius: 10, padding: "1.5rem", textDecoration: "none", display: "block", transition: "border-color .2s" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: ".75rem" }}>{card.icon}</div>
              <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#f1f5f9", marginBottom: ".25rem" }}>{card.label}</div>
              <div style={{ fontSize: ".8rem", color: "#64748b" }}>{card.desc}</div>
            </Link>
          ))}
        </div>

        <div style={{ background: "#0d1017", border: "1px solid #334155", borderRadius: 10, padding: "1.5rem" }}>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".7rem", color: "#64748b", marginBottom: "1rem" }}>// setup checklist</div>
          {["Add DATABASE_URL to Vercel env vars","Add ADMIN_PASSWORD to Vercel env vars","Add ADMIN_SECRET to Vercel env vars","Run: npx drizzle-kit push (after adding DB)","Upload real client images via admin → clients"].map(item => (
            <div key={item} style={{ display: "flex", gap: ".75rem", alignItems: "flex-start", marginBottom: ".5rem" }}>
              <span style={{ color: "#334155", fontFamily: "'JetBrains Mono',monospace", fontSize: ".8rem" }}>[ ]</span>
              <span style={{ fontSize: ".85rem", color: "#64748b" }}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
