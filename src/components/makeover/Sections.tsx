"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  FileText,
  UserRound,
  Search,
  Send,
  MessageCircle,
  PenLine,
  ClipboardCheck,
  Rocket,
  FolderOpen,
  GraduationCap,
} from "lucide-react";
import { fadeUp, staggerContainer, defaultTransition, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { PRICING, BULK_PACKS, type Region, WHATSAPP_LINK, WAITLIST_LINK, waLink, CONTACT_EMAIL } from "@/lib/config";
import { Logo } from "@/components/Navbar";

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <motion.div
      className="text-center max-w-2xl mx-auto mb-14"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={defaultTransition}
    >
      <p className="text-sm font-semibold uppercase tracking-wider text-sky-600 mb-3">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">{title}</h2>
      {sub && <p className="text-lg text-gray-600">{sub}</p>}
    </motion.div>
  );
}

/* ---------- What we fix ---------- */

const fixes = [
  {
    icon: UserRound,
    color: "text-sky-600 bg-sky-50",
    title: "LinkedIn Makeover",
    points: [
      "Headline that says what you do and what you're targeting",
      "About section that reads like a pitch, not a biodata",
      "Experience rewritten as results, not job duties",
      "Skills and keywords recruiters actually search for",
      "Banner image and visibility settings",
    ],
  },
  {
    icon: Search,
    color: "text-blue-700 bg-blue-50",
    title: "Naukri Makeover",
    points: [
      "Resume headline built around your target role",
      "Profile summary tuned for Naukri's recruiter search",
      "Key skills in the order recruiters filter by",
      "Projects and employment details cleaned up",
      "Desired role, location and notice period checked",
    ],
  },
  {
    icon: FileText,
    color: "text-orange-600 bg-orange-50",
    title: "ATS Resume Refresh",
    points: [
      "Clean, ATS-friendly format",
      "Same story as your LinkedIn and Naukri profiles",
      "Impact-first bullet points",
      "Included in the Combo and global plans",
    ],
  },
];

export function WhatWeFix() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="What we fix"
          title="Most profiles are invisible, not unqualified"
          sub="Recruiters type keywords into LinkedIn and Naukri. If your profile doesn't use them, you don't show up — however good you are."
        />
        <motion.div
          className="grid md:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {fixes.map((f) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              transition={defaultTransition}
              className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-5", f.color)}>
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{f.title}</h3>
              <ul className="space-y-2.5">
                {f.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" /> {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Pricing ---------- */

export function Pricing() {
  const [region, setRegion] = useState<Region>("india");
  const plans = PRICING[region];

  return (
    <section id="pricing" className="py-20 sm:py-28 bg-gradient-to-b from-sky-50/50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="Pricing"
          title="One-time fee. No subscriptions."
          sub="Pick where you're job hunting. Indian pricing in rupees, global pricing in US dollars."
        />

        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-xl bg-white border border-gray-200 p-1 shadow-sm">
            {(
              [
                ["india", "🇮🇳 India (₹)"],
                ["global", "🌍 Global ($)"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setRegion(id)}
                className={cn(
                  "px-5 sm:px-7 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer",
                  region === id ? "bg-sky-600 text-white shadow" : "text-gray-600 hover:text-gray-900"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={defaultTransition}
              className={cn(
                "relative rounded-2xl bg-white p-7 flex flex-col",
                p.popular ? "border-2 border-sky-500 shadow-xl shadow-sky-100" : "border border-gray-200 shadow-sm"
              )}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-sky-600 text-white text-xs font-bold">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-bold text-gray-900">{p.name}</h3>
              <p className="text-sm text-gray-500 mt-1 mb-5">{p.tagline}</p>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl font-extrabold text-gray-900">{p.price}</span>
                {p.was && <span className="text-lg text-gray-400 line-through">{p.was}</span>}
              </div>
              <p className="text-xs text-gray-500 mb-6">{p.delivery}</p>
              <ul className="space-y-2.5 mb-8 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-gray-700">
                    <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <a
                href={waLink(`Hi NMCR Tech — I'd like the ${p.name} (${p.price}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center justify-center h-12 rounded-lg font-bold transition-all hover:-translate-y-0.5",
                  p.popular
                    ? "bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-200"
                    : "bg-gray-900 hover:bg-gray-800 text-white"
                )}
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
        {region === "global" && (
          <p className="text-center text-sm text-gray-500 mt-8">
            Naukri is India-focused, so global plans cover LinkedIn and Indeed.
          </p>
        )}
        {region === "global" && (
          <div className="mt-16">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight mb-3">
                Bulk packs for institutes &amp; bootcamps
              </h3>
              <p className="text-gray-600">
                LinkedIn and Indeed makeovers for your whole batch, for training institutes, bootcamps and universities in the
                US, UK, Australia, Canada and the Gulf. The bigger the pack, the less you pay per profile.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
              {BULK_PACKS.map((b) => (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={defaultTransition}
                  className={cn(
                    "relative rounded-2xl bg-white p-6 flex flex-col",
                    b.popular ? "border-2 border-sky-500 shadow-xl shadow-sky-100" : "border border-gray-200 shadow-sm"
                  )}
                >
                  {b.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-sky-600 text-white text-xs font-bold">
                      Most Popular
                    </span>
                  )}
                  <h4 className="text-lg font-bold text-gray-900">{b.name}</h4>
                  <p className="text-sm text-gray-500 mt-1 mb-4">{b.profiles} profiles</p>
                  <span className="text-3xl font-extrabold text-gray-900">{b.price}</span>
                  <p className="text-xs text-gray-500 mt-1 mb-6">About {b.perProfile} per profile</p>
                  <a
                    href={waLink(`Hi NMCR Tech — I'd like the ${b.name} bulk pack (${b.profiles} profiles, ${b.price}).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "mt-auto inline-flex items-center justify-center h-11 rounded-lg font-bold transition-all hover:-translate-y-0.5",
                      b.popular
                        ? "bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-200"
                        : "bg-gray-900 hover:bg-gray-800 text-white"
                    )}
                  >
                    Get Started
                  </a>
                </motion.div>
              ))}
            </div>
            <p className="text-center text-sm text-gray-500 mt-6">
              Single profiles are $39.99 each.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- How it works ---------- */

const steps = [
  { icon: MessageCircle, title: "Message us", text: "Send your current resume and LinkedIn / Naukri profile links on WhatsApp, plus the role you're targeting." },
  { icon: ClipboardCheck, title: "We audit", text: "We check your profiles against what recruiters search for in your role and tell you what's holding you back." },
  { icon: PenLine, title: "We rewrite", text: "You get copy-paste ready content for every section — headline, summary, experience, skills and more." },
  { icon: Rocket, title: "You go live", text: "We update your profile for you, then you reset your password. Ask for revisions and start getting found." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="How it works" title="Four steps. A few days." />
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {steps.map((s, i) => (
            <motion.div key={s.title} variants={fadeUp} transition={defaultTransition} className="relative rounded-2xl bg-gray-50 p-6">
              <span className="absolute top-5 right-5 text-4xl font-extrabold text-gray-200">{i + 1}</span>
              <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4">
                <s.icon className="w-5 h-5 text-sky-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{s.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Auto-apply coming soon ---------- */

const autoApply = [
  { icon: Send, text: "We apply to relevant jobs for you, every day" },
  { icon: FileText, text: "Your resume tailored to each role before we apply" },
  { icon: FolderOpen, text: "Every company and its tailored resume shared with you in one folder" },
  { icon: GraduationCap, text: "Interview preparation guides for the roles you're shortlisted for" },
];

export function AutoApply() {
  return (
    <section id="auto-apply" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          transition={defaultTransition}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 via-slate-900 to-blue-950 p-8 sm:p-14 text-white"
        >
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-bold uppercase tracking-wider mb-5">
                <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" /> Coming soon
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">Auto-Apply System</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Your profile gets you found. Auto-Apply gets you in front of more companies — without spending
                your evenings filling forms.
              </p>
              <a
                href={WAITLIST_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-12 px-7 rounded-lg font-bold bg-orange-500 hover:bg-orange-600 text-white transition-all hover:-translate-y-0.5"
              >
                Join the Waitlist
              </a>
            </div>
            <ul className="grid gap-4">
              {autoApply.map((a) => (
                <li key={a.text} className="flex items-center gap-4 rounded-xl bg-white/5 border border-white/10 p-4">
                  <div className="w-10 h-10 rounded-lg bg-sky-500/20 flex items-center justify-center shrink-0">
                    <a.icon className="w-5 h-5 text-sky-300" />
                  </div>
                  <span className="text-sm text-gray-200">{a.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

const faqs = [
  {
    q: "Do I need to share my LinkedIn or Naukri login?",
    a: "Yes. We log in and update your profile for you, so you don't have to paste anything. Once we've finished, please reset your password. This is part of our compliance process and keeps your account secure.",
  },
  {
    q: "How long does it take?",
    a: "Usually 2–5 working days depending on the plan. The delivery time is listed on each plan.",
  },
  {
    q: "Do you guarantee a job?",
    a: "No one honestly can. What we do is make your profiles easier to find and more convincing to recruiters, which means more profile views and more calls.",
  },
  {
    q: "I'm a fresher. Is this for me?",
    a: "Yes. For freshers we lead with projects, internships, certifications and skills, so your profile still shows up for entry-level searches.",
  },
  {
    q: "I'm outside India. Which plan should I pick?",
    a: "Choose Global pricing. Global plans cover LinkedIn and Indeed, and the resume plans add an ATS resume formatted for the country you're applying in.",
  },
  {
    q: "How do I pay?",
    a: "Message us on WhatsApp — we confirm your plan and share payment details. You pay before work starts.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="FAQ" title="Questions we get asked" />
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="rounded-xl bg-white border border-gray-100">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold text-gray-900 cursor-pointer"
              >
                {f.q}
                <ChevronDown className={cn("w-5 h-5 text-gray-400 shrink-0 transition-transform", open === i && "rotate-180")} />
              </button>
              {open === i && <p className="px-5 pb-5 text-gray-600 leading-relaxed">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Final CTA + footer ---------- */

export function FinalCTA() {
  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
          Not sure what&apos;s wrong with your profile?
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Send us your LinkedIn or Naukri link. We&apos;ll tell you the top 3 things holding it back — free.
        </p>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center h-13 px-8 rounded-lg text-base font-bold bg-[#25D366] hover:brightness-95 text-white shadow-lg shadow-green-200 hover:-translate-y-0.5 transition-all"
        >
          <MessageCircle className="w-5 h-5 mr-2" /> Get a Free Review on WhatsApp
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <Logo dark />
        <div className="flex flex-wrap justify-center items-center gap-6 text-sm">
          <a href="#pricing" className="hover:text-white">Pricing</a>
          <a href="#auto-apply" className="hover:text-white">Auto-Apply</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">{CONTACT_EMAIL}</a>
        </div>
      </div>
      <p className="mt-8 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} NMCR Tech. LinkedIn, Naukri and Indeed are trademarks of their respective owners; we are
        not affiliated with them.
      </p>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white font-semibold shadow-lg shadow-green-500/30 hover:-translate-y-0.5 transition-all"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
