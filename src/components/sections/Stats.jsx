"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import { useLanguage } from "@/context/LanguageContext";

export default function Stats() {
  const { t } = useLanguage();

  return (
    <AnimatedSection className="bg-gradient-to-r from-navy to-purple-900 py-12 md:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 sm:gap-8 sm:px-6 md:grid-cols-4 lg:px-8">
        {t.stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-heading text-3xl font-bold text-white md:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-purple-200 md:text-base">
              {stat.label}
            </p>
            {stat.sublabel && (
              <p className="mt-0.5 text-xs text-purple-300/80">{stat.sublabel}</p>
            )}
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
