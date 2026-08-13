"use client";

import { Gift, Shield, Users, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, defaultTransition, viewportOnce } from "@/lib/motion";
import { CALENDLY_LINK } from "@/lib/config";
import { useLang } from "@/lib/i18n";

const SPOTS_REMAINING = 3;

const copy = {
  en: {
    chip: "Limited Beta",
    h2: "Be one of our founding brokerages",
    p: "We're selecting 5 UAE brokerages for our exclusive beta launch. Founding partners get priority support and locked-in pricing — forever.",
    spotsPre: "Only ",
    spotsMid: `${SPOTS_REMAINING} of 5`,
    spotsPost: " spots remaining",
    cta: "Claim Your Beta Spot",
    footnote: "Limited time — beta pricing ends when spots fill",
    benefits: [
      { title: "Free setup", subtitle: "AED 2,500 value, on us" },
      { title: "Free first month", subtitle: "See results before you pay" },
      { title: "Direct founder access", subtitle: "Your personal AI engineer" },
    ],
  },
  ar: {
    chip: "نسخة تجريبية محدودة",
    h2: "كن أحد مكاتبنا التأسيسية",
    p: "نختار 5 مكاتب عقارية في الإمارات لإطلاقنا التجريبي الحصري. يحصل الشركاء المؤسّسون على دعم ذي أولوية وأسعار ثابتة — للأبد.",
    spotsPre: "متبقٍ فقط ",
    spotsMid: `${SPOTS_REMAINING} من 5`,
    spotsPost: " أماكن",
    cta: "احجز مكانك التجريبي",
    footnote: "لفترة محدودة — ينتهي سعر النسخة التجريبية عند امتلاء الأماكن",
    benefits: [
      { title: "إعداد مجاني", subtitle: "بقيمة 2,500 درهم، على حسابنا" },
      { title: "الشهر الأول مجانًا", subtitle: "شاهد النتائج قبل أن تدفع" },
      { title: "تواصل مباشر مع المؤسّس", subtitle: "مهندس الذكاء الاصطناعي الخاص بك" },
    ],
  },
};

const benefitIcons = [
  { icon: Gift, iconBg: "bg-orange-50", iconColor: "text-orange-600" },
  { icon: Shield, iconBg: "bg-green-50", iconColor: "text-green-600" },
  { icon: Users, iconBg: "bg-sky-50", iconColor: "text-sky-600" },
];

export function Testimonials() {
  const { lang } = useLang();
  const t = copy[lang];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-gray-50/50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          transition={defaultTransition}
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-100">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-medium text-orange-700">{t.chip}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{t.h2}</h2>
          <p className="mt-3 text-gray-500 max-w-xl mx-auto">{t.p}</p>
        </motion.div>

        <motion.div
          className="bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-100/60 shadow-md p-6 sm:p-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          transition={defaultTransition}
        >
          {/* Spots remaining */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="flex gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    i < SPOTS_REMAINING ? "bg-orange-500" : "bg-gray-200"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm font-bold text-gray-900">
              {t.spotsPre}
              <span className="text-orange-600">{t.spotsMid}</span>
              {t.spotsPost}
            </p>
          </div>

          {/* Benefits grid */}
          <motion.div
            className="grid sm:grid-cols-3 gap-6 mb-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {t.benefits.map((b, i) => {
              const Icon = benefitIcons[i].icon;
              return (
                <motion.div
                  key={b.title}
                  variants={fadeUp}
                  transition={defaultTransition}
                  className="text-center p-4 rounded-xl bg-gray-50/50 border border-gray-100"
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${benefitIcons[i].iconBg} flex items-center justify-center mx-auto mb-3`}
                  >
                    <Icon className={`w-6 h-6 ${benefitIcons[i].iconColor}`} />
                  </div>
                  <p className="text-sm font-bold text-gray-900">{b.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{b.subtitle}</p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* CTA */}
          <div className="text-center">
            <a
              href={CALENDLY_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-13 px-8 rounded-lg text-base font-bold bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-200 hover:shadow-xl hover:shadow-orange-300 hover:-translate-y-0.5 transition-all duration-200"
            >
              {t.cta}
              <ArrowRight className="w-5 h-5 ms-2 rtl:rotate-180" />
            </a>
            <p className="mt-3 text-xs text-gray-400">{t.footnote}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
