import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "camp: retired, superseded by nuthatch",
  description:
    "camp and Amp have been retired. Their functionality is now provided by nuthatch (nuthatch-indexer.com): index any contract's events into a local SQL database.",
  openGraph: {
    title: "camp: retired, superseded by nuthatch",
    description:
      "camp and Amp have been retired. Use nuthatch (nuthatch-indexer.com) instead.",
  },
};

// Dark olive is the default. Only a saved "day" choice switches to paper, and it is
// applied before first paint so the page never flashes the wrong theme.
const themeScript = `(function(){try{if(localStorage.getItem("olive-theme")==="day"){document.documentElement.setAttribute("data-olive-theme","day");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
