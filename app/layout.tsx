import type { Metadata, Viewport } from "next";
import { AppHeader } from "@/components/AppHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Word Builder | Fun English Phonics",
    template: "%s | Word Builder",
  },
  description:
    "A playful, child-friendly English phonics app for building and practising beginner words.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFF9EE",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main-content"
          className="fixed left-3 top-3 z-50 -translate-y-24 rounded-xl bg-ink px-4 py-3 font-bold text-white focus:translate-y-0"
        >
          Skip to content
        </a>
        <AppHeader />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <footer className="px-4 py-6 text-center text-sm font-semibold text-slate-500">
          Made for little word builders <span aria-hidden="true">🌱</span>
        </footer>
      </body>
    </html>
  );
}
