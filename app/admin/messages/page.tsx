"use client";
import { useEffect, useState } from "react";

type Message = { id: number; name: string; email: string; subject: string | null; message: string; isRead: boolean | null; createdAt: string | null; };

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => { const res = await fetch("/api/admin/messages"); setMessages(await res.json()); setLoading(false); };
  useEffect(() => { load(); }, []);

  const markRead = async (id: number, isRead: boolean) => {
    await fetch("/api/admin/messages", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, isRead }) });
    load();
  };
  const del = async (id: number) => {
    if (!confirm("Delete this message?")) return;
    await fetch("/api/admin/messages", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  };

  return (
    <div style={{ minHeight: "100vh", background: "#07090f", padding: "2rem" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
          <a href="/admin" style={{ color: "#64748b", textDecoration: "none", fontSize: ".8rem", fontFamily: "'JetBrains Mono',monospace" }}>← dashboard</a>
          <h1 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "1.75rem", color: "#f1f5f9" }}>Messages</h1>
          <span style={{ background: "rgba(37,99,235,0.15)", color: "#60a5fa", padding: ".2rem .6rem", borderRadius: 20, fontSize: ".75rem", fontFamily: "'JetBrains Mono',monospace" }}>{messages.filter(m => !m.isRead).length} unread</span>
        </div>

        {loading && <div style={{ color: "#64748b" }}>Loading...</div>}
        {!loading && messages.length === 0 && <div style={{ color: "#64748b", textAlign: "center", padding: "4rem", background: "#0d1017", borderRadius: 10, border: "1px solid #334155" }}>No messages yet.</div>}

        <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "#334155", borderRadius: 10, overflow: "hidden" }}>
          {messages.map(m => (
            <div key={m.id} style={{ background: m.isRead ? "#0d1017" : "#0f1420", padding: "1.25rem 1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: ".5rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: ".75rem" }}>
                  {!m.isRead && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#3b82f6", flexShrink: 0 }} />}
                  <div style={{ fontWeight: 500, color: "#f1f5f9", fontSize: ".95rem" }}>{m.name}</div>
                  <div style={{ color: "#64748b", fontSize: ".8rem" }}>{m.email}</div>
                </div>
                <div style={{ display: "flex", gap: ".5rem", alignItems: "center" }}>
                  <div style={{ fontSize: ".75rem", color: "#64748b", fontFamily: "'JetBrains Mono',monospace" }}>{m.createdAt ? new Date(m.createdAt).toLocaleDateString() : ""}</div>
                  <button onClick={() => markRead(m.id, !m.isRead)} style={{ background: "transparent", border: "1px solid #334155", color: "#64748b", padding: ".25rem .6rem", borderRadius: 5, cursor: "pointer", fontSize: ".7rem", fontFamily: "'JetBrains Mono',monospace" }}>{m.isRead ? "unread" : "read"}</button>
                  <button onClick={() => del(m.id)} style={{ background: "transparent", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", padding: ".25rem .6rem", borderRadius: 5, cursor: "pointer", fontSize: ".7rem", fontFamily: "'JetBrains Mono',monospace" }}>del</button>
                </div>
              </div>
              {m.subject && <div style={{ fontSize: ".8rem", color: "#3b82f6", fontFamily: "'JetBrains Mono',monospace", marginBottom: ".5rem" }}>{m.subject}</div>}
              <div style={{ fontSize: ".875rem", color: "#94a3b8", lineHeight: 1.65 }}>{m.message}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
