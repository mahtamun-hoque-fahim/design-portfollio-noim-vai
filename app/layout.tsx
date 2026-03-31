import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MAHTAMUN — Brand Identity Designer",
  description: "Crafting bold visual identities and memorable brand experiences for ambitious companies across Bangladesh.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
