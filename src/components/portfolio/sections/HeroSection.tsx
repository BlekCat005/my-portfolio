"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, FileDown, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useLanguage } from "../LanguageContext";

export function HeroSection() {
  const { text } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useMotionTemplate`${mouseY}deg`, {
    stiffness: 140,
    damping: 18,
  });
  const rotateY = useSpring(useMotionTemplate`${mouseX}deg`, {
    stiffness: 140,
    damping: 18,
  });

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const yPct = (y / rect.height - 0.5) * -10;
    const xPct = (x / rect.width - 0.5) * 10;

    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const resetTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section id="home" className="relative min-h-screen pt-28">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 pb-20 md:grid-cols-[1.08fr_1fr] md:items-center md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="mb-5 inline-flex rounded-full border border-violet-300/20 bg-violet-400/10 px-4 py-1 text-xs uppercase tracking-[0.28em] text-violet-200">
            {text.hero.eyebrow}
          </p>
          <h1 className="text-balance text-5xl font-black leading-[0.95] text-white sm:text-6xl md:text-7xl">
            {text.hero.lineOne} <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-300 via-sky-300 to-violet-300">{text.hero.accent}</span> {text.hero.lineTwo}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-slate-300/90">
            {text.hero.intro}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl border border-cyan-200/20 bg-cyan-300/10 px-6 py-3 text-sm font-semibold text-cyan-100 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-300/20"
            >
              {text.hero.contact} <Mail className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/cv-muhamad-rizki.pdf"
              download="cv-muhamad-rizki.pdf"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-200/35 hover:bg-violet-300/10"
            >
              {text.hero.resume} <FileDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </Link>
          </div>

          <div className="mt-10 flex gap-4 text-sm text-slate-300">
            <Link href="#projects" className="group inline-flex items-center gap-1 hover:text-cyan-300">
              {text.hero.projects} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <motion.div
            className="absolute -inset-4 rounded-4xl bg-linear-to-r from-cyan-400/20 to-violet-500/20 blur-2xl"
            animate={{ opacity: [0.4, 0.65, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            ref={cardRef}
            onMouseMove={handleMove}
            onMouseLeave={resetTilt}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative rounded-3xl border border-white/10 bg-slate-900/65 p-6 shadow-2xl backdrop-blur-xl"
          >
            <div className="mb-6 flex items-center gap-4 border-b border-white/10 pb-5">
              <Image
                src="/images/profile-photo.png"
                alt="Muhamad Rizki"
                width={88}
                height={88}
                className="h-18 w-18 rounded-2xl object-cover object-center ring-1 ring-cyan-200/30"
                priority
              />
              <div>
                <p className="font-bold text-white">Muhamad Rizki</p>
                <p className="mt-1 text-sm text-cyan-200/80">{text.hero.role}</p>
              </div>
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
              className="space-y-3 font-mono text-[13px] sm:text-sm"
            >
              <p className="text-cyan-200/90">01 const developer = &#123;</p>
              <p className="pl-5 text-slate-300">name: <span className="text-violet-300">&quot;Muhamad Rizki&quot;</span>,</p>
              <p className="pl-5 text-slate-300">role: <span className="text-cyan-300">&quot;Full Stack Developer&quot;</span>,</p>
              <p className="pl-5 text-slate-300">location: <span className="text-violet-300">&quot;Tasikmalaya&quot;</span>,</p>
              <p className="pl-5 text-slate-300">stack: [<span className="text-cyan-300">&quot;Next.js&quot;</span>, <span className="text-cyan-300">&quot;TypeScript&quot;</span>, <span className="text-cyan-300">&quot;Node.js&quot;</span>],</p>
              <p className="pl-5 text-slate-300">mission: <span className="text-violet-300">&quot;Build products people love&quot;</span></p>
              <p className="text-cyan-200/90">02 &#125;;</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
