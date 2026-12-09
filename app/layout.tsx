import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Mukta, Rozha_One } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

// Mukta (Ek Type) for reading; Rozha One, a high-contrast display serif, for
// headlines. Both cover Latin and Devanagari.
const body = Mukta({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body-nf",
  display: "swap",
});

const display = Rozha_One({
  subsets: ["latin", "devanagari"],
  weight: "400",
  variable: "--font-display-nf",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ScholarPath — Find scholarships that may fit you",
    template: "%s | ScholarPath",
  },
  description:
    "Understand scholarship rules and find support for undergraduate and postgraduate study in India.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#13121b",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>
        <SiteHeader />
        {children}
        <footer className="band band-ink mt-12">
          <div className="band-inner flex flex-col gap-2 py-6 text-sm sm:flex-row sm:items-baseline sm:justify-between">
            <p className="font-display text-lg text-brand">ScholarPath</p>
            <p className="max-w-xl text-muted">
              Helps you understand published rules. Providers make the final
              decision. Always confirm details on the official portal.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
