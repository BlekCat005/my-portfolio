"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../LanguageContext";
import { SectionHeading } from "../ui/SectionHeading";

const techStack = [
  "Next.js",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Framer Motion",
  "Node.js",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "Git & GitHub",
];

function MarqueeRow({ reverse = false }: { reverse?: boolean }) {
  const items = [...techStack, ...techStack];

  return (
    <div className="overflow-hidden py-3">
      <motion.div
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className="flex w-max gap-4 pr-4"
      >
        {items.map((tech, index) => (
          <motion.div
            key={`${tech}-${index}`}
            whileHover={{ scale: 1.06, y: -2 }}
            className="group rounded-2xl border border-white/10 bg-slate-900/80 px-6 py-4 text-sm font-semibold text-slate-100 shadow-[0_0_0_rgba(34,211,238,0.0)] backdrop-blur transition-all hover:border-cyan-300/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]"
          >
            {tech}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export function TechStackSection() {
  const { text } = useLanguage();

  return (
    <section id="skills" className="mx-auto w-full max-w-6xl px-6 py-24 md:px-8">
      <SectionHeading eyebrow={text.skills.eyebrow} title={text.skills.title} accent={text.skills.accent} />
      <div className="rounded-3xl border border-white/10 bg-white/3 p-5 backdrop-blur md:p-7">
        <MarqueeRow />
        <MarqueeRow reverse />
      </div>
    </section>
  );
}
