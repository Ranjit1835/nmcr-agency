"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";

export type Lang = "en" | "ar";
export type Dir = "ltr" | "rtl";

type LangContextValue = {
  lang: Lang;
  dir: Dir;
  setLang: (l: Lang) => void;
  toggle: () => void;
};

const LangContext = createContext<LangContextValue | null>(null);

const STORAGE_KEY = "nmcr-lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Hydrate saved preference on mount.
  useEffect(() => {
    const saved = (typeof window !== "undefined" &&
      window.localStorage.getItem(STORAGE_KEY)) as Lang | null;
    if (saved === "en" || saved === "ar") setLangState(saved);
  }, []);

  // Reflect language + direction on the document and persist it.
  useEffect(() => {
    const dir: Dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore private-mode storage errors */
    }
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggle = useCallback(
    () => setLangState((l) => (l === "en" ? "ar" : "en")),
    []
  );

  const dir: Dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <LangContext.Provider value={{ lang, dir, setLang, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) {
    // Safe fallback so components can render outside the provider (e.g. tests).
    return { lang: "en", dir: "ltr", setLang: () => {}, toggle: () => {} };
  }
  return ctx;
}

// Small helper for picking a translated value: pick(lang, { en, ar })
export function pick<T>(lang: Lang, val: { en: T; ar: T }): T {
  return val[lang];
}
