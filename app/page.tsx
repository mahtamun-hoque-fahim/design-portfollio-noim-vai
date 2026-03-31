import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <section style={{ minHeight: "100vh", padding: "120px 5% 80px", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(37,99,235,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(37,99,235,0.04) 1px,transparent 1px)", backgroundSize: "60px 60px", maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%,black 0%,transparent 70%)" }} />
          <div style={{ position: "absolute", top: "-10%", right: "-5%", width: 600, height: 600, background: "radial-gradient(ellipse,rgba(37,99,235,0.18) 0%,transparent 65%)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: "10%", left: "-10%", width: 400, height: 400, background: "radial-gradient(ellipse,rgba(245,158,11,0.06) 0%,transparent 65%)", pointerEvents: "none" }} />

          <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", position: "relative", zIndex: 2, width: "100%" }}>
            <div className="fade-in d1">
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".75rem", color: "#3b82f6", letterSpacing: ".15em", textTransform: "uppercase", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: ".5rem" }}>
                <span style={{ display: "inline-block", width: 24, height: 1, background: "#3b82f6" }} />
                Brand Identity Designer · Bangladesh
              </div>
              <h1 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 900, fontSize: "clamp(3.5rem,7vw,6rem)", lineHeight: .95, letterSpacing: "-.01em", color: "#f1f5f9", marginBottom: "2rem", fontStyle: "italic" }}>
                Your Brand<br />Isn't the<br /><span style={{ color: "#3b82f6", fontStyle: "normal" }}>Problem.</span><br />The Design Is.
              </h1>
              <p style={{ color: "#64748b", fontSize: "1.1rem", lineHeight: 1.7, maxWidth: 480, marginBottom: "2.5rem" }}>
                You built something real. But every time you hand over a business card or share your link, something feels <strong style={{ color: "#e2e8f0", fontWeight: 500 }}>off</strong>. I turn that feeling into a brand people actually remember.
              </p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <Link href="/portfolio" style={{ background: "#2563eb", color: "#fff", padding: ".75rem 1.75rem", borderRadius: 6, textDecoration: "none", fontSize: ".9rem", fontWeight: 500 }}>See the Work →</Link>
                <Link href="/contact" style={{ background: "transparent", color: "#e2e8f0", padding: ".75rem 1.75rem", borderRadius: 6, border: "1px solid #334155", textDecoration: "none", fontSize: ".9rem" }}>Book a Free Call</Link>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "2.5rem", paddingTop: "2.5rem", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                {[["47+","Brands Transformed"],["300%","Avg Brand Recall Lift"],["5★","Client Satisfaction"]].map(([num, label], i) => (
                  <>
                    {i > 0 && <div key={`div${i}`} style={{ width: 1, height: 36, background: "#334155" }} />}
                    <div key={num} style={{ textAlign: "center" }}>
                      <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "1.8rem", color: "#f1f5f9", lineHeight: 1 }}>{num}</div>
                      <div style={{ fontSize: ".7rem", color: "#64748b", textTransform: "uppercase", letterSpacing: ".1em", marginTop: ".25rem" }}>{label}</div>
                    </div>
                  </>
                ))}
              </div>
            </div>

            {/* Hero visual cards */}
            <div className="fade-in d3" style={{ position: "relative" }}>
              <div style={{ position: "absolute", top: -16, left: "50%", transform: "translateX(-50%)", background: "rgba(37,99,235,0.15)", border: "1px solid rgba(59,130,246,0.25)", borderRadius: 20, padding: ".35rem 1rem", fontSize: ".75rem", color: "#60a5fa", whiteSpace: "nowrap", backdropFilter: "blur(8px)", zIndex: 10 }}>✦ Currently accepting clients</div>
              <div style={{ position: "relative", height: 440 }}>
                {/* Card 1 */}
                <div style={{ position: "absolute", width: 320, height: 220, top: 0, right: 0, background: "linear-gradient(135deg,#0f1726,#162040)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.07)", zIndex: 3, padding: 20, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".65rem", color: "#3b82f6", letterSpacing: ".1em", textTransform: "uppercase", opacity: .7 }}>Brand Identity · 2024</div>
                    <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: "1.3rem", color: "#f1f5f9", marginTop: 4 }}>Nexus Studio</div>
                    <div style={{ fontSize: ".75rem", color: "#64748b", lineHeight: 1.5, marginTop: 4 }}>Complete visual identity system — logo, type system, marketing collateral</div>
                  </div>
                  <div>
                    <div style={{ height: 3, borderRadius: 2, background: "linear-gradient(90deg,#2563eb,#60a5fa)", marginBottom: 8 }} />
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <div><div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "1.8rem", color: "#60a5fa" }}>300%</div><div style={{ fontSize: ".65rem", color: "#64748b" }}>Brand recall</div></div>
                      <div><div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "1.8rem", color: "#60a5fa" }}>Q1</div><div style={{ fontSize: ".65rem", color: "#64748b" }}>Delivered</div></div>
                    </div>
                  </div>
                </div>
                {/* Card 2 */}
                <div style={{ position: "absolute", width: 260, height: 180, top: 120, left: 0, background: "linear-gradient(135deg,#0c1420,#0f1a30)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.07)", zIndex: 2, transform: "rotate(-2deg)", padding: 20, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".65rem", color: "#3b82f6", opacity: .7, letterSpacing: ".1em", textTransform: "uppercase" }}>Packaging · Design Studio</div>
                    <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: "1.2rem", color: "#f1f5f9", marginTop: 4 }}>Prism Creative</div>
                    <div style={{ fontSize: ".75rem", color: "#64748b", marginTop: 4 }}>Premium cosmetics packaging system</div>
                  </div>
                  <div style={{ height: 3, borderRadius: 2, background: "linear-gradient(90deg,#2563eb,#60a5fa)", width: "60%" }} />
                </div>
                {/* Card 3 */}
                <div style={{ position: "absolute", width: 200, height: 140, bottom: 20, right: 20, background: "linear-gradient(135deg,#0a1020,#0d1528)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.07)", zIndex: 1, transform: "rotate(1.5deg)", padding: 20, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".65rem", color: "#3b82f6", opacity: .7, letterSpacing: ".1em", textTransform: "uppercase" }}>Digital · Agency</div>
                    <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#f1f5f9", marginTop: 4 }}>Lunar Agency</div>
                  </div>
                  <div style={{ height: 3, borderRadius: 2, background: "linear-gradient(90deg,#f59e0b,#fbbf24)", width: "80%" }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div style={{ padding: "3rem 0", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)", overflow: "hidden" }}>
          <div className="animate-marquee" style={{ display: "flex", gap: "4rem", whiteSpace: "nowrap" }}>
            {["Logo Design","Brand Identity","Visual Systems","Marketing Collateral","Brand Guidelines","Packaging Design","UI / UX Design","Social Media Kits","Logo Design","Brand Identity","Visual Systems","Marketing Collateral","Brand Guidelines","Packaging Design","UI / UX Design","Social Media Kits"].map((item, i) => (
              <span key={i} style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#334155", letterSpacing: ".05em", textTransform: "uppercase", flexShrink: 0 }}>
                {item}
                {i < 15 && <span style={{ color: "rgba(59,130,246,0.4)", marginLeft: "4rem" }}>✦</span>}
              </span>
            ))}
          </div>
        </div>

        {/* PAIN SECTION */}
        <section style={{ padding: "100px 5%", background: "var(--surface)", position: "relative" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg,transparent,rgba(59,130,246,0.25),transparent)" }} />
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".7rem", color: "#3b82f6", letterSpacing: ".15em", textTransform: "uppercase", marginBottom: "1rem" }}>// The Problem</div>
            <h2 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "clamp(2rem,4vw,3.2rem)", lineHeight: 1.05, color: "#f1f5f9", marginBottom: "1rem", maxWidth: 600 }}>You know your brand is letting you down.</h2>
            <p style={{ color: "#64748b", fontSize: "1rem", maxWidth: 520, marginBottom: "3rem", lineHeight: 1.7 }}>You just can't put your finger on exactly why. Here's what I hear from almost every client before we start working together:</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5px", background: "#334155", borderRadius: 12, overflow: "hidden" }}>
              {[
                { icon: "😶", title: '"People forget us instantly"', body: "You put the effort in but clients can't describe what you look like 24 hours later. Your brand has no anchor, nothing to hold onto." },
                { icon: "💸", title: '"We look cheap for our price"', body: "Your work is premium, but your visuals scream budget. You're losing deals before the conversation even starts." },
                { icon: "🤝", title: '"Clients doubt us at first glance"', body: "Inconsistent fonts, logos that look different everywhere, no coherent system. It signals disorganization before you open your mouth." },
              ].map(({ icon, title, body }) => (
                <div key={title} style={{ background: "var(--surface)", padding: "2rem 1.75rem" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(37,99,235,0.08)", border: "1px solid rgba(59,130,246,0.25)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem", fontSize: "1rem" }}>{icon}</div>
                  <h3 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#f1f5f9", marginBottom: ".5rem" }}>{title}</h3>
                  <p style={{ fontSize: ".875rem", color: "#64748b", lineHeight: 1.65 }}>{body}</p>
                  <span style={{ display: "block", color: "#3b82f6", fontSize: ".75rem", marginTop: "1rem", fontFamily: "'JetBrains Mono',monospace" }}>→ fixable</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section style={{ padding: "100px 5%" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".7rem", color: "#3b82f6", letterSpacing: ".15em", textTransform: "uppercase", marginBottom: "1rem" }}>// How It Works</div>
              <h2 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "clamp(2rem,4vw,3rem)", lineHeight: 1.05, color: "#f1f5f9", marginBottom: "1.5rem" }}>Simple. Transparent. <span style={{ color: "#3b82f6" }}>Effective.</span></h2>
              <p style={{ color: "#64748b", lineHeight: 1.8, fontSize: "1rem", marginBottom: "1.5rem" }}>No disappearing for three weeks, no surprise revision limits, no jargon-heavy decks that confuse more than they clarify.</p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: ".75rem", marginTop: "2rem" }}>
                {["One point of contact — me, start to finish","Weekly progress updates, always","Unlimited revisions until it's right","Files delivered in every format you'll ever need","Brand guidelines so your team stays consistent"].map(item => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: ".75rem", fontSize: ".9rem", color: "#e2e8f0" }}>
                    <span style={{ color: "#3b82f6", fontFamily: "'JetBrains Mono',monospace", flexShrink: 0, marginTop: 2 }}>→</span>{item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              {[["01","Discovery Call","Free 30-minute session. I learn about your business, audience, competitors, and where you want to be. No sales pitch."],["02","Research & Concept","Deep dive into your market. Moodboards, direction decks, rationale. You understand every decision before we execute."],["03","Design & Refine","Iterative design with your feedback at every stage. Nothing gets finished until you love it."],["04","Final Delivery","Complete file handoff — source files, exports, brand guidelines document. You own everything, forever."]].map(([num, title, desc]) => (
                <div key={num} style={{ display: "flex", gap: "1.5rem", padding: "1.5rem 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "2.5rem", color: "#334155", lineHeight: 1, minWidth: 48 }}>{num}</div>
                  <div>
                    <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#f1f5f9", marginBottom: ".35rem" }}>{title}</div>
                    <div style={{ fontSize: ".85rem", color: "#64748b", lineHeight: 1.6 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SELECTED WORK */}
        <section style={{ padding: "100px 5%", background: "var(--surface)" }} id="work">
          <div style={{ height: 1, background: "linear-gradient(90deg,transparent,rgba(59,130,246,0.25),transparent)", marginBottom: 80 }} />
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem" }}>
              <div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".7rem", color: "#3b82f6", letterSpacing: ".15em", textTransform: "uppercase", marginBottom: "1rem" }}>// Selected Work</div>
                <h2 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "clamp(2rem,4vw,3rem)", color: "#f1f5f9" }}>Our <span style={{ color: "#3b82f6" }}>Portfolio</span></h2>
              </div>
              <Link href="/portfolio" style={{ color: "#60a5fa", textDecoration: "none", fontSize: ".875rem", fontFamily: "'JetBrains Mono',monospace" }}>View all clients →</Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gridTemplateRows: "auto auto", gap: "1.5px", background: "#334155", borderRadius: 16, overflow: "hidden" }}>
              {/* Featured */}
              <div style={{ background: "#07090f", gridRow: "span 2" }}>
                <div style={{ width: "100%", aspectRatio: "4/3", background: "linear-gradient(135deg,#0d1420 0%,#111c30 50%,#0f1828 100%)", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: "65%", display: "flex", flexDirection: "column", gap: ".5rem", opacity: .6 }}>
                    <div style={{ height: 4, borderRadius: 2, background: "#2563eb", width: "40%" }} />
                    <div style={{ height: 4, borderRadius: 2, background: "rgba(255,255,255,0.2)", width: "70%" }} />
                    <div style={{ height: 60, borderRadius: 6, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }} />
                    <div style={{ height: 4, borderRadius: 2, background: "rgba(255,255,255,0.2)", width: "50%" }} />
                  </div>
                </div>
                <div style={{ padding: "1.5rem" }}>
                  <div style={{ width: 32, height: 32, borderRadius: 6, background: "#111520", border: "1px solid rgba(255,255,255,0.08)", display: "inline-block", marginBottom: ".75rem" }} />
                  <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#f1f5f9" }}>Nexus Studio</div>
                  <div style={{ fontSize: ".75rem", color: "#64748b", fontFamily: "'JetBrains Mono',monospace", marginBottom: ".75rem" }}>Creative Agency</div>
                  <div style={{ fontSize: ".85rem", color: "#64748b", lineHeight: 1.6, marginBottom: "1rem" }}>Complete brand identity and visual system for a forward-thinking creative agency. Increased brand recognition by 300% in Q1.</div>
                  <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
                    {["Brand Identity","Logo Design","Brand Guidelines"].map(t => <span key={t} style={{ fontSize: ".65rem", fontFamily: "'JetBrains Mono',monospace", color: "#60a5fa", background: "rgba(37,99,235,0.1)", border: "1px solid rgba(59,130,246,0.25)", padding: ".2rem .6rem", borderRadius: 20 }}>{t}</span>)}
                  </div>
                </div>
              </div>
              {/* Card 2 */}
              {[{name:"Prism Creative",type:"Design Studio",desc:"Premium packaging design for an artisan cosmetics brand.",tags:["Packaging","Visual Identity"]},{name:"Lunar Agency",type:"Digital Agency",desc:"Bold typographic campaign for a cutting-edge digital agency.",tags:["Typography","Campaign"]}].map(c => (
                <div key={c.name} style={{ background: "#07090f" }}>
                  <div style={{ width: "100%", aspectRatio: "16/10", background: "linear-gradient(135deg,#0d1420,#111c30)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: "65%", opacity: .5 }}>
                      <div style={{ height: 4, borderRadius: 2, background: "#2563eb", width: "40%", marginBottom: 8 }} />
                      <div style={{ height: 50, borderRadius: 6, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }} />
                    </div>
                  </div>
                  <div style={{ padding: "1.25rem" }}>
                    <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: "1rem", color: "#f1f5f9" }}>{c.name}</div>
                    <div style={{ fontSize: ".7rem", color: "#64748b", fontFamily: "'JetBrains Mono',monospace", marginBottom: ".5rem" }}>{c.type}</div>
                    <div style={{ fontSize: ".8rem", color: "#64748b", marginBottom: ".75rem" }}>{c.desc}</div>
                    <div style={{ display: "flex", gap: ".5rem" }}>
                      {c.tags.map(t => <span key={t} style={{ fontSize: ".6rem", fontFamily: "'JetBrains Mono',monospace", color: "#60a5fa", background: "rgba(37,99,235,0.1)", border: "1px solid rgba(59,130,246,0.25)", padding: ".15rem .5rem", borderRadius: 20 }}>{t}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section style={{ padding: "100px 5%" }} id="reviews">
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem" }}>
              <div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".7rem", color: "#3b82f6", letterSpacing: ".15em", textTransform: "uppercase", marginBottom: "1rem" }}>// Social Proof</div>
                <h2 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "clamp(2rem,4vw,3rem)", color: "#f1f5f9" }}>Client <span style={{ color: "#3b82f6" }}>Reviews</span></h2>
              </div>
              <Link href="/reviews" style={{ color: "#60a5fa", textDecoration: "none", fontSize: ".875rem", fontFamily: "'JetBrains Mono',monospace" }}>All reviews →</Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1px", background: "#334155", borderRadius: 12, overflow: "hidden" }}>
              {[
                { initials: "AR", color: "#2563eb", name: "Arif Rahman", role: "CEO, Nexus Studio", quote: "Transformative work that exceeded every expectation. Mahtamun didn't just design a logo — he decoded what our agency stands for and made it visible." },
                { initials: "NS", color: "#7c3aed", name: "Nadia Sultana", role: "Marketing Director, Prism Creative", quote: "Our product line was completely transformed. The packaging design elevated us to shelf-ready in a way we didn't think was achievable in the timeline." },
                { initials: "KH", color: "#0f766e", name: "Kamal Hassan", role: "Founder, Lunar Agency", quote: "Bold designs that drove real business results. We closed two major clients the week after our rebrand launched. The ROI was immediate." },
              ].map(r => (
                <div key={r.name} style={{ background: "#07090f", padding: "2rem" }}>
                  <div style={{ display: "flex", gap: 3, marginBottom: "1.25rem" }}>{"★★★★★".split("").map((s,i) => <span key={i} style={{ color: "#f59e0b" }}>{s}</span>)}</div>
                  <p style={{ fontSize: ".95rem", color: "#e2e8f0", lineHeight: 1.75, marginBottom: "1.5rem", fontStyle: "italic", paddingLeft: "1rem", borderLeft: "2px solid rgba(59,130,246,0.25)" }}>&ldquo;{r.quote}&rdquo;</p>
                  <div style={{ display: "flex", alignItems: "center", gap: ".75rem" }}>
                    <div style={{ width: 38, height: 38, borderRadius: "50%", background: `linear-gradient(135deg,${r.color},#60a5fa)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: ".9rem", color: "#fff", flexShrink: 0 }}>{r.initials}</div>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: ".9rem", color: "#f1f5f9" }}>{r.name}</div>
                      <div style={{ fontSize: ".75rem", color: "#64748b" }}>{r.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: "120px 5%", position: "relative", overflow: "hidden" }} id="contact">
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 80% at 50% 50%,rgba(37,99,235,0.1) 0%,transparent 70%)" }} />
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg,transparent,rgba(59,130,246,0.25),transparent)" }} />
          <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 2 }}>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".7rem", color: "#3b82f6", letterSpacing: ".15em", textTransform: "uppercase", marginBottom: "1rem", display: "flex", justifyContent: "center", alignItems: "center", gap: ".5rem" }}>// Let&rsquo;s Build Something</div>
            <h2 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 900, fontSize: "clamp(2.5rem,6vw,4.5rem)", lineHeight: .95, color: "#f1f5f9", marginBottom: "1.5rem", fontStyle: "italic" }}>
              Your Brand<br />Deserves to be <span style={{ color: "#3b82f6", fontStyle: "normal" }}>Remembered.</span>
            </h2>
            <p style={{ color: "#64748b", fontSize: "1rem", marginBottom: "2.5rem", lineHeight: 1.7 }}>Whether you&rsquo;re starting from scratch or know your current brand isn&rsquo;t doing you justice — let&rsquo;s talk. The first call is free, and there&rsquo;s no obligation.</p>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: ".75rem" }}>
              <Link href="/contact" style={{ background: "#2563eb", color: "#fff", padding: "1rem 2.5rem", borderRadius: 8, textDecoration: "none", fontSize: "1rem", fontWeight: 500 }}>Book a Free Discovery Call</Link>
              <span style={{ fontSize: ".8rem", color: "#64748b", fontFamily: "'JetBrains Mono',monospace" }}>// or email: mahtamunhoquefahim@pm.me</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
