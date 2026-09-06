"use client";

import { MotionConfig, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LanguageProvider, useLanguage } from "./LanguageContext";
import { AboutSection } from "./sections/AboutSection";
import { ContactSection } from "./sections/ContactSection";
import { ExperienceSection } from "./sections/ExperienceSection";
import { Footer } from "./sections/Footer";
import { HeroSection } from "./sections/HeroSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { TechStackSection } from "./sections/TechStackSection";
import { AnimatedBackground } from "./ui/AnimatedBackground";

function PortfolioContent() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, setLocale, text } = useLanguage();
  const navItems = [
    { label: text.nav.about, href: "#about" },
    { label: text.nav.experience, href: "#experience" },
    { label: text.nav.skills, href: "#skills" },
    { label: text.nav.projects, href: "#projects" },
    { label: text.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const updateCursor = (event: MouseEvent) => {
      setCursor({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", updateCursor);
    return () => window.removeEventListener("mousemove", updateCursor);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-slate-950 text-slate-100">
      <AnimatedBackground />

      <motion.div
        className="pointer-events-none fixed z-10 hidden h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl md:block"
        animate={{ x: cursor.x - 144, y: cursor.y - 144 }}
        transition={{ type: "spring", stiffness: 80, damping: 16, mass: 0.4 }}
      />

      <header className="fixed inset-x-0 top-0 z-20 border-b border-white/10 bg-slate-950/65 backdrop-blur-xl">
        <nav aria-label={text.navigationLabel} className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6 md:px-8">
          <Link href="#home" className="text-xl font-black tracking-tight text-white">
            MR
          </Link>

          <div className="hidden items-center gap-5 md:flex">
            <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-slate-300 transition-colors hover:text-cyan-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            </ul>
            <LanguageSwitch locale={locale} setLocale={setLocale} label={text.languageLabel} />
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <LanguageSwitch locale={locale} setLocale={setLocale} label={text.languageLabel} />
            <button
              type="button"
              aria-label={menuOpen ? text.closeMenu : text.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-100"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {menuOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-t border-white/10 bg-slate-950/95 px-6 py-5 backdrop-blur-xl md:hidden"
          >
            <ul className="mx-auto grid max-w-6xl gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl px-4 py-3 text-slate-200 transition-colors hover:bg-white/5 hover:text-cyan-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </header>

      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <TechStackSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

function LanguageSwitch({ locale, setLocale, label }: { locale: "en" | "id"; setLocale: (locale: "en" | "id") => void; label: string }) {
  return (
    <div aria-label={label} className="flex rounded-lg border border-white/10 bg-white/5 p-1" role="group">
      {(["en", "id"] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLocale(option)}
          aria-pressed={locale === option}
          className={`rounded-md px-2 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors ${locale === option ? "bg-cyan-300 text-slate-950" : "text-slate-400 hover:text-white"}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <PortfolioContent />
      </MotionConfig>
    </LanguageProvider>
  );
}
