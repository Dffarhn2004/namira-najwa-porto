"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const options = [
  { code: "id", short: "ID", full: "Indonesia" },
  { code: "en", short: "EN", full: "English" },
];

export default function LanguageToggle({ className = "", variant = "compact" }) {
  const { locale, setLocale, mounted, t } = useLanguage();

  if (!mounted) {
    return (
      <div
        className={`h-9 animate-pulse rounded-full bg-slate-100 ${variant === "full" ? "w-full" : "w-[5.5rem]"} ${className}`}
        aria-hidden
      />
    );
  }

  const isFull = variant === "full";

  return (
    <div
      className={`relative inline-flex rounded-full border border-slate-200/80 bg-slate-100/90 p-1 shadow-sm backdrop-blur-sm ${
        isFull ? "w-full" : ""
      } ${className}`}
      role="group"
      aria-label={t.ui.languageToggle}
    >
      {options.map((opt) => {
        const active = locale === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLocale(opt.code)}
            aria-pressed={active}
            aria-label={opt.full}
            className={`relative z-10 flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-200 sm:px-4 sm:py-2 sm:text-sm ${
              isFull ? "min-w-0 flex-1" : "min-w-[2.75rem] sm:min-w-[4.5rem]"
            } ${active ? "text-white" : "text-slate-500 hover:text-navy"}`}
          >
            {active && (
              <motion.span
                layoutId="language-pill"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-navy to-purple-700 shadow-md"
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
              />
            )}
            <span className="relative z-10">{opt.short}</span>
            {(isFull || variant === "labeled") && (
              <span
                className={`relative z-10 ${isFull ? "inline" : "hidden sm:inline"}`}
              >
                {opt.full}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
