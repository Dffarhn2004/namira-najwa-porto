"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function LanguageToggle({ className = "" }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className={`inline-flex items-center rounded-xl border border-slate-200 bg-white/80 p-0.5 ${className}`}
      role="group"
      aria-label="Language toggle"
    >
      <Languages size={14} className="ml-2 mr-1 hidden text-slate-400 sm:block" />
      {["id", "en"].map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setLocale(lang)}
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold uppercase transition-all sm:px-3 ${
            locale === lang
              ? "bg-navy text-white shadow-sm"
              : "text-slate-500 hover:text-navy"
          }`}
          aria-pressed={locale === lang}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}
