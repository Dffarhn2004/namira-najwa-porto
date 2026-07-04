"use client";

import { Briefcase, CheckCircle2 } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

export default function Experience() {
  const { t } = useLanguage();
  const section = t.sections.experience;

  return (
    <AnimatedSection id="experience" className="section-padding bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={section.label}
          title={section.title}
          description={section.description}
        />

        <div className="grid items-stretch gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.experiences.map((exp) => (
            <article
              key={exp.organization}
              className="glass card-hover flex h-full flex-col rounded-2xl p-5 sm:p-6"
            >
              <header className="flex min-h-[4.5rem] shrink-0 items-start gap-3 sm:min-h-[5rem]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-600 text-white shadow-sm">
                  <Briefcase size={20} />
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <h3 className="font-heading text-base font-semibold leading-snug text-navy sm:text-lg">
                    {exp.organization}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium leading-snug text-purple-600">
                    {exp.role}
                  </p>
                </div>
              </header>

              <ul className="mt-4 flex-1 space-y-3 border-t border-slate-200 pt-4">
                {exp.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-purple-500"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
