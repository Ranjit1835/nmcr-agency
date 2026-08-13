// Central contact + brand config. Swap these once and the whole site updates.

export const CALENDLY_LINK = "https://calendly.com/ranjitperumala/30min";
export const CONTACT_EMAIL = "perumala@nmcragency.com";

// WhatsApp is the primary conversion channel in the Gulf.
// Set NEXT_PUBLIC_WHATSAPP_NUMBER (international format, digits only, no "+").
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "971500000000";
export const WHATSAPP_MESSAGE =
  "Hi NMCR AI — I'd like a free lead-response audit for my brokerage.";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;
