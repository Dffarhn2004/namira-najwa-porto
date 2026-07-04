"use client";

import { Mail, Phone, MapPin, Link2, Camera, Code2 } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

const socialIcons = {
  linkedin: Link2,
  instagram: Camera,
  github: Code2,
};

export default function Contact() {
  const { t } = useLanguage();
  const section = t.sections.contact;
  const { contact } = t;

  return (
    <AnimatedSection id="contact" className="section-padding bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={section.label}
          title={section.title}
          description={section.description}
        />

        <div className="mx-auto max-w-2xl">
          <div className="glass rounded-2xl p-6 sm:p-8 md:p-10">
            <ul className="space-y-6">
              <li className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    {t.ui.phone}
                  </p>
                  <a
                    href={`https://wa.me/${contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-medium text-navy hover:text-purple-600"
                  >
                    {contact.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    {t.ui.email}
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all text-base font-medium text-navy hover:text-purple-600"
                  >
                    {contact.email}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    {t.ui.address}
                  </p>
                  <p className="text-base font-medium text-navy">
                    {contact.address}
                  </p>
                </div>
              </li>
            </ul>

            <a
              href={`mailto:${contact.email}?subject=${encodeURIComponent(t.ui.emailSubject)}`}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-navy px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-purple-700 hover:shadow-lg"
            >
              <Mail size={18} />
              {t.ui.sendEmail}
            </a>

            <div className="mt-8 flex justify-center gap-4">
              {contact.socials.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.platform}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-all hover:border-purple-300 hover:bg-purple-50 hover:text-purple-600"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>

            <p className="mt-8 text-center text-sm italic text-slate-500">
              &ldquo;{section.closing}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
