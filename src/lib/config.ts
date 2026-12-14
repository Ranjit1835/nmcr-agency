// Central contact + pricing config. Change values here and the whole site updates.

export const BRAND = "NMCR Tech";
export const CALENDLY_LINK = "https://calendly.com/ranjitperumala/30min";
export const CONTACT_EMAIL = "perumala@nmcragency.com";

// Set NEXT_PUBLIC_WHATSAPP_NUMBER in Vercel (international format, digits only, no "+").
// Non-digits (spaces, "+", hidden characters) are stripped so a pasted number still works.
export const WHATSAPP_NUMBER =
  (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "") || "919556309349";

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_LINK = waLink(
  "Hi NMCR Tech — I'd like a LinkedIn / Naukri profile makeover."
);
export const WAITLIST_LINK = waLink(
  "Hi NMCR Tech — please add me to the Auto-Apply waitlist."
);

export type Region = "india" | "global";

export type Plan = {
  id: string;
  name: string;
  tagline: string;
  price: string;
  was?: string;
  delivery: string;
  features: string[];
  popular?: boolean;
};

// ---- PRICING (edit freely) ----
export const PRICING: Record<Region, Plan[]> = {
  india: [
    {
      id: "naukri",
      name: "Naukri Makeover",
      tagline: "Get found in recruiter searches on Naukri",
      price: "₹999",
      delivery: "Delivered in 2 working days",
      features: [
        "Keyword-rich resume headline",
        "Profile summary rewritten for your target role",
        "Key skills ordered to match recruiter searches",
        "Employment & project descriptions polished",
        "Desired-role, location & notice-period settings checked",
        "1 revision round",
      ],
    },
    {
      id: "combo",
      name: "LinkedIn + Naukri Combo",
      tagline: "Both profiles, one consistent story",
      price: "₹1,999",
      was: "₹2,498",
      delivery: "Delivered in 3 working days",
      popular: true,
      features: [
        "Everything in the LinkedIn and Naukri makeovers",
        "ATS-friendly resume refresh to match both profiles",
        "One positioning for your target role across all three",
        "30-min call to understand your goals",
        "2 revision rounds",
      ],
    },
    {
      id: "linkedin",
      name: "LinkedIn Makeover",
      tagline: "A profile recruiters stop scrolling for",
      price: "₹1,499",
      delivery: "Delivered in 3 working days",
      features: [
        "Headline & About section rewritten",
        "Experience bullets with impact, not duties",
        "Skills & keywords for your target role",
        "Custom banner image",
        "Open-to-Work & recruiter visibility settings",
        "1 revision round",
      ],
    },
  ],
  global: [
    {
      id: "linkedin-global",
      name: "LinkedIn + Indeed Makeover",
      tagline: "Stand out to recruiters worldwide",
      price: "$39.99",
      delivery: "Delivered in 3 working days",
      features: [
        "Headline & About section rewritten",
        "Experience bullets with measurable impact",
        "Skills & keywords for your target market",
        "Custom banner image",
        "Open-to-Work & recruiter visibility settings",
        "Indeed profile updated for your target roles",
        "1 revision round",
      ],
    },
    {
      id: "pro-global",
      name: "LinkedIn + Resume",
      tagline: "Job-ready for US, UK, EU, Gulf & remote roles",
      price: "$69",
      was: "$89",
      delivery: "Delivered in 4 working days",
      popular: true,
      features: [
        "Everything in the LinkedIn + Indeed Makeover",
        "ATS-friendly resume in the format your target country expects",
        "Consistent positioning across LinkedIn and resume",
        "30-min call to understand your goals",
        "2 revision rounds",
      ],
    },
    {
      id: "full-global",
      name: "Complete Job Kit",
      tagline: "LinkedIn, Indeed, resume & cover letter",
      price: "$99",
      delivery: "Delivered in 5 working days",
      features: [
        "Everything in LinkedIn + Resume",
        "Reusable cover-letter template for your role",
        "2 revision rounds",
      ],
    },
  ],
};

// ---- BULK PACKS (global B2B: institutes, bootcamps, universities) ----
export type BulkPack = {
  id: string;
  name: string;
  profiles: number;
  price: string;
  perProfile: string;
  popular?: boolean;
};

export const BULK_PACKS: BulkPack[] = [
  { id: "starter", name: "Starter", profiles: 10, price: "$399", perProfile: "$39.90" },
  { id: "batch", name: "Batch", profiles: 25, price: "$799", perProfile: "$31.96", popular: true },
  { id: "cohort", name: "Cohort", profiles: 50, price: "$1,399", perProfile: "$27.98" },
  { id: "partner", name: "Partner", profiles: 100, price: "$2,499", perProfile: "$24.99" },
];
