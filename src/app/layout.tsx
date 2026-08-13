import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NMCR AI Agency | Bilingual AI Agents for Real Estate Brokers | UAE & GCC",
  description:
    "Your AI agent answers every call and WhatsApp enquiry 24/7 in English & Arabic, qualifies buyers, and books viewings for real estate brokerages across the UAE, KSA and the GCC. Free lead-response audit.",
  keywords:
    "real estate AI Dubai, AI agent for brokers, Property Finder lead response, Bayut lead automation, bilingual AI receptionist UAE, WhatsApp lead qualification, real estate lead automation GCC",
  authors: [{ name: "NMCR AI Agency" }],
  openGraph: {
    type: "website",
    siteName: "NMCR AI Agency",
    title: "NMCR AI Agency | Bilingual AI Agents for Real Estate Brokers",
    description:
      "Stop losing AED 40,000 commissions to slow replies. Your AI agent answers every call and WhatsApp lead 24/7 — in English & Arabic — and books the viewing before another broker can.",
    url: "https://nmcragency.com",
    locale: "en_AE",
  },
  twitter: {
    card: "summary_large_image",
    title: "NMCR AI Agency | Bilingual AI Agents for Real Estate Brokers",
    description:
      "Stop losing commissions to slow replies. Your AI agent answers every call & WhatsApp lead 24/7 in English & Arabic.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
