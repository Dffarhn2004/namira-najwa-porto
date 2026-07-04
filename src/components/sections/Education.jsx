"use client";

import { GraduationCap, BookOpen } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

export default function Education() {
  const { t } = useLanguage();
  const section = t.sections.education;

  return (
    <AnimatedSection id="education" className="section-padding bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={section.label}
          title={section.title}
          description={section.description}
        />

        <div className="relative mx-auto max-w-3xl">
          <div
            aria-hidden
            className="absolute bottom-4 left-5 top-4 w-0.5 bg-gradient-to-b from-purple-400 via-purple-300 to-navy/20 sm:left-6"
          />

          <ul className="space-y-6 sm:space-y-8">
            {t.education.map((item) => (
              <li key={item.institution} className="relative flex gap-4 sm:gap-6">
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-white shadow-md ring-4 ring-white sm:h-12 sm:w-12">
                  <GraduationCap size={18} className="sm:hidden" />
                  <GraduationCap size={20} className="hidden sm:block" />
                </div>

                <article className="glass card-hover min-w-0 flex-1 rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-heading text-base font-semibold leading-snug text-navy sm:text-lg">
                        {item.institution}
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                        <BookOpen size={14} className="shrink-0 text-purple-500" />
                        {item.degree}
                      </p>
                    </div>
                    <span className="inline-flex w-fit shrink-0 rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700 sm:text-sm">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-relaxed text-slate-500">
                    {item.note}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AnimatedSection>
  );
}
