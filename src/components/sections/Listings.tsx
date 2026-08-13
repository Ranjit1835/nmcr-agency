"use client";

import { BedDouble, Bath, Maximize, MapPin, MessageCircle, Building2 } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, defaultTransition, viewportOnce } from "@/lib/motion";
import { WHATSAPP_LINK } from "@/lib/config";
import { useLang, type Lang } from "@/lib/i18n";

const header = {
  en: {
    chip: "Live listings",
    h2: "The listings experience your buyers get",
    p: "This is the bilingual, mobile-first listings feed we build into your brokerage site — and every enquiry routes straight to your AI agent for an instant reply.",
    demo: "Sample listings for demo",
    enquire: "Enquire on WhatsApp",
    viewAll: "See all listings on WhatsApp",
    beds: "beds",
    baths: "baths",
    area: "sqft",
    price: (n: number) => `AED ${n.toLocaleString("en-AE")}`,
  },
  ar: {
    chip: "إعلانات مباشرة",
    h2: "تجربة الإعلانات التي يراها مشتروك",
    p: "هذه هي واجهة الإعلانات بلغتين والمصمّمة للجوال أولًا التي نبنيها في موقع مكتبك — وكل استفسار يُوجَّه مباشرة إلى وكيلك الذكي للردّ الفوري.",
    demo: "إعلانات تجريبية للعرض",
    enquire: "استفسر عبر واتساب",
    viewAll: "شاهد كل الإعلانات على واتساب",
    beds: "غرف",
    baths: "حمّامات",
    area: "قدم²",
    price: (n: number) => `${n.toLocaleString("en-AE")} درهم`,
  },
};

type Listing = {
  id: string;
  location: { en: string; ar: string };
  type: { en: string; ar: string };
  beds: number;
  baths: number;
  sqft: number;
  price: number;
  status: "ready" | "offplan";
  gradient: string;
};

// Seed data — swap this array for a live portal/CMS feed (Property Finder,
// Bayut, or an internal listings API) without touching the UI below.
const listings: Listing[] = [
  { id: "l1", location: { en: "Dubai Marina", ar: "دبي مارينا" }, type: { en: "Apartment", ar: "شقة" }, beds: 2, baths: 2, sqft: 1250, price: 2100000, status: "ready", gradient: "from-sky-400 to-blue-600" },
  { id: "l2", location: { en: "Downtown Dubai", ar: "وسط مدينة دبي" }, type: { en: "Apartment", ar: "شقة" }, beds: 1, baths: 1, sqft: 780, price: 1650000, status: "ready", gradient: "from-amber-400 to-orange-600" },
  { id: "l3", location: { en: "Palm Jumeirah", ar: "نخلة جميرا" }, type: { en: "Villa", ar: "فيلا" }, beds: 4, baths: 5, sqft: 4800, price: 12500000, status: "ready", gradient: "from-emerald-400 to-teal-600" },
  { id: "l4", location: { en: "Business Bay", ar: "الخليج التجاري" }, type: { en: "Studio", ar: "استوديو" }, beds: 0, baths: 1, sqft: 460, price: 950000, status: "offplan", gradient: "from-violet-400 to-purple-600" },
  { id: "l5", location: { en: "JVC", ar: "قرية جميرا الدائرية" }, type: { en: "Apartment", ar: "شقة" }, beds: 2, baths: 2, sqft: 1120, price: 1300000, status: "ready", gradient: "from-rose-400 to-pink-600" },
  { id: "l6", location: { en: "Downtown Dubai", ar: "وسط مدينة دبي" }, type: { en: "Apartment", ar: "شقة" }, beds: 3, baths: 3, sqft: 1980, price: 4200000, status: "offplan", gradient: "from-indigo-400 to-blue-700" },
];

const statusLabel = {
  ready: { en: "Ready", ar: "جاهز" },
  offplan: { en: "Off-plan", ar: "على الخارطة" },
};

export function Listings() {
  const { lang } = useLang() as { lang: Lang };
  const t = header[lang];

  return (
    <section id="listings" className="py-16 sm:py-24 bg-gradient-to-b from-gray-50/50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          transition={defaultTransition}
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-100">
            <Building2 className="w-4 h-4 text-sky-600" />
            <span className="text-sm font-medium text-sky-700">{t.chip}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{t.h2}</h2>
          <p className="mt-3 text-gray-500 max-w-2xl mx-auto">{t.p}</p>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {listings.map((item) => (
            <motion.div
              key={item.id}
              variants={fadeUp}
              transition={defaultTransition}
              className="group flex flex-col rounded-2xl overflow-hidden bg-white border border-gray-100/70 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Visual banner */}
              <div className={`relative h-40 bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
                <Building2 className="w-12 h-12 text-white/40" />
                <span className="absolute top-3 start-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-xs font-bold text-gray-800">
                  {statusLabel[item.status][lang]}
                </span>
                <span className="absolute bottom-3 end-3 px-3 py-1 rounded-lg bg-black/45 backdrop-blur text-sm font-extrabold text-white">
                  {t.price(item.price)}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-col flex-1 p-5">
                <h3 className="text-base font-bold text-gray-900">{item.type[lang]}</h3>
                <p className="flex items-center gap-1.5 text-sm text-gray-500 mt-1 mb-4">
                  <MapPin className="w-4 h-4 text-sky-500 flex-shrink-0" />
                  {item.location[lang]}
                </p>

                <div className="flex items-center gap-4 text-sm text-gray-600 mb-5">
                  <span className="flex items-center gap-1.5">
                    <BedDouble className="w-4 h-4 text-gray-400" /> {item.beds} {t.beds}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Bath className="w-4 h-4 text-gray-400" /> {item.baths} {t.baths}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Maximize className="w-4 h-4 text-gray-400" /> {item.sqft.toLocaleString("en-AE")} {t.area}
                  </span>
                </div>

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center justify-center gap-2 h-10 rounded-lg text-sm font-semibold text-green-700 bg-green-50 border border-green-100 hover:bg-green-100 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t.enquire}
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          transition={defaultTransition}
        >
          <span className="text-xs text-gray-400">{t.demo}</span>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg text-sm font-bold bg-[#25D366] text-white shadow-md shadow-green-500/30 hover:-translate-y-0.5 transition-all duration-200"
          >
            <MessageCircle className="w-4 h-4" />
            {t.viewAll}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
