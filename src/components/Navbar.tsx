"use client";

import { useEffect, useState } from "react";
import { Briefcase, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { WHATSAPP_LINK } from "@/lib/config";

const links = [
  { label: "What We Fix", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Auto-Apply", href: "#auto-apply" },
  { label: "FAQ", href: "#faq" },
];

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#" className="flex items-center gap-2">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center">
        <Briefcase className="w-4 h-4 text-white" />
      </div>
      <span className={cn("text-lg font-bold tracking-tight", dark ? "text-white" : "text-gray-900")}>
        NMCR<span className={dark ? "text-sky-400" : "text-sky-600"}> Tech</span>
      </span>
    </a>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b",
        scrolled ? "bg-white/80 navbar-shrunk border-gray-100/50" : "bg-white/80 backdrop-blur-lg border-gray-100"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Logo />
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              {l.label}
            </a>
          ))}
        </div>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center h-9 px-5 rounded-lg text-sm font-semibold bg-orange-500 hover:bg-orange-600 text-white shadow-md shadow-orange-200 hover:-translate-y-0.5 transition-all"
        >
          Get My Makeover
        </a>
        <button className="md:hidden p-1" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="w-6 h-6 text-gray-700" /> : <Menu className="w-6 h-6 text-gray-700" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm font-medium text-gray-700 border-b border-gray-50"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-3 text-center rounded-lg py-2.5 text-sm font-semibold bg-orange-500 text-white"
          >
            Get My Makeover
          </a>
        </div>
      )}
    </nav>
  );
}
