"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/portfolio";
import { seoConfig } from "@/lib/seo";
import LanguageToggle from "@/components/ui/LanguageToggle";

export default function Navbar() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass border-b border-white/20 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="flex shrink-0 items-center gap-2"
          aria-label={siteConfig.name}
        >
          <Image
            src={seoConfig.logo}
            alt={seoConfig.logoAlt}
            width={44}
            height={44}
            className="h-9 w-9 object-contain sm:h-10 sm:w-10"
            priority
          />
        </a>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {t.nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-purple-600"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle variant="labeled" />
          <a
            href={siteConfig.cvUrl}
            download
            className="inline-flex items-center gap-2 rounded-2xl bg-navy px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-purple-700 hover:shadow-lg lg:px-5"
          >
            <Download size={16} />
            <span className="hidden lg:inline">{t.ui.downloadCv}</span>
            <span className="lg:hidden">CV</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle variant="compact" />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-navy"
            aria-label={t.ui.toggleMenu}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="glass border-t border-white/20 md:hidden">
          <ul className="flex flex-col gap-1 px-4 py-4 sm:px-6">
            {t.nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-purple-50 hover:text-purple-600"
                >
                  {link.label}
                </a>
              </li>
            ))}

            <li className="px-4 pt-3">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                {t.ui.languageToggle}
              </p>
              <LanguageToggle variant="full" />
            </li>

            <li className="px-4 pt-3">
              <a
                href={siteConfig.cvUrl}
                download
                className="flex items-center justify-center gap-2 rounded-2xl bg-navy px-5 py-3 text-sm font-medium text-white"
              >
                <Download size={16} />
                {t.ui.downloadCv}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
