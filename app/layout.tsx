import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mahamadicongo.com"),
  title: {
    default: "Mahamadi Congo | Fullstack & Cybersecurity",
    template: "%s | Mahamadi Congo"
  },
  description:
    "Mahamadi Congo — Fullstack JavaScript developer and cybersecurity specialist based in Berlin. Discover secure digital solutions, projects, and services.",
  openGraph: {
    title: "Mahamadi Congo | Fullstack & Cybersecurity",
    description:
      "Secure-first development and cybersecurity services by Mahamadi Congo. Explore dual expertise across software engineering and IT security.",
    url: "https://www.mahamadicongo.com",
    siteName: "Mahamadi Congo Portfolio",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    creator: "@mahamadicongo",
    title: "Mahamadi Congo | Fullstack & Cybersecurity",
    description:
      "Fullstack JavaScript developer and cybersecurity specialist based in Berlin."
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="bg-surface text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
