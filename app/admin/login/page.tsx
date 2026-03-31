"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    if (res.ok) router.push("/admin");
    else { setError("Invalid password"); setLoading(false); }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#07090f", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 360, background: "#0d1017", border: "1px solid #334155", borderRadius: 12, padding: "2.5rem" }}>
        <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "1.5rem", color: "#f1f5f9", marginBottom: ".25rem" }}>MAHTAMUN<span style={{ color: "#3b82f6" }}>.</span></div>
        <div style={{ fontSize: ".8rem", color: "#64748b", marginBottom: "2rem", fontFamily: "'JetBrains Mono',monospace" }}>// admin access</div>
        <form onSubmit={handleSubmit}>
          <label style={{ fontSize: ".7rem", color: "#64748b", fontFamily: "'JetBrains Mono',monospace", letterSpacing: ".1em", textTransform: "uppercase", display: "block", marginBottom: ".5rem" }}>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: "100%", background: "#111520", border: "1px solid #334155", borderRadius: 8, padding: ".75rem 1rem", color: "#e2e8f0", fontSize: ".9rem", outline: "none", marginBottom: "1rem", fontFamily: "'DM Sans',sans-serif" }} required placeholder="Enter admin password" />
          {error && <div style={{ color: "#ef4444", fontSize: ".8rem", marginBottom: ".75rem" }}>{error}</div>}
          <button type="submit" disabled={loading} style={{ width: "100%", background: "#2563eb", color: "#fff", padding: ".85rem", borderRadius: 8, border: "none", fontSize: ".9rem", fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>{loading ? "Signing in..." : "Sign In"}</button>
        </form>
      </div>
    </div>
  );
}
