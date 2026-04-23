"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, GitBranch, Send } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";

const socials = [
  { label: "GitHub", href: "https://github.com/BlekCat005", icon: GitBranch },
  { label: "LinkedIn", href: "https://linkedin.com/in/muhamad-rizki-561520294", icon: BriefcaseBusiness },
  
];

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto w-full max-w-6xl px-6 py-24 md:px-8">
      <SectionHeading eyebrow="Connect" title="Let&apos;s Build" accent="Something Great" />

      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
          className="space-y-4 rounded-3xl border border-white/10 bg-white/4 p-6 backdrop-blur"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition-all placeholder:text-slate-500 focus:border-cyan-300/55 focus:shadow-[0_0_18px_rgba(34,211,238,0.22)]"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition-all placeholder:text-slate-500 focus:border-cyan-300/55 focus:shadow-[0_0_18px_rgba(34,211,238,0.22)]"
          />
          <textarea
            rows={5}
            placeholder="Tell me about your project..."
            className="w-full resize-none rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition-all placeholder:text-slate-500 focus:border-violet-300/55 focus:shadow-[0_0_18px_rgba(167,139,250,0.22)]"
          />

          <motion.button
            type="button"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.99 }}
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/30 bg-cyan-400/15 px-5 py-3 text-sm font-semibold text-cyan-100"
          >
            Send Message <Send className="h-4 w-4" />
          </motion.button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/10 bg-white/4 p-6 backdrop-blur"
        >
          <p className="text-lg text-slate-200">
            Open for freelance work, collaborations, and internship opportunities.
          </p>
          <p className="mt-3 text-slate-400">
            Based in Tasikmalaya, Indonesia — available for remote projects.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -4, scale: 1.04 }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-slate-900/70 px-4 py-2 text-sm text-slate-200 transition-colors hover:border-cyan-300/45 hover:text-cyan-200"
                >
                  <Icon className="h-4 w-4" /> {social.label}
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
