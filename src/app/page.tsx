import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/makeover/Hero";
import {
  WhatWeFix,
  Pricing,
  HowItWorks,
  AutoApply,
  FAQ,
  FinalCTA,
  Footer,
  WhatsAppFloat,
} from "@/components/makeover/Sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhatWeFix />
        <Pricing />
        <HowItWorks />
        <AutoApply />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
