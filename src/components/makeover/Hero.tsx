"use client";

import { ArrowRight, Sparkles, Check } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, defaultTransition } from "@/lib/motion";
import { AuroraBackground } from "@/components/AuroraBackground";
import { WHATSAPP_LINK } from "@/lib/config";

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

function ProfileCard({ variant }: { variant: "before" | "after" }) {
  const after = variant === "after";
  return (
    <div
      className={
        "rounded-2xl border bg-white p-5 text-left shadow-sm " +
        (after ? "border-sky-200 shadow-sky-100 shadow-lg" : "border-gray-200 opacity-80")
      }
    >
      <div className="flex items-center justify-between mb-3">
        <span
          className={
            "text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded " +
            (after ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500")
          }
        >
          {after ? "After" : "Before"}
        </span>
        <span className="text-xs text-gray-400">{after ? "Shows up in searches" : "Rarely found"}</span>
      </div>
      <div className="flex items-center gap-3 mb-3">
        <div className={"w-11 h-11 rounded-full " + (after ? "bg-gradient-to-br from-sky-400 to-blue-600" : "bg-gray-200")} />
        <div>
          <div className="h-3 w-28 rounded bg-gray-800/80 mb-1.5" />
          <p className={"text-sm font-medium " + (after ? "text-gray-900" : "text-gray-500")}>
            {after
              ? "Software Engineer | Java · Spring Boot · AWS | Building scalable APIs"
              : "Looking for opportunities"}
          </p>
        </div>
      </div>
      <p className="text-xs text-gray-500 leading-relaxed">
        {after
          ? "Cut API response time by 40% for a banking client. 3 years building Java microservices on AWS."
          : "Hardworking and passionate fresher. Responsible for various tasks in the project."}
      </p>
      {after && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["Java", "Spring Boot", "AWS", "Microservices"].map((s) => (
            <span key={s} className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-sky-50 text-sky-700">
              {s}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-24 overflow-hidden">
      <AuroraBackground />
      <div className="absolute inset-0 bg-gradient-to-b from-sky-50/60 via-white/80 to-white pointer-events-none" />
      <motion.div
        className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <div className="text-center lg:text-left">
          <motion.a
            href="#auto-apply"
            variants={fadeUp}
            transition={defaultTransition}
            className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-orange-100 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-medium text-orange-700">Auto-Apply system — coming soon</span>
          </motion.a>

          <motion.h1
            variants={fadeUp}
            transition={defaultTransition}
            className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-[1.1] tracking-tight mb-6"
          >
            Recruiters search before they call.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-700">
              Make sure they find you.
            </span>
          </motion.h1>

          <motion.p variants={fadeUp} transition={defaultTransition} className="text-lg text-gray-600 mb-8 leading-relaxed">
            We rewrite your LinkedIn and Naukri profiles with the keywords, headline and story recruiters search
            for — so you show up in more searches and get more calls. For job seekers in India and worldwide.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={defaultTransition}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <a
              href="#pricing"
              className="inline-flex items-center justify-center h-13 px-8 rounded-lg text-base font-bold bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-200 hover:-translate-y-0.5 transition-all"
            >
              See Pricing <ArrowRight className="w-5 h-5 ml-2" />
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-13 px-8 rounded-lg text-base font-semibold text-gray-700 border border-gray-200 bg-white/60 hover:bg-white hover:-translate-y-0.5 transition-all"
            >
              Free Profile Review on WhatsApp
            </a>
          </motion.div>

          <motion.ul
            variants={fadeUp}
            transition={defaultTransition}
            className="mt-6 flex flex-wrap gap-x-5 gap-y-2 justify-center lg:justify-start text-sm text-gray-500"
          >
            {["We update it for you", "Copy-paste ready content", "Revisions included"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-green-500" /> {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div variants={fadeUp} transition={defaultTransition} className="grid gap-4 max-w-md mx-auto w-full">
          <ProfileCard variant="before" />
          <ProfileCard variant="after" />
        </motion.div>
      </motion.div>
    </section>
  );
}
