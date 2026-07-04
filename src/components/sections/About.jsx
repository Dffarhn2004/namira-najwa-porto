"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import {
  Brain,
  Users,
  Handshake,
  Heart,
  Sparkles,
  Target,
  Compass,
} from "lucide-react";

const valueIcons = {
  brain: Brain,
  users: Users,
  handshake: Handshake,
  heart: Heart,
};

const aboutIcons = {
  passion: Sparkles,
  interest: Compass,
  goals: Target,
};

export default function About() {
  const { t } = useLanguage();
  const section = t.sections.about;

  return (
    <AnimatedSection id="about" className="section-padding bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={section.label}
          title={section.title}
          description={section.description}
        />

        <div className="grid gap-5 sm:gap-6 md:grid-cols-3">
          {t.about.items.map(({ key, label, text }) => {
            const Icon = aboutIcons[key] ?? Sparkles;
            return (
              <article
                key={key}
                className="glass card-hover rounded-2xl p-5 sm:p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                  <Icon size={20} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-navy">
                  {label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {text}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 md:grid-cols-4">
          {t.coreValues.map((value) => {
            const Icon = valueIcons[value.icon];
            return (
              <div
                key={value.title}
                className="glass card-hover rounded-2xl p-4 text-center sm:p-5"
              >
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-600 sm:h-12 sm:w-12">
                  <Icon size={20} className="sm:hidden" />
                  <Icon size={22} className="hidden sm:block" />
                </div>
                <p className="text-xs font-semibold text-navy sm:text-sm">
                  {value.title}
                </p>
                <p className="mt-1.5 hidden text-xs leading-relaxed text-slate-500 sm:block">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
