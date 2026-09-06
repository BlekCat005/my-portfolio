"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "../LanguageContext";
import { SectionHeading } from "../ui/SectionHeading";

const projects = [
  {
    title: "Web Desa Bugel",
    tags: ["React", "Tailwind CSS", "MongoDB"],
    previewImage: "/images/projects/web-desa-bugel.jpg",
    previewAlt: "Preview Web Desa Bugel",
    projectUrl: "https://bugeldesa.site",
    repositoryUrl: "https://github.com/BlekCat005/bugel-fe",
  },
  {
    title: "Tiketin",
    tags: ["Next.js", "Node.js", "Express", "MongoDB"],
    previewImage: "/images/projects/tiketin.jpg",
    previewAlt: "Preview Web Tiketin",
    projectUrl: "https://front-end-tiket-in-sistem-informasi.vercel.app/",
    repositoryUrl: "https://github.com/BlekCat005/front-end-TiketIn",
  },
  {
    title: "Portfolio Website",
    tags: ["Next.js", "Framer Motion", "Tailwind CSS"],
    previewImage: "/images/projects/portfolio-website.jpg",
    previewAlt: "Preview Portfolio Website",
    projectUrl: "https://my-portfolio-blekcats-projects.vercel.app/",
    repositoryUrl: "https://github.com/BlekCat005/my-portfolio",
  },
];

export function ProjectsSection() {
  const { text } = useLanguage();

  return (
    <section id="projects" className="mx-auto w-full max-w-6xl px-6 py-24 md:px-8">
      <SectionHeading eyebrow={text.projects.eyebrow} title={text.projects.title} accent={text.projects.accent} />

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            whileHover={{ y: -8, rotateX: 2.2, rotateY: -2.2 }}
            style={{ transformStyle: "preserve-3d" }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 p-6 backdrop-blur"
          >
            <div className="absolute -inset-4 bg-linear-to-br from-cyan-400/0 via-cyan-400/0 to-violet-400/0 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100 group-hover:from-cyan-400/20 group-hover:to-violet-400/20" />
            <div className="relative z-10">
              <div className="mb-4 h-40 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70">
                <motion.div whileHover={{ scale: 1.06 }} transition={{ duration: 0.35 }} className="h-full w-full">
                  <Image
                    src={project.previewImage}
                    alt={project.previewAlt}
                    width={800}
                    height={420}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </div>

              <h3 className="text-2xl font-bold text-white">{project.title}</h3>
              <p className="mt-3 text-slate-300/90">{text.projects.descriptions[index]}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-cyan-100/90">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-4">
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                >
                  {text.projects.view} <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
                >
                  {text.projects.source} <GitBranch className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
