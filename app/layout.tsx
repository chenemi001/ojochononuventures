import type { Metadata } from "next";
import { Geist, Geist_Mono, Dancing_Script } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Ojochononu Ventures Limited",
    template: "%s | Ojochononu Ventures Limited",
  },
  description:
    "Ojochononu Ventures Limited delivers dependable solutions in building construction, building materials and scaffolding, estate management, fumigation, interior and exterior decoration, farming, import and export, and general supply.",
  applicationName: "Ojochononu Ventures Limited",
  openGraph: {
    title: "Ojochononu Ventures Limited",
    description:
      "Building the future, one strong foundation at a time. Construction, property, supply and trading solutions.",
    siteName: "Ojochononu Ventures Limited",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${dancingScript.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
