import { Navbar } from "@/components/Navbar";
import { StickyBanner } from "@/components/StickyBanner";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ProblemStats } from "@/components/sections/ProblemStats";
import { ROICalculator } from "@/components/sections/ROICalculator";
import { Services } from "@/components/sections/Services";
import { Listings } from "@/components/sections/Listings";
import { Proof } from "@/components/sections/Proof";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { LiveDemo } from "@/components/sections/LiveDemo";
import { Testimonials } from "@/components/sections/Testimonials";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <StickyBanner />
        <Hero />
        <TrustBar />
        <ProblemStats />
        <ROICalculator />
        <Services />
        <Listings />
        <Proof />
        <HowItWorks />
        <LiveDemo />
        <Testimonials />
        <ContactCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
