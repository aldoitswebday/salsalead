import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "800"],
});

export const metadata: Metadata = {
  title: "Salsa Lead — 12 social-floor combinations for salsa leaders",
  description:
    "Stop dancing the same 5 moves. 12 social-floor combinations, broken down step by step.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#110e0c",
};

const animBootScript = `document.documentElement.classList.add("js-anim");setTimeout(function(){if(!window.__animReady)document.documentElement.classList.remove("js-anim")},4000);`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script below adds a class to <html>
    // before React hydrates.
    <html
      lang="en"
      className={`${inter.variable} ${display.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Hide animated elements before first paint (see globals.css). If GSAP
            hasn't started after 4s, show everything anyway. */}
        <script dangerouslySetInnerHTML={{ __html: animBootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
