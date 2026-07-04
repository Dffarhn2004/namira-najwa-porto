"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, Mail, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/portfolio";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white via-purple-50/50 to-navy/5" />
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-purple-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-navy/10 blur-3xl" />

      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[10%] top-[20%] hidden h-24 w-24 rounded-2xl bg-gradient-to-br from-purple-400/20 to-navy/20 lg:block"
      />
      <motion.div
        animate={{ y: [0, 10, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-[25%] left-[8%] hidden h-16 w-16 rounded-full bg-purple-300/20 lg:block"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="order-2 lg:order-1"
        >
          <span className="mb-4 inline-block rounded-full bg-purple-100 px-4 py-1.5 text-sm font-medium text-purple-700">
            {t.hero.badge}
          </span>
          <h1 className="font-heading text-4xl font-bold leading-tight text-navy md:text-5xl lg:text-6xl">
            {siteConfig.name}
          </h1>
          <p className="mt-4 text-lg font-medium text-purple-600 md:text-xl">
            {t.hero.headline}
          </p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 md:text-lg">
            {t.hero.subheadline}
          </p>
          <blockquote className="mt-6 border-l-4 border-purple-500 pl-4 italic text-slate-500">
            &ldquo;{t.hero.quote}&rdquo;
          </blockquote>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-navy px-6 py-3 text-sm font-medium text-white transition-all hover:bg-purple-700 hover:shadow-lg"
            >
              <Mail size={18} />
              {t.ui.contactMe}
            </a>
            <a
              href={siteConfig.cvUrl}
              download
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-navy/20 bg-white/60 px-6 py-3 text-sm font-medium text-navy backdrop-blur-sm transition-all hover:border-purple-300 hover:bg-white hover:shadow-md"
            >
              <Download size={18} />
              {t.ui.downloadCv}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="order-1 flex justify-center lg:order-2"
        >
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-purple-400/30 to-navy/20 blur-2xl" />
            <div className="glass relative overflow-hidden rounded-[2rem] p-2 shadow-xl">
              <Image
                src={siteConfig.heroImage}
                alt={siteConfig.name}
                width={400}
                height={480}
                priority
                className="h-[320px] w-[280px] rounded-[1.5rem] object-cover object-top md:h-[420px] md:w-[340px]"
              />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document
            .querySelector("#about")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 hover:text-purple-600"
        aria-label={t.ui.scrollDown}
      >
        <ChevronDown size={28} />
      </motion.a>
    </section>
  );
}
