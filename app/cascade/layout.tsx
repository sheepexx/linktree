import type { Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import "./cascade.css";

/** Quicksand is Cascade's display face, as in the editor itself (OFL, see fonts/). */
const quicksand = localFont({
  src: [
    { path: "./fonts/quicksand-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/quicksand-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-quicksand",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090d",
  colorScheme: "dark",
};

export default function CascadeLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className={`cx-page min-h-screen ${quicksand.variable}`}>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-cx-coral px-3 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Skip to content
      </a>
      {children}
    </div>
  );
}
