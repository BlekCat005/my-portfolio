"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AboutSection } from "./sections/AboutSection";
import { ContactSection } from "./sections/ContactSection";
import { ExperienceSection } from "./sections/ExperienceSection";
import { Footer } from "./sections/Footer";
import { HeroSection } from "./sections/HeroSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { TechStackSection } from "./sections/TechStackSection";
import { AnimatedBackground } from "./ui/AnimatedBackground";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function PortfolioPage() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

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
        <nav className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6 md:px-8">
          <Link href="#home" className="text-xl font-black tracking-tight text-white">
            MR
          </Link>

          <ul className="hidden items-center gap-6 md:flex">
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
        </nav>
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
