"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { content, languages } from "@/data/portfolio";

const LanguageContext = createContext(null);

const STORAGE_KEY = "porto-locale";

export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState("id");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && languages.includes(saved)) {
      setLocaleState(saved);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.lang = locale;
    localStorage.setItem(STORAGE_KEY, locale);
  }, [locale, mounted]);

  const setLocale = (next) => {
    if (languages.includes(next)) setLocaleState(next);
  };

  const t = content[locale] ?? content.id;

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, mounted }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
