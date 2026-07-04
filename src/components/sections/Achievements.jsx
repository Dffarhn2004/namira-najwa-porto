"use client";

import { Trophy } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

export default function Achievements() {
  const { t } = useLanguage();
  const section = t.sections.achievements;

  return (
    <AnimatedSection id="achievements" className="section-padding bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={section.label}
          title={section.title}
          description={section.description}
        />

        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.achievements.map((item) => (
            <article
              key={`${item.title}-${item.year}`}
              className="glass card-hover group flex h-full flex-col rounded-2xl p-5 sm:p-6"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600 transition-colors group-hover:bg-purple-600 group-hover:text-white">
                  <Trophy size={22} />
                </div>
                <span className="shrink-0 rounded-full bg-navy/5 px-3 py-1 text-xs font-semibold text-navy">
                  {item.year}
                </span>
              </div>
              <h3 className="font-heading text-base font-semibold leading-snug text-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm font-semibold text-purple-600">
                {item.rank}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                {item.context}
              </p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
