"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";

const experiences = [
  {
    period: "2025 - Present",
    role: "Freelance Full Stack Developer",
    company: "Independent & Client Projects",
    points: [
      "Built responsive web apps with Next.js, TypeScript, and Tailwind CSS.",
      "Designed RESTful APIs and integrated third-party services.",
      "Improved lighthouse performance and maintainability across multiple projects.",
    ],
  },
  {
    period: "2024 - 2025",
    role: "Frontend Developer",
    company: "Campus & Community Collaborations",
    points: [
      "Delivered reusable UI systems for student-led digital initiatives.",
      "Implemented seamless micro-interactions using Framer Motion.",
      "Collaborated with designers to convert wireframes into production-ready interfaces.",
    ],
  },
  {
    period: "2023 - 2024",
    role: "Web Development Learner",
    company: "Universitas Siliwangi",
    points: [
      "Developed foundational backend and database skills with Node.js and SQL.",
      "Created personal experiments to sharpen architecture and deployment workflows.",
      "Strengthened problem-solving and clean code practices through consistent iteration.",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto w-full max-w-6xl px-6 py-24 md:px-8">
      <SectionHeading eyebrow="Journey" title="Experience" accent="Timeline" />

      <div className="relative ml-2 border-l border-cyan-300/20 pl-8 sm:ml-4 sm:pl-12">
        {experiences.map((item, index) => (
          <motion.article
            key={item.role}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: index * 0.12 }}
            className="group relative mb-8 rounded-3xl border border-white/10 bg-white/3 p-6 backdrop-blur last:mb-0 hover:border-violet-300/30"
          >
            <span className="absolute left-[-3.15rem] top-8 h-4 w-4 rounded-full border border-cyan-200/50 bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.7)]" />

            <p className="text-xs uppercase tracking-[0.22em] text-cyan-200/80">{item.period}</p>
            <h3 className="mt-2 text-2xl font-bold text-white">{item.role}</h3>
            <p className="mt-1 text-sm text-violet-200/85">{item.company}</p>

            <motion.ul
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.8 }}
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
              className="mt-5 space-y-2 text-slate-300/90"
            >
              {item.points.map((point) => (
                <motion.li
                  key={point}
                  variants={{ hidden: { opacity: 0, x: -14 }, show: { opacity: 1, x: 0 } }}
                  className="flex items-start gap-2"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  <span>{point}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
