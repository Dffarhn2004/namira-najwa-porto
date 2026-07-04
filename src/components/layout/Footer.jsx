"use client";

import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/portfolio";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-200 bg-navy py-8">
      <div className="mx-auto max-w-6xl px-6 text-center lg:px-8">
        <p className="text-sm text-slate-300">
          © 2026 {siteConfig.name}
        </p>
        <p className="mt-1 text-sm text-slate-400">{t.ui.designedWith}</p>
      </div>
    </footer>
  );
}
