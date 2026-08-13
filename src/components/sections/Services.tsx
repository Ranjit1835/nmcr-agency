"use client";

import { Phone, Zap, Bot, Globe, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, defaultTransition, viewportOnce } from "@/lib/motion";
import { CALENDLY_LINK, WHATSAPP_LINK } from "@/lib/config";
import { useLang } from "@/lib/i18n";

const header = {
  en: {
    h2: "Done-for-you AI that pays for itself in one deal",
    p: "We handle everything — setup, tuning, and ongoing support. You just close more viewings.",
    popular: "Most Popular",
    whatsappPre: "Prefer to talk first? ",
    whatsappLink: "Message us on WhatsApp for a quick quote",
    whatsappPost: " — أهلاً وسهلاً.",
  },
  ar: {
    h2: "أتمتة ذكية جاهزة تسدّد ثمنها من صفقة واحدة",
    p: "نتولّى كل شيء — الإعداد والضبط والدعم المستمر. أنت فقط تُغلق المزيد من المعاينات.",
    popular: "الأكثر طلبًا",
    whatsappPre: "تفضّل التحدّث أولًا؟ ",
    whatsappLink: "راسلنا على واتساب لعرض سعر سريع",
    whatsappPost: " — أهلاً وسهلاً.",
  },
};

const services = [
  {
    icon: Phone,
    iconBg: "bg-sky-50",
    iconColor: "text-sky-600",
    title: { en: "AI Lead Qualifier — Voice & WhatsApp", ar: "مؤهِّل العملاء الذكي — صوت وواتساب" },
    description: {
      en: "Every call and WhatsApp enquiry answered in seconds, 24/7, in English & Arabic. The AI qualifies budget, area and timeline, then books the viewing on your calendar.",
      ar: "كل مكالمة واستفسار واتساب يُجاب خلال ثوانٍ، على مدار الساعة، بالعربية والإنجليزية. يؤهّل الوكيل الميزانية والمنطقة والتوقيت، ثم يحجز المعاينة في تقويمك.",
    },
    pricing: { en: "From AED 1,900/mo", ar: "من 1,900 درهم/شهر" },
    cta: { en: "Book a Free Audit", ar: "احجز تدقيقًا مجانيًا" },
    ctaLink: CALENDLY_LINK,
    highlight: true,
  },
  {
    icon: Zap,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    title: { en: "Instant Portal-Lead Response", ar: "ردّ فوري على عملاء البوابات" },
    description: {
      en: "Every Property Finder, Bayut and Dubizzle lead gets an instant AI reply and follow-up. Leads flow straight into your CRM — no more racing to the inbox between viewings.",
      ar: "كل عميل من Property Finder وBayut وDubizzle يحصل على ردّ ومتابعة فورية. تتدفق العملاء مباشرة إلى نظام إدارة العملاء لديك — دون سباق نحو البريد بين المعاينات.",
    },
    pricing: { en: "Included with AI Agent plans", ar: "مشمول في باقات الوكيل الذكي" },
    cta: { en: "Book a Call", ar: "احجز مكالمة" },
    ctaLink: CALENDLY_LINK,
    highlight: false,
  },
  {
    icon: Bot,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
    title: { en: "Custom AI Agents", ar: "وكلاء ذكاء اصطناعي مخصّصون" },
    description: {
      en: "Off-plan payment-plan calculators, listing lookups, tenant renewals — we build custom AI workflows tailored to how your brokerage actually operates.",
      ar: "حاسبات خطط السداد للمشاريع على الخارطة، والبحث في الإعلانات، وتجديد عقود المستأجرين — نبني تدفقات عمل ذكية مخصّصة لطريقة عمل مكتبك.",
    },
    pricing: { en: "From AED 12,000 build", ar: "من 12,000 درهم للبناء" },
    cta: { en: "Let's Talk", ar: "لنتحدّث" },
    ctaLink: CALENDLY_LINK,
    highlight: false,
  },
  {
    icon: Globe,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    title: { en: "Brokerage Website Design", ar: "تصميم موقع للمكتب العقاري" },
    description: {
      en: "Clean, fast, bilingual (EN/AR) website with live listings built to turn visitors into booked viewings. Mobile-first. Done-for-you. Fast turnaround.",
      ar: "موقع نظيف وسريع بلغتين (عربي/إنجليزي) مع إعلانات مباشرة مصمّم لتحويل الزوار إلى معاينات محجوزة. يعمل أولًا على الجوال. جاهز بالكامل. تسليم سريع.",
    },
    pricing: { en: "AED 3,500 flat", ar: "3,500 درهم ثابت" },
    cta: { en: "Get Started", ar: "ابدأ الآن" },
    ctaLink: CALENDLY_LINK,
    highlight: false,
  },
];

export function Services() {
  const { lang } = useLang();
  const h = header[lang];

  return (
    <section id="services" className="py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          transition={defaultTransition}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{h.h2}</h2>
          <p className="mt-3 text-gray-500 max-w-xl mx-auto">{h.p}</p>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {services.map((svc) => (
            <motion.div
              key={svc.title.en}
              variants={fadeUp}
              transition={defaultTransition}
              className={`relative flex flex-col p-6 sm:p-8 rounded-2xl border transition-all duration-200 hover:shadow-lg hover:-translate-y-1 ${
                svc.highlight
                  ? "border-sky-200/60 bg-gradient-to-br from-sky-50/60 to-white/80 backdrop-blur-sm shadow-md shadow-sky-100/30"
                  : "border-gray-100/60 bg-white/70 backdrop-blur-sm shadow-sm hover:bg-white/90"
              }`}
            >
              {svc.highlight && (
                <span className="absolute -top-3 end-6 px-3 py-1 rounded-full bg-sky-500 text-white text-xs font-semibold">
                  {h.popular}
                </span>
              )}
              <div
                className={`w-12 h-12 rounded-xl ${svc.iconBg} flex items-center justify-center mb-5`}
              >
                <svc.icon className={`w-6 h-6 ${svc.iconColor}`} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{svc.title[lang]}</h3>
              <p className="text-sm text-gray-600 mb-4 flex-1">{svc.description[lang]}</p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                <span className="text-sm font-semibold text-gray-800">{svc.pricing[lang]}</span>
                <a
                  href={svc.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors"
                >
                  {svc.cta[lang]}
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* WhatsApp near pricing — Gulf buyers prefer direct contact before deciding */}
        <motion.p
          className="mt-8 text-center text-sm text-gray-500"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          transition={defaultTransition}
        >
          {h.whatsappPre}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-green-600 hover:text-green-700 underline underline-offset-2"
          >
            {h.whatsappLink}
          </a>
          {h.whatsappPost}
        </motion.p>
      </div>
    </section>
  );
}
