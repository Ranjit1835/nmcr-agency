"use client";

import { PhoneMissed, DollarSign, PhoneOff, Trophy } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { fadeUp, staggerContainer, defaultTransition, viewportOnce } from "@/lib/motion";
import { useCountUp } from "@/hooks/useCountUp";
import { useLang, type Lang } from "@/lib/i18n";

const header = {
  en: {
    h2: "Your leads are pouring in. Nobody's replying fast enough.",
    p: "While you're showing a property, your next buyer is filling out an enquiry on Property Finder — and the broker who replies first books the viewing.",
  },
  ar: {
    h2: "العملاء يتوافدون. لا أحد يردّ بالسرعة الكافية.",
    p: "بينما تعرض عقارًا، يملأ مشتريك التالي استمارة استفسار على Property Finder — والوسيط الذي يردّ أولًا يحجز المعاينة.",
  },
};

const stats = [
  {
    icon: PhoneMissed,
    value: 5,
    prefix: { en: "", ar: "" },
    suffix: { en: " min", ar: " دقائق" },
    label: { en: "and a portal lead is 10x less likely to convert", ar: "وتقل فرصة تحويل عميل البوابة 10 أضعاف" },
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    icon: DollarSign,
    value: 40,
    prefix: { en: "AED ", ar: "" },
    suffix: { en: "k+", ar: " ألف درهم+" },
    label: { en: "average commission lost on one missed deal", ar: "متوسط العمولة المفقودة على صفقة واحدة" },
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    icon: PhoneOff,
    value: 78,
    prefix: { en: "", ar: "" },
    suffix: { en: "%", ar: "%" },
    label: { en: "of buyers transact with the first agent who replies", ar: "من المشترين يتعاملون مع أول وكيل يردّ" },
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    icon: Trophy,
    value: 0,
    prefix: { en: "", ar: "" },
    suffix: { en: "", ar: "" },
    staticText: { en: "1st", ar: "الأول" },
    label: { en: "broker to respond wins the viewing — every time", ar: "وسيط يردّ أولًا يفوز بالمعاينة — دائمًا" },
    color: "text-green-600",
    bg: "bg-green-50",
  },
];

function AnimatedStat({ value, prefix, suffix, staticText, color, inView }: {
  value: number; prefix: string; suffix: string; staticText?: string; color: string; inView: boolean;
}) {
  const count = useCountUp(value, 1200, inView);
  if (staticText) return <p className={`text-3xl sm:text-4xl font-extrabold ${color} mb-2`}>{staticText}</p>;
  return (
    <p className={`text-3xl sm:text-4xl font-extrabold ${color} mb-2`}>
      {prefix}{count.toLocaleString()}{suffix}
    </p>
  );
}

export function ProblemStats() {
  const { lang } = useLang() as { lang: Lang };
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const h = header[lang];

  return (
    <section className="py-16 sm:py-20 bg-white border-y border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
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
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {stats.map((item) => (
            <motion.div
              key={item.label.en}
              variants={fadeUp}
              transition={defaultTransition}
              className="text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <div
                className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mx-auto mb-4`}
              >
                <item.icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <AnimatedStat
                value={item.value}
                prefix={item.prefix[lang]}
                suffix={item.suffix[lang]}
                staticText={item.staticText?.[lang]}
                color={item.color}
                inView={inView}
              />
              <p className="text-sm text-gray-600 leading-snug">{item.label[lang]}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
