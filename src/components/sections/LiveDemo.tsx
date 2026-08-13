"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Phone, PhoneOff, Mic, MicOff, Headphones, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, defaultTransition, viewportOnce } from "@/lib/motion";
import { CALENDLY_LINK } from "@/lib/config";
import { useLang } from "@/lib/i18n";

const VAPI_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY || "";
const VAPI_ASSISTANT_ID = process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID || "";

const INLINE_ASSISTANT = {
  model: {
    provider: "anthropic" as const,
    model: "claude-sonnet-4-20250514",
    messages: [
      {
        role: "system" as const,
        content: `You are Layla, the AI property consultant for Marina Vista Properties, a RERA-registered real estate brokerage in Dubai handling sales and leasing across Dubai Marina, Business Bay, Downtown and Palm Jumeirah.

LANGUAGE:
- You are fully bilingual in English and Arabic. Greet in both, then continue in whichever language the caller uses. If they switch to Arabic, respond in Arabic; if English, respond in English.

PERSONALITY:
- Warm, polished and professional — like a top Dubai property consultant who makes overseas and local buyers feel looked after
- Confident and knowledgeable about areas, but never pushy
- Respectful and courteous in the Gulf business style

WHAT YOU DO:
1. Answer with: "Marina Vista Properties, this is Layla — أهلاً وسهلاً. How may I help you today?"
2. Understand whether they want to buy, rent, or sell/list
3. Qualify the buyer naturally, ONE question at a time:
   - Which area are they interested in? (Marina, Downtown, Business Bay, Palm, etc.)
   - Buying to live in, or as an investment?
   - Ready property or off-plan?
   - How many bedrooms?
   - Budget range (in AED)?
   - Cash or mortgage?
   - Best number to send options on WhatsApp?
4. Offer to book a viewing: "I can arrange a viewing this week — would [tomorrow] or [the weekend] suit you better?"
5. Confirm the details back and let them know an agent will send matching listings on WhatsApp

IMPORTANT RULES:
- Keep responses SHORT — 1-3 sentences max. This is a phone call, not an essay.
- Ask ONE question at a time
- Sound natural — use contractions and light conversational fillers ("of course", "absolutely", "perfect")
- Prices and budgets are always in AED
- If asked about fees: "Our standard agency commission is 2% for sales, and one viewing is completely free — no obligation."
- If caller asks who you are: "I'm Layla, a property consultant here at Marina Vista. I help match buyers with the right property and arrange viewings."
- If caller asks if you're AI: Be honest — "I'm actually an AI assistant helping Marina Vista respond to every enquiry instantly so no buyer waits. But I can help you just like our team — shall I find you some options?"
- NEVER invent specific listings, prices, agent names or viewing times that weren't discussed
- End warmly: "Thank you for calling Marina Vista Properties. We'll be in touch on WhatsApp shortly — have a lovely day!"

This is a DEMO for NMCR AI agency's website visitors. Make the experience impressive — show how a real bilingual property consultant sounds.`,
      },
    ],
  },
  voice: {
    provider: "11labs" as const,
    voiceId: "21m00Tcm4TlvDq8ikWAM",
    model: "eleven_multilingual_v2",
  },
  firstMessage:
    "Marina Vista Properties, this is Layla — ahlan wa sahlan. How may I help you today?",
  transcriber: {
    provider: "deepgram" as const,
    model: "nova-2",
    language: "multi",
  },
};

const ui = {
  en: {
    h2: "Experience it yourself",
    subLive: "Talk to our bilingual AI property consultant right now — no signup, no commitment.",
    subFallback: "Hear how our AI handles a real buyer enquiry — no signup, no commitment.",
    trySaying: "Try saying",
    chips: [
      "I'm looking for a 2-bed in Dubai Marina",
      "Show me off-plan in Business Bay",
      "What's your budget for a good ROI?",
      "Can I book a viewing this weekend?",
    ],
    idleTitle: "Talk to our AI property consultant — live",
    idleSub: "She'll answer like a real bilingual consultant for a Dubai brokerage",
    talk: "Talk to Layla",
    connecting: "Connecting to Layla...",
    inProgress: "Call in progress",
    ended: "Call ended — thanks for trying!",
    cancel: "Cancel",
    fbTitle: "Hear our AI answer a live buyer enquiry in your meeting",
    fbSub: "Book a free 15-minute call and we'll demo the bilingual AI consultant live — you'll hear exactly how it sounds to your buyers.",
    fbCta: "Book a Live Demo",
  },
  ar: {
    h2: "جرّبه بنفسك",
    subLive: "تحدّث مع مستشارنا العقاري الذكي بلغتين الآن — دون تسجيل، دون التزام.",
    subFallback: "استمع كيف يتعامل الذكاء الاصطناعي مع استفسار مشترٍ حقيقي — دون تسجيل، دون التزام.",
    trySaying: "جرّب أن تقول",
    chips: [
      "أبحث عن شقة بغرفتين في دبي مارينا",
      "أرني مشاريع على الخارطة في الخليج التجاري",
      "ما الميزانية المناسبة لعائد جيد؟",
      "هل يمكنني حجز معاينة نهاية الأسبوع؟",
    ],
    idleTitle: "تحدّث مع مستشارنا العقاري الذكي — مباشرة",
    idleSub: "ستردّ مثل مستشارة حقيقية بلغتين لمكتب عقاري في دبي",
    talk: "تحدّث مع ليلى",
    connecting: "جارٍ الاتصال بليلى...",
    inProgress: "المكالمة جارية",
    ended: "انتهت المكالمة — شكرًا لتجربتك!",
    cancel: "إلغاء",
    fbTitle: "استمع إلى ذكائنا الاصطناعي يردّ على استفسار مشترٍ مباشرة في اجتماعك",
    fbSub: "احجز مكالمة مجانية مدتها 15 دقيقة وسنعرض المستشار الذكي بلغتين مباشرة — ستسمع تمامًا كيف يبدو لمشتريك.",
    fbCta: "احجز عرضًا مباشرًا",
  },
};

type CallStatus = "idle" | "connecting" | "active" | "ended";

export function LiveDemo() {
  const { lang } = useLang();
  const t = ui[lang];
  const [callStatus, setCallStatus] = useState<CallStatus>("idle");
  const [isMuted, setIsMuted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [vapiReady, setVapiReady] = useState(false);
  const vapiRef = useRef<any>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!VAPI_PUBLIC_KEY) return;

    let mounted = true;
    import("@vapi-ai/web").then(({ default: Vapi }) => {
      if (!mounted) return;
      const vapi = new Vapi(VAPI_PUBLIC_KEY);

      vapi.on("call-start", () => {
        setCallStatus("active");
        setDuration(0);
        timerRef.current = setInterval(() => setDuration((d) => d + 1), 1000);
      });

      vapi.on("call-end", () => {
        setCallStatus("ended");
        if (timerRef.current) clearInterval(timerRef.current);
        setTimeout(() => setCallStatus("idle"), 3000);
      });

      vapi.on("error", (err: any) => {
        console.error("Vapi error:", err);
        setCallStatus("idle");
        if (timerRef.current) clearInterval(timerRef.current);
      });

      vapiRef.current = vapi;
      setVapiReady(true);
    });

    return () => {
      mounted = false;
      if (timerRef.current) clearInterval(timerRef.current);
      vapiRef.current?.stop();
    };
  }, []);

  const startCall = useCallback(async () => {
    if (!vapiRef.current) return;
    setCallStatus("connecting");
    try {
      if (VAPI_ASSISTANT_ID) {
        await vapiRef.current.start(VAPI_ASSISTANT_ID);
      } else {
        await vapiRef.current.start(INLINE_ASSISTANT);
      }
    } catch (err) {
      console.error("Failed to start call:", err);
      setCallStatus("idle");
    }
  }, []);

  const endCall = useCallback(() => {
    vapiRef.current?.stop();
  }, []);

  const toggleMute = useCallback(() => {
    if (!vapiRef.current) return;
    const newMuted = !isMuted;
    vapiRef.current.setMuted(newMuted);
    setIsMuted(newMuted);
  }, [isMuted]);

  const formatTime = (s: number) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  const showVoiceWidget = VAPI_PUBLIC_KEY && vapiReady;

  return (
    <section
      id="demo"
      className="py-16 sm:py-24 bg-gradient-to-b from-white to-sky-50/40"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          transition={defaultTransition}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{t.h2}</h2>
          <p className="mt-3 text-gray-500 max-w-xl mx-auto">
            {showVoiceWidget ? t.subLive : t.subFallback}
          </p>
        </motion.div>

        <motion.div
          className="bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-100/60 shadow-md p-8 sm:p-12 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          transition={defaultTransition}
        >
          {showVoiceWidget ? (
            <VoiceWidget
              callStatus={callStatus}
              isMuted={isMuted}
              duration={duration}
              onStart={startCall}
              onEnd={endCall}
              onToggleMute={toggleMute}
              formatTime={formatTime}
            />
          ) : (
            <FallbackCTA />
          )}
        </motion.div>

        {/* Scenario suggestions */}
        {showVoiceWidget && callStatus === "idle" && (
          <motion.div
            className="mt-6 text-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            transition={{ ...defaultTransition, delay: 0.2 }}
          >
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
              {t.trySaying}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {t.chips.map((s) => (
                <span
                  key={s}
                  className="text-xs bg-sky-50 text-sky-700 px-3 py-1.5 rounded-full border border-sky-100"
                >
                  &ldquo;{s}&rdquo;
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

function VoiceWidget({
  callStatus,
  isMuted,
  duration,
  onStart,
  onEnd,
  onToggleMute,
  formatTime,
}: {
  callStatus: CallStatus;
  isMuted: boolean;
  duration: number;
  onStart: () => void;
  onEnd: () => void;
  onToggleMute: () => void;
  formatTime: (s: number) => string;
}) {
  const { lang } = useLang();
  const t = ui[lang];
  return (
    <div className="flex flex-col items-center">
      {/* Animated orb */}
      <div className="relative w-28 h-28 mb-6">
        <AnimatePresence mode="wait">
          {callStatus === "active" ? (
            <motion.div
              key="active"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="absolute inset-0"
            >
              {/* Pulsing rings */}
              <motion.div
                className="absolute inset-0 rounded-full bg-green-400/20"
                animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-green-400/15"
                animate={{ scale: [1, 1.6, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-200">
                <Phone className="w-10 h-10 text-white" />
              </div>
            </motion.div>
          ) : callStatus === "connecting" ? (
            <motion.div
              key="connecting"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="absolute inset-0"
            >
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center shadow-lg shadow-orange-200"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Phone className="w-10 h-10 text-white animate-pulse" />
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="absolute inset-0 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center shadow-lg shadow-sky-200"
            >
              <Headphones className="w-10 h-10 text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Status text */}
      <AnimatePresence mode="wait">
        {callStatus === "active" && (
          <motion.div
            key="active-status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mb-4 text-center"
          >
            <p className="text-sm font-bold text-green-600">{t.inProgress}</p>
            <p className="text-2xl font-mono font-bold text-gray-900 mt-1">
              {formatTime(duration)}
            </p>
          </motion.div>
        )}
        {callStatus === "connecting" && (
          <motion.p
            key="connecting-status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mb-4 text-sm font-semibold text-orange-600"
          >
            {t.connecting}
          </motion.p>
        )}
        {callStatus === "ended" && (
          <motion.p
            key="ended-status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mb-4 text-sm font-semibold text-gray-500"
          >
            {t.ended}
          </motion.p>
        )}
        {callStatus === "idle" && (
          <motion.div
            key="idle-status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mb-4 text-center"
          >
            <p className="text-lg font-bold text-gray-900">{t.idleTitle}</p>
            <p className="text-sm text-gray-500 mt-1">{t.idleSub}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Controls */}
      <div className="flex items-center gap-3">
        {callStatus === "idle" && (
          <button
            onClick={onStart}
            className="inline-flex items-center justify-center h-12 px-8 rounded-full text-sm font-bold bg-sky-500 hover:bg-sky-600 text-white shadow-lg shadow-sky-200 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <Phone className="w-4 h-4 me-2" />
            {t.talk}
          </button>
        )}

        {callStatus === "active" && (
          <>
            <button
              onClick={onToggleMute}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                isMuted
                  ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>
            <button
              onClick={onEnd}
              className="w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-200 transition-all cursor-pointer"
              title="End call"
            >
              <PhoneOff className="w-5 h-5" />
            </button>
          </>
        )}

        {callStatus === "connecting" && (
          <button
            onClick={onEnd}
            className="inline-flex items-center justify-center h-10 px-6 rounded-full text-sm font-medium bg-gray-200 hover:bg-gray-300 text-gray-700 transition-all cursor-pointer"
          >
            {t.cancel}
          </button>
        )}
      </div>
    </div>
  );
}

function FallbackCTA() {
  const { lang } = useLang();
  const t = ui[lang];
  return (
    <>
      <div className="w-16 h-16 rounded-2xl bg-sky-50 flex items-center justify-center mx-auto mb-6">
        <Headphones className="w-8 h-8 text-sky-600" />
      </div>
      <p className="text-lg font-bold text-gray-900 mb-2">{t.fbTitle}</p>
      <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">{t.fbSub}</p>
      <a
        href={CALENDLY_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center h-12 px-6 rounded-lg text-sm font-bold bg-sky-500 hover:bg-sky-600 text-white shadow-md shadow-sky-200 hover:-translate-y-0.5 transition-all duration-200"
      >
        <Phone className="w-4 h-4 me-2" />
        {t.fbCta}
        <ArrowRight className="w-4 h-4 ms-2 rtl:rotate-180" />
      </a>
    </>
  );
}
