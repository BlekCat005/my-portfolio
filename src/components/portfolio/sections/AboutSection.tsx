"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionHeading } from "../ui/SectionHeading";

const stats = [
  { label: "Years Learning", value: "3+" },
  { label: "Projects Built", value: "18+" },
  { label: "Core Skills", value: "12+" },
];

export function AboutSection() {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-6 py-24 md:px-8">
      <SectionHeading eyebrow="About" title="The Builder Behind" accent="The Code" />

      <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          initial={{ opacity: 0, x: -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-xl shadow-cyan-900/10 backdrop-blur"
        >
          <p className="text-lg leading-relaxed text-slate-200/90">
            I&apos;m Muhamad Rizki, a Full Stack Developer focused on building polished interfaces and reliable backend systems. I currently study at Universitas Siliwangi while actively developing web applications with modern JavaScript ecosystems.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-300/85">
            I enjoy translating complex ideas into intuitive digital products. My approach blends performance, maintainable architecture, and interaction design so every experience feels thoughtful and alive.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {stats.map((stat, index) => (
              <motion.article
                key={stat.label}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ delay: index * 0.1, duration: 0.45 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-5 transition-colors hover:border-cyan-300/30"
              >
                <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
                <p className="text-sm text-slate-400">{stat.label}</p>
              </motion.article>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="group relative"
        >
          <div className="absolute -inset-2 rounded-4xl bg-linear-to-r from-cyan-400/25 to-violet-400/25 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
          <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-slate-900/80 p-2">
            <Image
              src="/images/profile-avatar.svg"
              alt="Portrait of Muhamad Rizki"
              width={620}
              height={680}
              className="h-auto w-full rounded-[1.45rem] object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
