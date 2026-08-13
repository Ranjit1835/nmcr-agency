"use client";

import { Phone, Zap, Bot, Globe, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, defaultTransition, viewportOnce } from "@/lib/motion";
import { CALENDLY_LINK, WHATSAPP_LINK } from "@/lib/config";

const services = [
  {
    icon: Phone,
    iconBg: "bg-sky-50",
    iconColor: "text-sky-600",
    title: "AI Lead Qualifier — Voice & WhatsApp",
    description:
      "Every call and WhatsApp enquiry answered in seconds, 24/7, in English & Arabic. The AI qualifies budget, area and timeline, then books the viewing on your calendar.",
    pricing: "From AED 1,900/mo",
    cta: "Book a Free Audit",
    ctaLink: CALENDLY_LINK,
    highlight: true,
  },
  {
    icon: Zap,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    title: "Instant Portal-Lead Response",
    description:
      "Every Property Finder, Bayut and Dubizzle lead gets an instant AI reply and follow-up. Leads flow straight into your CRM — no more racing to the inbox between viewings.",
    pricing: "Included with AI Agent plans",
    cta: "Book a Call",
    ctaLink: CALENDLY_LINK,
    highlight: false,
  },
  {
    icon: Bot,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
    title: "Custom AI Agents",
    description:
      "Off-plan payment-plan calculators, listing lookups, tenant renewals — we build custom AI workflows tailored to how your brokerage actually operates.",
    pricing: "From AED 12,000 build",
    cta: "Let's Talk",
    ctaLink: CALENDLY_LINK,
    highlight: false,
  },
  {
    icon: Globe,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    title: "Brokerage Website Design",
    description:
      "Clean, fast, bilingual (EN/AR) website with live listings built to turn visitors into booked viewings. Mobile-first. Done-for-you. Fast turnaround.",
    pricing: "AED 3,500 flat",
    cta: "Get Started",
    ctaLink: CALENDLY_LINK,
    highlight: false,
  },
];

export function Services() {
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
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Done-for-you AI that pays for itself in one deal
          </h2>
          <p className="mt-3 text-gray-500 max-w-xl mx-auto">
            We handle everything — setup, tuning, and ongoing support. You just close more viewings.
          </p>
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
              key={svc.title}
              variants={fadeUp}
              transition={defaultTransition}
              className={`relative flex flex-col p-6 sm:p-8 rounded-2xl border transition-all duration-200 hover:shadow-lg hover:-translate-y-1 ${
                svc.highlight
                  ? "border-sky-200/60 bg-gradient-to-br from-sky-50/60 to-white/80 backdrop-blur-sm shadow-md shadow-sky-100/30"
                  : "border-gray-100/60 bg-white/70 backdrop-blur-sm shadow-sm hover:bg-white/90"
              }`}
            >
              {svc.highlight && (
                <span className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-sky-500 text-white text-xs font-semibold">
                  Most Popular
                </span>
              )}
              <div
                className={`w-12 h-12 rounded-xl ${svc.iconBg} flex items-center justify-center mb-5`}
              >
                <svc.icon className={`w-6 h-6 ${svc.iconColor}`} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{svc.title}</h3>
              <p className="text-sm text-gray-600 mb-4 flex-1">{svc.description}</p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                <span className="text-sm font-semibold text-gray-800">{svc.pricing}</span>
                <a
                  href={svc.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors"
                >
                  {svc.cta}
                  <ArrowRight className="w-4 h-4" />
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
          Prefer to talk first?{" "}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-green-600 hover:text-green-700 underline underline-offset-2"
          >
            Message us on WhatsApp for a quick quote
          </a>
          {" "}— أهلاً وسهلاً.
        </motion.p>
      </div>
    </section>
  );
}
