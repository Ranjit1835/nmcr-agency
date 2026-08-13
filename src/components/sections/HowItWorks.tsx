"use client";

import { Search, Wrench, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainerSlow, defaultTransition, viewportOnce } from "@/lib/motion";

const steps = [
  {
    step: "01",
    icon: Search,
    iconBg: "bg-sky-50",
    iconColor: "text-sky-600",
    title: "Free audit of your lead response",
    description:
      "We send a test enquiry to your Property Finder & Bayut listings and time your reply. You see exactly how many leads slip through — and the commission that's walking out the door.",
  },
  {
    step: "02",
    icon: Wrench,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    title: "We build & tune your bilingual AI agent",
    description:
      "We set up your AI agent in English & Arabic, train it on your listings, areas and viewing calendar, and test it until it qualifies buyers like your best agent. Done-for-you, zero hassle.",
  },
  {
    step: "03",
    icon: Rocket,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    title: "You stop losing deals",
    description:
      "Every call and WhatsApp enquiry gets answered in seconds, 24/7. Buyers get qualified, viewings land on your calendar, and everything syncs to your CRM. You measure the results — not our promises.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          transition={defaultTransition}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Up and running in days, not months
          </h2>
          <p className="mt-3 text-gray-500 max-w-xl mx-auto">
            Three steps. No IT team required. We handle everything.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={staggerContainerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              variants={fadeUp}
              transition={defaultTransition}
              className="relative text-center"
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-px bg-gradient-to-r from-gray-200 to-transparent" />
              )}

              <div
                className={`w-16 h-16 rounded-2xl ${item.iconBg} flex items-center justify-center mx-auto mb-5`}
              >
                <item.icon className={`w-7 h-7 ${item.iconColor}`} />
              </div>
              <span className="text-xs font-bold text-sky-500 uppercase tracking-widest">
                Step {item.step}
              </span>
              <h3 className="text-lg font-bold text-gray-900 mt-2 mb-3">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
