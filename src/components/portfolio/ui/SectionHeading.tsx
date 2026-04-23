"use client";

import { motion } from "framer-motion";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  accent?: string;
};

export function SectionHeading({ eyebrow, title, accent }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mb-10"
    >
      <p className="mb-3 inline-flex rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-1 text-xs uppercase tracking-[0.32em] text-cyan-200/90">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
        {title} {accent ? <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-300 to-violet-300">{accent}</span> : null}
      </h2>
    </motion.div>
  );
}
