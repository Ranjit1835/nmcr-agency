import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NMCR Tech | LinkedIn & Naukri Profile Makeovers | India & Global",
  description:
    "Get found by recruiters. We rewrite your LinkedIn and Naukri profiles with the keywords, headline and story recruiters search for. Indian and global pricing. Auto-Apply system coming soon.",
  keywords:
    "LinkedIn profile makeover, Naukri profile optimization, LinkedIn optimization India, Naukri resume headline, ATS resume, job search help, freshers",
  authors: [{ name: "NMCR Tech" }],
  openGraph: {
    type: "website",
    siteName: "NMCR Tech",
    title: "NMCR Tech | LinkedIn & Naukri Profile Makeovers",
    description:
      "Recruiters search before they call. We make sure they find you — LinkedIn and Naukri makeovers for India and worldwide.",
    url: "https://nmcragency.com",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "NMCR Tech | LinkedIn & Naukri Profile Makeovers",
    description: "Recruiters search before they call. Make sure they find you.",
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
        {children}
        <Analytics />
      </body>
    </html>
  );
}
