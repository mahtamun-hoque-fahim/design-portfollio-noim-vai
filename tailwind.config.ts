import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#07090f",
        surface: "#0d1017",
        surface2: "#111520",
        blue: {
          DEFAULT: "#2563eb",
          bright: "#3b82f6",
          glow: "#60a5fa",
          dim: "#1d4ed8",
          faint: "rgba(37,99,235,0.08)",
          border: "rgba(59,130,246,0.25)",
        },
        amber: "#f59e0b",
        muted: {
          DEFAULT: "#64748b",
          2: "#334155",
        },
        text: "#e2e8f0",
      },
      fontFamily: {
        condensed: ["'Barlow Condensed'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
