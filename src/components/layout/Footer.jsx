"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/portfolio";
import { seoConfig } from "@/lib/seo";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-200 bg-navy py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 lg:px-8">
        <Image
          src={seoConfig.logo}
          alt={seoConfig.logoAlt}
          width={48}
          height={48}
          className="h-10 w-10 object-contain opacity-90"
        />
        <div className="text-center">
          <p className="text-sm text-slate-300">© 2026 {siteConfig.name}</p>
          <p className="mt-1 text-xs text-slate-400">
            Ilmu Aktuaria · UGM
          </p>
          <p className="mt-1 text-sm text-slate-400">{t.ui.designedWith}</p>
        </div>
      </div>
    </footer>
  );
}
