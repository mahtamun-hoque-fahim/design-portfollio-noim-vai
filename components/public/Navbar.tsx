"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 5%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "64px",
        background: "rgba(7,9,15,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <Link
        href="/"
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 800,
          fontSize: "1.25rem",
          letterSpacing: ".08em",
          color: "#f1f5f9",
          textDecoration: "none",
        }}
      >
        MAHTAMUN<span style={{ color: "#3b82f6" }}>.</span>
      </Link>

      <ul style={{ display: "flex", gap: "2rem", listStyle: "none" }}>
        {[
          { href: "/portfolio", label: "Portfolio" },
          { href: "/reviews", label: "Reviews" },
          { href: "/contact", label: "Contact" },
        ].map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              style={{
                color: pathname === href ? "#f1f5f9" : "#64748b",
                textDecoration: "none",
                fontSize: ".875rem",
                fontWeight: 400,
                transition: "color .2s",
              }}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href="/contact"
        style={{
          background: "#2563eb",
          color: "#fff",
          padding: ".5rem 1.25rem",
          borderRadius: "6px",
          textDecoration: "none",
          fontSize: ".875rem",
          fontWeight: 500,
        }}
      >
        Book a Meeting
      </Link>
    </nav>
  );
}
