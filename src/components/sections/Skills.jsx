"use client";

import { motion } from "framer-motion";
import {
  Users,
  Brain,
  MessageCircle,
  Lightbulb,
  FileText,
  Table,
  Presentation,
  Palette,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

const softSkillIcons = {
  "Kerja Tim": Users,
  Teamwork: Users,
  "Berpikir Kritis": Brain,
  "Critical Thinking": Brain,
  Komunikasi: MessageCircle,
  Communication: MessageCircle,
  "Pemecahan Masalah": Lightbulb,
  "Problem Solving": Lightbulb,
};

const hardSkillIcons = {
  "Microsoft Word": FileText,
  "Microsoft Excel": Table,
  "Microsoft PowerPoint": Presentation,
  Canva: Palette,
};

export default function Skills() {
  const { t } = useLanguage();
  const section = t.sections.skills;

  return (
    <AnimatedSection id="skills" className="section-padding bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={section.label}
          title={section.title}
          description={section.description}
        />

        <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
          <div className="glass rounded-2xl p-5 sm:p-6 lg:p-8">
            <h3 className="mb-5 font-heading text-lg font-semibold text-navy sm:mb-6 sm:text-xl">
              {section.softTitle}
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {t.softSkills.map((skill, i) => {
                const Icon = softSkillIcons[skill] ?? Lightbulb;
                return (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white/80 p-3.5 sm:p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                      <Icon size={18} />
                    </div>
                    <span className="text-sm font-medium text-navy sm:text-base">
                      {skill}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="glass rounded-2xl p-5 sm:p-6 lg:p-8">
            <h3 className="mb-5 font-heading text-lg font-semibold text-navy sm:mb-6 sm:text-xl">
              {section.hardTitle}
            </h3>
            <div className="space-y-5 sm:space-y-6">
              {t.hardSkills.map((skill, i) => {
                const Icon = hardSkillIcons[skill.name] ?? FileText;
                return (
                  <div key={skill.name}>
                    <div className="mb-2.5 flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-navy">
                          <Icon size={16} />
                        </div>
                        <span className="truncate text-sm font-medium text-navy sm:text-base">
                          {skill.name}
                        </span>
                      </div>
                      <span className="shrink-0 text-sm font-semibold text-purple-600">
                        {skill.levelLabel}
                      </span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 sm:h-3">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.8,
                          delay: i * 0.1,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-navy"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
