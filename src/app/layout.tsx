import type { Metadata } from "next";
import { Fraunces, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

/* Fraunces carries the personality: a soft, slightly wonky serif that keeps the
   page from reading as another grotesk-on-white template. */
const display = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const sans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const title = `${profile.name} — ${profile.role}`;
const description =
  "Backend engineer in Almada, Portugal. Java & Spring, PostgreSQL and Docker, with full-stack reach in Next.js and React. Born in São Paulo, building in Portugal.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: profile.name }],
  keywords: [
    "backend developer",
    "Java",
    "Spring Boot",
    "PostgreSQL",
    "Docker",
    "Next.js",
    "Portugal",
    "Lisboa",
    profile.name,
  ],
  openGraph: { title, description, type: "profile", locale: "en_GB" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
