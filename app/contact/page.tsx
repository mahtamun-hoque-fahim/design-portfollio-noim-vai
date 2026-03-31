"use client";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (res.ok) { setStatus("sent"); setForm({ name: "", email: "", subject: "", message: "" }); }
      else setStatus("error");
    } catch { setStatus("error"); }
  };

  const inputStyle = { width: "100%", background: "#0d1017", border: "1px solid #334155", borderRadius: 8, padding: ".75rem 1rem", color: "#e2e8f0", fontSize: ".9rem", fontFamily: "'DM Sans',sans-serif", outline: "none" };
  const labelStyle = { fontSize: ".75rem", color: "#64748b", fontFamily: "'JetBrains Mono',monospace", letterSpacing: ".1em", textTransform: "uppercase" as const, display: "block", marginBottom: ".5rem" };

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 100, minHeight: "100vh" }}>
        <div style={{ padding: "60px 5% 100px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".7rem", color: "#3b82f6", letterSpacing: ".15em", textTransform: "uppercase", marginBottom: "1rem" }}>// Get In Touch</div>
          <h1 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 900, fontSize: "clamp(2.5rem,5vw,4rem)", color: "#f1f5f9", lineHeight: .95, marginBottom: "1rem", fontStyle: "italic" }}>
            Let&rsquo;s Build Something<br /><span style={{ color: "#3b82f6", fontStyle: "normal" }}>Together</span>
          </h1>
          <p style={{ color: "#64748b", fontSize: "1rem", maxWidth: 480, marginBottom: "3rem", lineHeight: 1.7 }}>Whether you have a project in mind, want to discuss a collaboration, or just want to say hello — I&rsquo;d love to hear from you.</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 60 }}>
            {/* Left */}
            <div>
              <div style={{ marginBottom: "2rem" }}>
                <div style={labelStyle}>Email</div>
                <a href="mailto:mahtamunhoquefahim@pm.me" style={{ color: "#3b82f6", textDecoration: "none", fontSize: ".95rem" }}>mahtamunhoquefahim@pm.me</a>
              </div>
              <div style={{ marginBottom: "2rem" }}>
                <div style={labelStyle}>WhatsApp</div>
                <a href="https://wa.me/8801795931345" style={{ color: "#3b82f6", textDecoration: "none", fontSize: ".95rem" }}>+880 1795 931345</a>
              </div>
              <div>
                <div style={labelStyle}>Social</div>
                <div style={{ display: "flex", gap: ".75rem", marginTop: ".5rem" }}>
                  {[["Instagram","https://instagram.com"],["Behance","https://behance.net"],["Dribbble","https://dribbble.com"]].map(([label, href]) => (
                    <a key={label} href={href} target="_blank" style={{ padding: ".4rem .9rem", borderRadius: 6, border: "1px solid #334155", color: "#64748b", textDecoration: "none", fontSize: ".8rem", transition: "all .2s" }}>{label}</a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                <div>
                  <label style={labelStyle}>Your Name</label>
                  <input style={inputStyle} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="John Doe" />
                </div>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input style={inputStyle} type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required placeholder="john@company.com" />
                </div>
              </div>
              <div style={{ marginBottom: "1rem" }}>
                <label style={labelStyle}>Subject</label>
                <input style={inputStyle} value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} placeholder="Brand Identity Project" />
              </div>
              <div style={{ marginBottom: "1.5rem" }}>
                <label style={labelStyle}>Message</label>
                <textarea style={{ ...inputStyle, height: 160, resize: "vertical" }} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} required placeholder="Tell me about your project..." />
              </div>
              <button type="submit" disabled={status === "sending"} style={{ background: status === "sent" ? "#16a34a" : "#2563eb", color: "#fff", padding: ".85rem 2rem", borderRadius: 8, border: "none", fontSize: ".9rem", fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", width: "100%" }}>
                {status === "idle" && "Send Message"}
                {status === "sending" && "Sending..."}
                {status === "sent" && "Message Sent ✓"}
                {status === "error" && "Error — try again"}
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
