"use client";

import Image from "next/image";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { LanguageProvider, useLanguage } from "@/components/portfolio/LanguageContext";
import { gameCopy, portfolioContent } from "./content";
import styles from "./GamePortfolio.module.css";

const sections = [
  { id: "home", image: "/images/game/hotbar/home-compass.webp" },
  { id: "profile", image: "/images/game/hotbar/profile-avatar.webp" },
  { id: "skills", image: "/images/game/hotbar/skills-book.webp" },
  { id: "projects", image: "/images/game/hotbar/projects-chest.webp" },
  { id: "experience", image: "/images/game/hotbar/experience-scroll.webp" },
  { id: "contact", image: "/images/game/hotbar/contact-envelope.webp" },
  { id: "resume", image: "/images/game/hotbar/resume-document.webp" },
] as const;

type SectionId = (typeof sections)[number]["id"];

const panelTone: Record<SectionId, string> = {
  home: styles.toneHome,
  profile: styles.toneProfile,
  skills: styles.toneSkills,
  projects: styles.toneProjects,
  experience: styles.toneJourney,
  contact: styles.toneContact,
  resume: styles.toneResume,
};

const panelVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 34 : -34,
    scale: 0.985,
    filter: "blur(4px)",
  }),
  center: { opacity: 1, x: 0, scale: 1, filter: "blur(0px)" },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -28 : 28,
    scale: 0.99,
    filter: "blur(3px)",
  }),
};

type SoundKind = "select" | "open" | "back";

function SectionContent({ section, locale }: { section: SectionId; locale: "en" | "id" }) {
  const content = portfolioContent[locale];
  const chipClass = `${styles.pixelText} border border-slate-600/70 bg-slate-900/80 px-2.5 py-1.5 text-[10px] font-bold text-cyan-100 sm:text-xs`;
  const labelClass = `${styles.pixelText} text-[10px] font-extrabold uppercase tracking-[0.17em] text-cyan-300 sm:text-xs`;

  if (section === "home") {
    return <div>
      <p className="max-w-xl text-sm leading-7 text-slate-200 sm:text-base sm:leading-8">{content.home.intro}</p>
      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        {content.home.stats.map(([label, value], index) => <div key={label} className={`${styles.contentCard} p-3`}><div className="mb-3 flex items-center justify-between"><span className="h-1.5 w-1.5 bg-cyan-300 shadow-[0_0_8px_#22d3ee]" /><span className={`${styles.pixelText} text-[9px] text-slate-500`}>0{index + 1}</span></div><p className={labelClass}>{label}</p><p className="mt-1.5 text-sm font-semibold text-white">{value}</p></div>)}
      </div>
      <p className="mt-5 text-sm text-slate-300">{content.home.prompt}</p>
      <p className={`${styles.pixelText} mt-4 flex items-center gap-2 text-[10px] font-bold text-emerald-300 sm:text-xs`}><span className="h-2 w-2 bg-emerald-300 shadow-[0_0_10px_#6ee7b7]" />{content.home.status}</p>
    </div>;
  }

  if (section === "profile") {
    return <div>
      <p className="text-sm leading-7 text-slate-200 sm:text-base">{content.profile.intro}</p>
      <dl className={`${styles.contentCard} mt-5 grid gap-x-6 gap-y-3 p-4 sm:grid-cols-2`}>
        {content.profile.facts.map(([label, value]) => <div key={label} className="border-b border-blue-300/15 pb-2"><dt className={labelClass}>{label}</dt><dd className="mt-1 text-sm text-slate-100">{value}</dd></div>)}
      </dl>
      <p className={`${labelClass} mt-5`}>{content.profile.traitsLabel}</p>
      <div className="mt-2 flex flex-wrap gap-2">{content.profile.traits.map((trait) => <span key={trait} className={chipClass}>{trait}</span>)}</div>
    </div>;
  }

  if (section === "skills") {
    return <div>
      <p className="text-sm leading-7 text-slate-200 sm:text-base">{content.skills.intro}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {content.skills.groups.map(([group, skills], index) => <section key={group} className={`${styles.contentCard} p-4`}><div className="flex items-center justify-between"><h3 className={labelClass}>{group}</h3><span className="text-lg text-violet-300" aria-hidden="true">{["✦", "◆", "⬡"][index]}</span></div><div className="my-3 h-px bg-violet-300/20" /><div className="flex flex-wrap gap-2">{skills.map((skill) => <span key={skill} className={chipClass}>{skill}</span>)}</div></section>)}
      </div>
    </div>;
  }

  if (section === "projects") {
    return <div>
      <p className="text-sm leading-7 text-slate-200 sm:text-base">{content.projects.intro}</p>
      <div className={`${styles.projectRail} -mx-1 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 lg:grid lg:grid-cols-3 lg:overflow-visible`}>
        {content.projects.items.map((project) => <article key={project.title} className={`${styles.contentCard} min-w-[86%] snap-center overflow-hidden sm:min-w-[48%] lg:min-w-0`}>
          <div className="relative h-24 border-b border-slate-700/80"><Image alt={`${project.title} preview`} fill sizes="220px" src={project.image} className="object-cover" /></div>
          <div className="p-3.5"><h3 className={`${styles.pixelText} text-sm font-black uppercase text-white`}>{project.title}</h3><p className="mt-2 text-xs leading-5 text-slate-300">{project.description}</p><div className="mt-3 flex flex-wrap gap-1.5">{project.stack.map((item) => <span key={item} className="border border-slate-700 bg-slate-900 px-2 py-1 text-[9px] font-semibold text-cyan-100">{item}</span>)}</div><div className="mt-4 flex gap-3"><a href={project.live} target="_blank" rel="noreferrer" className={`${labelClass} hover:text-white`}>{content.projects.live} ↗</a><a href={project.repo} target="_blank" rel="noreferrer" className={`${labelClass} text-slate-300 hover:text-white`}>{content.projects.source} ↗</a></div></div>
        </article>)}
      </div>
    </div>;
  }

  if (section === "experience") {
    return <div>
      <p className="text-sm leading-7 text-slate-200 sm:text-base">{content.journey.intro}</p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <section className={`${styles.contentCard} p-4`}><h3 className={labelClass}>{content.journey.educationLabel}</h3><div className={`${styles.questLine} mt-3 space-y-4 pl-5`}>{content.journey.education.map(([period, title, place]) => <div key={title} className="relative"><span className="absolute -left-[1.27rem] top-1 h-2.5 w-2.5 rotate-45 border border-pink-200 bg-pink-400 shadow-[0_0_10px_rgba(244,114,182,.7)]" /><p className="text-[10px] font-bold text-pink-300">{period}</p><p className="mt-1 text-sm font-bold text-white">{title}</p><p className="text-xs text-slate-400">{place}</p></div>)}</div></section>
        <section className={`${styles.contentCard} p-4`}><h3 className={labelClass}>{content.journey.certificationLabel}</h3><div className="mt-3 space-y-2">{content.journey.certifications.map(([year, title, issuer]) => <div key={title} className="flex gap-3 border-b border-pink-300/15 pb-2"><span className="text-[10px] font-bold text-pink-300">{year}</span><div><p className="text-sm font-semibold text-white">{title}</p><p className="text-xs text-slate-400">{issuer}</p></div><span className="ml-auto text-emerald-300" aria-label="Completed">✓</span></div>)}</div></section>
      </div>
    </div>;
  }

  if (section === "contact") {
    return <div>
      <p className="max-w-xl text-sm leading-7 text-slate-200 sm:text-base sm:leading-8">{content.contact.intro}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <a href="mailto:mrizki004@gmail.com" className={`${styles.contentCard} group p-4 transition hover:border-emerald-300/60`}><span className={labelClass}>{content.contact.emailLabel}</span><span className="mt-2 flex items-center justify-between gap-2 text-sm font-semibold text-white"><span className="truncate">mrizki004@gmail.com</span><span className="text-emerald-300 transition group-hover:translate-x-1">→</span></span></a>
        <a href="https://github.com/BlekCat005" target="_blank" rel="noreferrer" className={`${styles.contentCard} group p-4 transition hover:border-emerald-300/60`}><span className={labelClass}>{content.contact.githubLabel}</span><span className="mt-2 flex items-center justify-between gap-2 text-sm font-semibold text-white"><span className="truncate">github.com/BlekCat005</span><span className="text-emerald-300 transition group-hover:translate-x-1">↗</span></span></a>
      </div>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-300"><span>⌖ {content.contact.location}</span><span className="text-emerald-300">● {content.contact.availability}</span></div>
    </div>;
  }

  return <div>
    <p className="max-w-xl text-sm leading-7 text-slate-200 sm:text-base sm:leading-8">{content.resume.intro}</p>
    <div className="mt-5 grid gap-2 sm:grid-cols-2">{content.resume.includes.map((item, index) => <p key={item} className={`${styles.contentCard} flex items-center gap-3 p-3 text-sm text-slate-200`}><span className="grid h-6 w-6 shrink-0 place-items-center border border-sky-300/50 bg-sky-950 text-[10px] font-bold text-sky-200">{index + 1}</span>{item}</p>)}</div>
    <a href="/cv-muhamad-rizki.pdf" download className={`${styles.gameButton} ${styles.pixelText} mt-6 inline-flex px-6 py-3 text-xs font-black uppercase text-cyan-100 transition hover:-translate-y-1`}>{content.resume.button} ↓</a>
    <p className={`${styles.pixelText} mt-3 text-[10px] text-slate-400`}>{content.resume.note}</p>
  </div>;
}

function GameExperience() {
  const { locale, setLocale } = useLanguage();
  const copy = gameCopy[locale];
  const [entered, setEntered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [panelDirection, setPanelDirection] = useState(1);
  const [muted, setMuted] = useState(false);
  const [soundNotice, setSoundNotice] = useState<"on" | "off" | null>(null);
  const [loadedAssetCount, setLoadedAssetCount] = useState(0);
  const slotRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndexRef = useRef(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const soundNoticeTimerRef = useRef<number | null>(null);
  const startButtonRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const focusTimerRef = useRef<number | null>(null);
  const loadedAssetsRef = useRef(new Set<string>());
  const activeSection = sections[activeIndex];
  const activeCopy = copy.sections[activeSection.id as SectionId];

  const playSound = useCallback((kind: SoundKind, force = false) => {
    if (muted && !force) return;

    const AudioContextConstructor = window.AudioContext;
    const context = audioContextRef.current ?? new AudioContextConstructor();
    audioContextRef.current = context;
    const emitTone = () => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const now = context.currentTime;
      const frequencies = kind === "select" ? [540, 720] : kind === "open" ? [410, 680] : [460, 270];
      const duration = kind === "select" ? 0.1 : 0.18;

      oscillator.type = "square";
      oscillator.frequency.setValueAtTime(frequencies[0], now);
      oscillator.frequency.exponentialRampToValueAtTime(frequencies[1], now + duration);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.016);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + duration + 0.015);
    };

    if (context.state === "suspended") {
      void context.resume().then(emitTone);
    } else {
      emitTone();
    }
  }, [muted]);

  const selectSection = useCallback((index: number, open = true) => {
    setPanelDirection(index >= activeIndexRef.current ? 1 : -1);
    activeIndexRef.current = index;
    setActiveIndex(index);
    if (open) setEntered(true);
    playSound(open ? "open" : "select");
  }, [playSound]);

  const markAssetReady = useCallback((asset: string) => {
    if (loadedAssetsRef.current.has(asset)) return;
    loadedAssetsRef.current.add(asset);
    setLoadedAssetCount(loadedAssetsRef.current.size);
  }, []);

  const closePortfolio = useCallback(() => {
    setEntered(false);
    setPanelDirection(-1);
    activeIndexRef.current = 0;
    setActiveIndex(0);
    playSound("back");
    if (focusTimerRef.current) window.clearTimeout(focusTimerRef.current);
    focusTimerRef.current = window.setTimeout(() => startButtonRef.current?.focus(), 360);
  }, [playSound]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;

      const interactiveTarget =
        event.target instanceof HTMLElement
          ? event.target.closest("a, button, input, select, textarea, [contenteditable='true']")
          : null;
      const isHotbarControl = Boolean(interactiveTarget?.closest("#portfolio-menu"));

      const number = Number(event.key);
      if (Number.isInteger(number) && number >= 1 && number <= sections.length) {
        event.preventDefault();
        selectSection(number - 1);
        return;
      }

      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        if (interactiveTarget && !isHotbarControl) return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (activeIndexRef.current + direction + sections.length) % sections.length;
        setPanelDirection(direction);
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
        playSound("select");
        return;
      }

      if (event.key === "Enter") {
        if (interactiveTarget) return;
        event.preventDefault();
        setEntered(true);
        playSound("open");
      }

      if (event.key === "Escape") {
        event.preventDefault();
        closePortfolio();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closePortfolio, playSound, selectSection]);

  useEffect(() => {
    const hash = entered ? `#${activeSection.id}` : "#start";
    window.history.replaceState(null, "", hash);
  }, [activeSection.id, entered]);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 639px)").matches) return;
    slotRefs.current[activeIndex]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [activeIndex]);

  useEffect(() => () => {
    if (audioContextRef.current) void audioContextRef.current.close();
    if (soundNoticeTimerRef.current) window.clearTimeout(soundNoticeTimerRef.current);
    if (focusTimerRef.current) window.clearTimeout(focusTimerRef.current);
  }, []);

  const enterPortfolio = () => {
    setEntered(true);
    playSound("open");
  };

  const toggleSound = () => {
    const nextMuted = !muted;
    if (!nextMuted) playSound("open", true);
    setMuted(nextMuted);
    setSoundNotice(nextMuted ? "off" : "on");
    if (soundNoticeTimerRef.current) window.clearTimeout(soundNoticeTimerRef.current);
    soundNoticeTimerRef.current = window.setTimeout(() => setSoundNotice(null), 1400);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className={styles.shell} aria-busy={loadedAssetCount < 2}>
        <a href="#portfolio-menu" className={`${styles.pixelText} absolute left-3 top-3 z-70 -translate-y-24 border border-cyan-300 bg-slate-950 px-4 py-3 text-xs font-bold text-cyan-100 transition focus:translate-y-0`}>
          {copy.skipToMenu}
        </a>
        <Image
          alt=""
          className={styles.backdrop}
          fill
          fetchPriority="high"
          loading="eager"
          quality={60}
          sizes="100vw"
          src="/images/game/start-background-v1.webp"
          onLoad={() => markAssetReady("background")}
          onError={() => markAssetReady("background")}
        />
        <div className={styles.atmosphere} aria-hidden="true" />
        <div className={styles.scanlines} aria-hidden="true" />

        <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-4 sm:px-7 sm:py-6 lg:px-10">
          <div className={`${styles.pixelText} flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-100/80 sm:text-xs`}>
            <span className="h-2 w-2 rotate-45 bg-cyan-300 shadow-[0_0_12px_#22d3ee]" />
            Rizki.dev <span className="hidden text-slate-400 sm:inline">v1.0</span>
          </div>

          <div className="flex items-stretch gap-2">
            <button
              type="button"
              aria-label={muted ? copy.enableSound : copy.disableSound}
              aria-pressed={!muted}
              title={muted ? copy.soundMuted : copy.soundOn}
              onClick={toggleSound}
              className={`${styles.pixelText} flex min-h-11 min-w-11 items-center justify-center gap-1 border px-2 py-2 text-[10px] font-black transition sm:min-w-[4.6rem] ${muted ? "border-slate-600/70 bg-slate-950/75 text-slate-400 hover:text-white" : "border-emerald-300/80 bg-emerald-950/80 text-emerald-200 shadow-[0_0_16px_rgba(52,211,153,.35)]"}`}
            >
              <span aria-hidden="true">{muted ? "♪×" : "♪"}</span>
              <span className="hidden sm:inline">{muted ? "OFF" : "ON"}</span>
            </button>
            <div className="flex items-center gap-1 border border-slate-600/70 bg-slate-950/75 p-1 shadow-[0_8px_24px_rgba(2,6,23,.45)] backdrop-blur-md" aria-label={copy.language}>
              {(["en", "id"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={locale === item}
                  onClick={() => { setLocale(item); playSound("select"); }}
                  className={`${styles.pixelText} min-h-11 min-w-11 px-3 py-2 text-xs font-extrabold uppercase transition sm:min-w-14 sm:text-sm ${locale === item ? "bg-cyan-300 text-slate-950 shadow-[0_0_16px_rgba(34,211,238,.55)]" : "text-slate-300 hover:bg-slate-800 hover:text-white"}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </header>

        <AnimatePresence>
          {soundNotice && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              className={`${styles.pixelText} absolute right-4 top-20 z-50 border px-3 py-2 text-[10px] font-black uppercase shadow-xl sm:right-7 sm:top-24 ${soundNotice === "on" ? "border-emerald-300/70 bg-emerald-950/95 text-emerald-200" : "border-slate-500/70 bg-slate-950/95 text-slate-300"}`}
            >
              {soundNotice === "on" ? copy.soundOn : copy.soundMuted}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute inset-x-0 bottom-0 z-10 flex justify-end pointer-events-none">
          <motion.div
            animate={{ opacity: entered ? 0.5 : 1, x: entered ? 46 : 0 }}
            className="mr-[-2.5rem] sm:mr-[1vw] lg:mr-[4vw]"
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <Image
              alt="Voxel character of Muhamad Rizki"
              className={styles.character}
              height={1536}
              fetchPriority="high"
              loading="eager"
              quality={70}
              sizes="(max-width: 760px) 64vw, 48vw"
              src="/images/game/character-v1-optimized.webp"
              width={1024}
              onLoad={() => markAssetReady("character")}
              onError={() => markAssetReady("character")}
            />
          </motion.div>
        </div>

        <section className="relative z-20 flex h-full min-h-0 items-center px-5 pb-40 pt-24 sm:px-10 sm:pb-44 lg:px-[8vw] lg:pb-40">
          <AnimatePresence mode="wait" custom={panelDirection}>
            {!entered ? (
              <motion.div
                key="start"
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45 }}
                className="w-full max-w-4xl text-center lg:w-[68%]"
              >
                <div className="mx-auto mb-5 flex max-w-lg items-center gap-3 text-cyan-300 sm:mb-7">
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan-300" />
                  <span className="h-3 w-3 rotate-45 border-2 border-cyan-200 bg-cyan-400 shadow-[0_0_18px_#22d3ee]" />
                  <span className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-300" />
                </div>
                <h1 className={`${styles.pixelTitle} text-[clamp(2.65rem,8vw,7.6rem)] text-slate-50`}>Muhamad Rizki</h1>
                <p className={`${styles.pixelText} mt-5 text-[clamp(.9rem,2vw,1.65rem)] font-black uppercase tracking-[0.12em] text-cyan-300 [text-shadow:0_0_20px_rgba(34,211,238,.65)] sm:mt-7`}>
                  {copy.role}
                </p>
                <button
                  ref={startButtonRef}
                  type="button"
                  onClick={enterPortfolio}
                  className={`${styles.gameButton} ${styles.pixelText} mt-8 min-w-[min(100%,27rem)] px-8 py-4 text-sm font-black uppercase tracking-[0.08em] text-cyan-100 transition hover:-translate-y-1 hover:bg-cyan-950 focus-visible:-translate-y-1 sm:mt-10 sm:py-5 sm:text-lg`}
                >
                  {copy.enter}
                </button>
                <p className={`${styles.pixelText} mt-6 text-xs font-semibold text-slate-200/90 sm:text-sm`}>
                  <span aria-hidden="true" className="mr-2 text-cyan-300">◇ ──</span>
                  {copy.explore}
                  <span aria-hidden="true" className="ml-2 text-cyan-300">── ◇</span>
                </p>
              </motion.div>
            ) : (
              <motion.article
                ref={panelRef}
                key={activeSection.id}
                tabIndex={-1}
                aria-labelledby="active-panel-title"
                aria-live="polite"
                custom={panelDirection}
                variants={panelVariants}
                initial="enter"
                animate="center"
                exit="exit"
                onAnimationComplete={() => {
                  if (document.activeElement === document.body) panelRef.current?.focus();
                }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className={`${styles.panel} ${panelTone[activeSection.id]} max-h-[calc(100dvh-12.5rem)] w-full max-w-5xl overflow-y-auto p-5 sm:max-h-[calc(100dvh-13rem)] sm:p-7 lg:w-[68vw] lg:p-8`}
              >
                <div className="flex items-center gap-4">
                  <div className={`${styles.panelIcon} relative h-16 w-16 shrink-0 border bg-slate-950/80 p-2 sm:h-20 sm:w-20`}>
                    <Image alt="" fill sizes="80px" src={activeSection.image} className="object-contain p-1" />
                  </div>
                  <div>
                    <p className={`${styles.pixelText} ${styles.panelEyebrow} text-[10px] font-extrabold uppercase tracking-[0.22em] sm:text-xs`}>
                      Rizki.dev · Slot {activeIndex + 1}
                    </p>
                    <h2 id="active-panel-title" className={`${styles.pixelText} mt-2 text-xl font-black uppercase text-white sm:text-3xl`}>{activeCopy.title}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={closePortfolio}
                    aria-label={copy.closePanel}
                    title={copy.closePanel}
                    className={`${styles.pixelText} ml-auto grid min-h-11 min-w-11 shrink-0 place-items-center border border-slate-600/75 bg-slate-950/70 text-lg font-black text-slate-300 transition hover:border-cyan-300 hover:text-white`}
                  >
                    ×
                  </button>
                </div>
                <div className={`${styles.panelDivider} my-6 h-px`} />
                <SectionContent section={activeSection.id} locale={locale} />
                <p className={`${styles.pixelText} mt-8 text-[10px] font-bold uppercase text-slate-400 sm:text-xs`}>{copy.back}</p>
              </motion.article>
            )}
          </AnimatePresence>
        </section>

        <nav id="portfolio-menu" tabIndex={-1} className="absolute inset-x-0 bottom-5 z-40 sm:bottom-7" aria-label={copy.menu}>
          <div className={`${styles.hotbarScroll} mx-auto flex max-w-full snap-x gap-2 overflow-x-auto px-[calc(50vw-1.8rem)] pb-8 pt-10 sm:justify-center sm:overflow-visible sm:px-5`}>
            {sections.map((section, index) => {
              const itemCopy = copy.sections[section.id];
              const active = index === activeIndex;
              return (
                <div key={section.id} className={`${styles.slotWrap} snap-center`}>
                  <span aria-hidden="true" className={`${styles.slotTooltip} ${active ? styles.slotTooltipActive : ""}`}>{itemCopy.label}</span>
                  <button
                    ref={(node) => { slotRefs.current[index] = node; }}
                    type="button"
                    title={`${index + 1}. ${itemCopy.label}`}
                    aria-label={`${index + 1}. ${itemCopy.label}`}
                    aria-current={entered && active ? "page" : undefined}
                    onClick={() => selectSection(index)}
                    className={`${styles.slot} transition duration-200 hover:-translate-y-1 ${active ? styles.slotActive : ""}`}
                  >
                    <motion.span
                      className={styles.slotIcon}
                      animate={{ y: active ? -2 : 0, scale: active ? 1.08 : 1 }}
                      transition={{ type: "spring", stiffness: 360, damping: 22 }}
                    >
                      <Image alt="" fill sizes="80px" src={section.image} className="object-contain p-[12%] drop-shadow-[0_4px_5px_rgba(0,0,0,.48)]" />
                    </motion.span>
                  </button>
                  <span aria-hidden="true" className={`${styles.slotNumber} ${active ? styles.slotNumberActive : ""}`}>{index + 1}</span>
                </div>
              );
            })}
          </div>
          <p className={`${styles.pixelText} hidden text-center text-[10px] font-semibold text-slate-300/75 sm:block`}>{copy.controls}</p>
        </nav>

        <AnimatePresence>
          {loadedAssetCount < 2 && (
            <motion.div
              className="absolute left-1/2 top-20 z-50 -translate-x-1/2 border border-cyan-300/35 bg-slate-950/85 px-3 py-2 backdrop-blur-sm sm:top-24"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.18 }}
              aria-live="polite"
              aria-label={copy.loading}
            >
              <div className="text-center">
                <p className={`${styles.pixelText} mb-2 text-[9px] font-black uppercase tracking-[0.18em] text-cyan-100`}>Loading world</p>
                <div className={styles.loaderTrack} aria-hidden="true">
                  {Array.from({ length: 8 }, (_, index) => (
                    <motion.span
                      key={index}
                      className={`${styles.loaderBlock} ${index < loadedAssetCount * 4 ? styles.loaderBlockActive : ""}`}
                      animate={index < loadedAssetCount * 4 ? { opacity: [0.6, 1] } : { opacity: 0.45 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}

export default function GamePortfolio() {
  return (
    <LanguageProvider>
      <GameExperience />
    </LanguageProvider>
  );
}
