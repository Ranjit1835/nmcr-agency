"use client";

import { ArrowRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, defaultTransition } from "@/lib/motion";
import { AuroraBackground } from "@/components/AuroraBackground";
import { HeroCallVisualization } from "@/components/HeroCallVisualization";
import { CALENDLY_LINK } from "@/lib/config";
import { useLang } from "@/lib/i18n";

const copy = {
  en: {
    badge: "Answers every lead 24/7 — English & العربية",
    h1a: "Every unanswered lead is a ",
    h1highlight: "AED 40,000 commission",
    h1b: " closing for another broker",
    sub: "Your AI agent answers every call and WhatsApp enquiry in seconds, qualifies the buyer, and books the viewing on your calendar — so no Property Finder or Bayut lead ever goes cold again. Built for real estate brokerages across the UAE, KSA & the GCC.",
    ctaPrimary: "Book Your Free Lead-Response Audit",
    ctaSecondary: "See How It Works",
    reassure: "Free audit. No contracts. Live in days.",
  },
  ar: {
    badge: "نردّ على كل عميل على مدار الساعة — بالعربية والإنجليزية",
    h1a: "كل عميل لا تردّ عليه هو ",
    h1highlight: "عمولة بقيمة 40,000 درهم",
    h1b: " تذهب إلى وسيط آخر",
    sub: "يردّ وكيلك الذكي على كل مكالمة واستفسار عبر واتساب خلال ثوانٍ، ويؤهّل المشتري، ويحجز المعاينة في تقويمك — حتى لا يضيع أي عميل من Property Finder أو Bayut. مصمّم لمكاتب العقارات في الإمارات والسعودية ودول الخليج.",
    ctaPrimary: "احجز تدقيق استجابة العملاء المجاني",
    ctaSecondary: "شاهد كيف يعمل",
    reassure: "تدقيق مجاني. بدون عقود. جاهز خلال أيام.",
  },
};

const heroStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export function Hero() {
  const { lang } = useLang();
  const t = copy[lang];

  return (
    <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden">
      {/* Aurora background */}
      <AuroraBackground />

      <div className="absolute inset-0 bg-gradient-to-b from-sky-50/60 via-white/80 to-white pointer-events-none" />

      <motion.div
        className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={heroStagger}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          variants={fadeUp}
          transition={defaultTransition}
          className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-sky-100 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm font-medium text-sky-700">{t.badge}</span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          transition={defaultTransition}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight mb-6"
        >
          {t.h1a}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
            {t.h1highlight}
          </span>
          {t.h1b}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          transition={defaultTransition}
          className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-600 mb-10 leading-relaxed"
        >
          {t.sub}
        </motion.p>

        <motion.div
          variants={fadeUp}
          transition={defaultTransition}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={CALENDLY_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-13 px-8 rounded-lg text-base font-bold bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-200 hover:shadow-xl hover:shadow-orange-300 hover:-translate-y-0.5 transition-all duration-200"
          >
            {t.ctaPrimary}
            <ArrowRight className="w-5 h-5 ms-2 rtl:rotate-180" />
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center h-13 px-8 rounded-lg text-base font-semibold text-gray-700 border border-gray-200 bg-white/60 backdrop-blur-sm hover:bg-white hover:-translate-y-0.5 transition-all duration-200"
          >
            <Play className="w-4 h-4 me-2 text-sky-500 rtl:rotate-180" />
            {t.ctaSecondary}
          </a>
        </motion.div>

        <motion.p
          variants={fadeUp}
          transition={defaultTransition}
          className="mt-6 text-sm text-gray-400"
        >
          {t.reassure}
        </motion.p>

        {/* Signature call visualization */}
        <HeroCallVisualization />
      </motion.div>
    </section>
  );
}
