import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lazy Hair Day — Effortless Headbands for Busy Days",
  description:
    "Lazy Hair Day makes it easy to look put together in seconds with soft, comfortable headbands designed for busy women, moms, teachers, and gym days.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[var(--color-page-bg)] text-[var(--color-page-ink)]">
        {children}
      </body>
    </html>
  );
}

