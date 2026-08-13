"use client";

import { MapPin, ShieldCheck, Languages, MessageCircle, FileCheck } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, defaultTransition, viewportOnce } from "@/lib/motion";

// Trust signals tuned to GCC buyer psychology: local presence, RERA credibility,
// Arabic as a trust layer, WhatsApp-first contact, and no-lock-in reassurance.
const signals = [
  { icon: MapPin, label: "Built for UAE & GCC brokerages" },
  { icon: ShieldCheck, label: "Works alongside RERA-registered agents" },
  { icon: Languages, label: "English & العربية", accent: true },
  { icon: MessageCircle, label: "Replies on WhatsApp in seconds" },
  { icon: FileCheck, label: "No lock-in contract" },
];

export function TrustBar() {
  return (
    <section className="bg-gradient-to-b from-white to-amber-50/30 border-y border-amber-100/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.ul
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {signals.map((s) => (
            <motion.li
              key={s.label}
              variants={fadeUp}
              transition={defaultTransition}
              className="flex items-center gap-2"
            >
              <s.icon
                className={`w-4 h-4 flex-shrink-0 ${
                  s.accent ? "text-amber-500" : "text-sky-500"
                }`}
              />
              <span
                className={`text-sm font-medium ${
                  s.accent ? "text-amber-700" : "text-gray-600"
                }`}
              >
                {s.label}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
