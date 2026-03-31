"use client";
import { useEffect, useState } from "react";

type Client = { id: number; name: string; slug: string; category: string; isVisible: boolean | null; };

export default function AdminClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", slug: "", category: "", description: "", role: "", impact: "" });

  const load = async () => { const res = await fetch("/api/admin/clients"); setClients(await res.json()); setLoading(false); };
  useEffect(() => { load(); }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/admin/clients", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setShowForm(false); setForm({ name: "", slug: "", category: "", description: "", role: "", impact: "" }); load();
  };

  const del = async (id: number) => {
    if (!confirm("Delete client and all their images?")) return;
    await fetch("/api/admin/clients", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  };

  const inputStyle = { width: "100%", background: "#111520", border: "1px solid #334155", borderRadius: 8, padding: ".65rem .9rem", color: "#e2e8f0", fontSize: ".875rem", outline: "none", fontFamily: "'DM Sans',sans-serif" };
  const labelStyle = { fontSize: ".65rem", color: "#64748b", fontFamily: "'JetBrains Mono',monospace", letterSpacing: ".1em", textTransform: "uppercase" as const, display: "block", marginBottom: ".35rem" };

  return (
    <div style={{ minHeight: "100vh", background: "#07090f", padding: "2rem" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <a href="/admin" style={{ color: "#64748b", textDecoration: "none", fontSize: ".8rem", fontFamily: "'JetBrains Mono',monospace" }}>← dashboard</a>
            <h1 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "1.75rem", color: "#f1f5f9" }}>Clients</h1>
          </div>
          <button onClick={() => setShowForm(!showForm)} style={{ background: "#2563eb", color: "#fff", padding: ".6rem 1.25rem", borderRadius: 8, border: "none", cursor: "pointer", fontSize: ".875rem", fontFamily: "'DM Sans',sans-serif" }}>+ Add Client</button>
        </div>

        {showForm && (
          <form onSubmit={save} style={{ background: "#0d1017", border: "1px solid #334155", borderRadius: 10, padding: "1.5rem", marginBottom: "1.5rem" }}>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".7rem", color: "#3b82f6", marginBottom: "1.25rem" }}>// new client</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
              <div><label style={labelStyle}>Name</label><input style={inputStyle} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, "-") }))} required placeholder="Nexus Studio" /></div>
              <div><label style={labelStyle}>Slug</label><input style={inputStyle} value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} required placeholder="nexus-studio" /></div>
              <div><label style={labelStyle}>Category</label><input style={inputStyle} value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} required placeholder="Creative Agency" /></div>
            </div>
            <div style={{ marginBottom: "1rem" }}><label style={labelStyle}>Description</label><textarea style={{ ...inputStyle, height: 80, resize: "vertical" }} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.25rem" }}>
              <div><label style={labelStyle}>Role</label><input style={inputStyle} value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} placeholder="Lead Brand Designer" /></div>
              <div><label style={labelStyle}>Impact</label><input style={inputStyle} value={form.impact} onChange={e => setForm(f => ({ ...f, impact: e.target.value }))} placeholder="300% brand recall increase" /></div>
            </div>
            <div style={{ display: "flex", gap: ".75rem" }}>
              <button type="submit" style={{ background: "#2563eb", color: "#fff", padding: ".65rem 1.5rem", borderRadius: 8, border: "none", cursor: "pointer", fontSize: ".875rem", fontFamily: "'DM Sans',sans-serif" }}>Save Client</button>
              <button type="button" onClick={() => setShowForm(false)} style={{ background: "transparent", border: "1px solid #334155", color: "#64748b", padding: ".65rem 1.5rem", borderRadius: 8, cursor: "pointer", fontSize: ".875rem", fontFamily: "'DM Sans',sans-serif" }}>Cancel</button>
            </div>
          </form>
        )}

        {loading && <div style={{ color: "#64748b" }}>Loading...</div>}
        {!loading && clients.length === 0 && <div style={{ color: "#64748b", textAlign: "center", padding: "4rem", background: "#0d1017", borderRadius: 10, border: "1px solid #334155" }}>No clients yet. Add one above.</div>}

        <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "#334155", borderRadius: 10, overflow: "hidden" }}>
          {clients.map(c => (
            <div key={c.id} style={{ background: "#0d1017", padding: "1.25rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: "1.05rem", color: "#f1f5f9" }}>{c.name}</div>
                <div style={{ fontSize: ".75rem", color: "#64748b", fontFamily: "'JetBrains Mono',monospace" }}>{c.slug} · {c.category}</div>
              </div>
              <div style={{ display: "flex", gap: ".5rem" }}>
                <a href={`/portfolio/${c.slug}`} target="_blank" style={{ background: "transparent", border: "1px solid #334155", color: "#64748b", padding: ".35rem .75rem", borderRadius: 6, textDecoration: "none", fontSize: ".75rem", fontFamily: "'JetBrains Mono',monospace" }}>view ↗</a>
                <button onClick={() => del(c.id)} style={{ background: "transparent", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", padding: ".35rem .75rem", borderRadius: 6, cursor: "pointer", fontSize: ".75rem", fontFamily: "'JetBrains Mono',monospace" }}>delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
