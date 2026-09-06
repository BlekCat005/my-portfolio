"use client";

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from "react";

export type Locale = "en" | "id";

const copy = {
  en: {
    languageLabel: "Language",
    navigationLabel: "Primary navigation",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    nav: { about: "About", experience: "Experience", skills: "Skills", projects: "Projects", contact: "Contact" },
    hero: {
      eyebrow: "Full Stack Universe",
      lineOne: "Building",
      accent: "Immersive",
      lineTwo: "Web Products",
      intro: "I’m Muhamad Rizki, a Full Stack Developer from Tasikmalaya and a student at Universitas Siliwangi. I craft fast, scalable products with clean UX and purposeful motion.",
      contact: "Contact Me",
      resume: "Download Resume",
      projects: "Featured Projects",
      role: "Full Stack Developer",
    },
    about: {
      eyebrow: "About",
      title: "The Builder Behind",
      accent: "The Code",
      paragraphs: [
        "I’m Muhamad Rizki, a Full Stack Developer focused on building polished interfaces and reliable backend systems. I study at Universitas Siliwangi while actively developing web applications with modern JavaScript ecosystems.",
        "I enjoy translating complex ideas into intuitive digital products. My approach blends performance, maintainable architecture, and interaction design so every experience feels thoughtful and alive.",
      ],
      stats: [
        { label: "Years Learning", value: "3+" },
        { label: "Projects Built", value: "18+" },
        { label: "Core Skills", value: "12+" },
      ],
    },
    experience: {
      eyebrow: "Journey",
      title: "Experience",
      accent: "Timeline",
      items: [
        {
          period: "2025 — Present",
          role: "Freelance Full Stack Developer",
          company: "Independent & Client Projects",
          points: ["Built responsive web apps with Next.js, TypeScript, and Tailwind CSS.", "Designed RESTful APIs and integrated third-party services.", "Improved Lighthouse performance and maintainability across multiple projects."],
        },
        {
          period: "2024 — 2025",
          role: "Frontend Developer",
          company: "Campus & Community Collaborations",
          points: ["Delivered reusable UI systems for student-led digital initiatives.", "Implemented seamless micro-interactions using Framer Motion.", "Collaborated with designers to turn wireframes into production-ready interfaces."],
        },
        {
          period: "2023 — 2024",
          role: "Web Development Learner",
          company: "Universitas Siliwangi",
          points: ["Developed foundational backend and database skills with Node.js and SQL.", "Created personal experiments to sharpen architecture and deployment workflows.", "Strengthened problem-solving and clean-code practices through consistent iteration."],
        },
      ],
    },
    skills: { eyebrow: "Inventory", title: "Tech", accent: "Stack" },
    projects: {
      eyebrow: "Selected Work",
      title: "Featured",
      accent: "Projects",
      view: "Live Demo",
      source: "Source Code",
      descriptions: [
        "A village information system that brings news, events, and public services together for the Bugel community.",
        "A real-time ticketing platform designed to simplify event discovery and ticket purchases.",
        "A responsive personal portfolio built to present projects, skills, and professional experience.",
      ],
    },
    contact: {
      eyebrow: "Connect",
      title: "Let’s Build",
      accent: "Something Great",
      name: "Your Name",
      email: "Email Address",
      message: "Tell me about your project...",
      send: "Send Message",
      note: "Submitting opens your email app with the message prepared.",
      availability: "Open for freelance work, collaborations, and internship opportunities.",
      location: "Based in Tasikmalaya, Indonesia — available for remote projects.",
      emailMe: "Email Me",
      subject: "Portfolio inquiry from",
    },
    footer: "Crafted with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
  },
  id: {
    languageLabel: "Bahasa",
    navigationLabel: "Navigasi utama",
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
    nav: { about: "Tentang", experience: "Pengalaman", skills: "Keahlian", projects: "Proyek", contact: "Kontak" },
    hero: {
      eyebrow: "Semesta Full Stack",
      lineOne: "Membangun Produk Web",
      accent: "Imersif",
      lineTwo: "yang Berkesan",
      intro: "Saya Muhamad Rizki, Full Stack Developer asal Tasikmalaya dan mahasiswa Universitas Siliwangi. Saya membangun produk yang cepat, skalabel, dengan UX bersih dan animasi yang bermakna.",
      contact: "Hubungi Saya",
      resume: "Unduh CV",
      projects: "Proyek Unggulan",
      role: "Full Stack Developer",
    },
    about: {
      eyebrow: "Tentang",
      title: "Sosok di Balik",
      accent: "Kode",
      paragraphs: [
        "Saya Muhamad Rizki, Full Stack Developer yang berfokus membangun antarmuka matang dan sistem backend yang andal. Saya berkuliah di Universitas Siliwangi sambil aktif mengembangkan aplikasi web dengan ekosistem JavaScript modern.",
        "Saya senang menerjemahkan ide kompleks menjadi produk digital yang intuitif. Pendekatan saya memadukan performa, arsitektur yang mudah dirawat, dan desain interaksi agar setiap pengalaman terasa matang dan hidup.",
      ],
      stats: [
        { label: "Tahun Belajar", value: "3+" },
        { label: "Proyek Dibangun", value: "18+" },
        { label: "Keahlian Utama", value: "12+" },
      ],
    },
    experience: {
      eyebrow: "Perjalanan",
      title: "Linimasa",
      accent: "Pengalaman",
      items: [
        {
          period: "2025 — Sekarang",
          role: "Freelance Full Stack Developer",
          company: "Proyek Mandiri & Klien",
          points: ["Membangun aplikasi web responsif dengan Next.js, TypeScript, dan Tailwind CSS.", "Merancang RESTful API dan mengintegrasikan layanan pihak ketiga.", "Meningkatkan performa Lighthouse dan kemudahan pemeliharaan pada berbagai proyek."],
        },
        {
          period: "2024 — 2025",
          role: "Frontend Developer",
          company: "Kolaborasi Kampus & Komunitas",
          points: ["Membangun sistem UI reusable untuk inisiatif digital mahasiswa.", "Menerapkan micro-interaction yang halus menggunakan Framer Motion.", "Berkolaborasi dengan desainer untuk mengubah wireframe menjadi antarmuka siap produksi."],
        },
        {
          period: "2023 — 2024",
          role: "Pembelajar Web Development",
          company: "Universitas Siliwangi",
          points: ["Membangun fondasi backend dan database menggunakan Node.js dan SQL.", "Membuat eksperimen pribadi untuk mengasah arsitektur dan alur deployment.", "Memperkuat kemampuan pemecahan masalah dan praktik clean code melalui iterasi rutin."],
        },
      ],
    },
    skills: { eyebrow: "Keahlian", title: "Tech", accent: "Stack" },
    projects: {
      eyebrow: "Karya Pilihan",
      title: "Proyek",
      accent: "Unggulan",
      view: "Lihat Demo",
      source: "Kode Sumber",
      descriptions: [
        "Sistem informasi desa yang menyatukan berita, acara, dan layanan publik untuk masyarakat Desa Bugel.",
        "Platform tiket real-time yang dirancang untuk mempermudah pencarian acara dan pembelian tiket.",
        "Portofolio personal responsif untuk menyajikan proyek, keahlian, dan pengalaman profesional.",
      ],
    },
    contact: {
      eyebrow: "Terhubung",
      title: "Mari Bangun",
      accent: "Sesuatu yang Hebat",
      name: "Nama Anda",
      email: "Alamat Email",
      message: "Ceritakan proyek Anda...",
      send: "Kirim Pesan",
      note: "Tombol kirim akan membuka aplikasi email dengan pesan yang sudah disiapkan.",
      availability: "Terbuka untuk pekerjaan freelance, kolaborasi, dan kesempatan magang.",
      location: "Berbasis di Tasikmalaya, Indonesia — tersedia untuk proyek remote.",
      emailMe: "Kirim Email",
      subject: "Pertanyaan portofolio dari",
    },
    footer: "Dibuat dengan Next.js, TypeScript, Tailwind CSS, dan Framer Motion.",
  },
} as const;

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  text: (typeof copy)[Locale];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const languageChangeEvent = "portfolio-language-change";

function subscribeToLocale(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(languageChangeEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(languageChangeEvent, callback);
  };
}

function getLocaleSnapshot(): Locale {
  return window.localStorage.getItem("portfolio-locale") === "id" ? "id" : "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore<Locale>(subscribeToLocale, getLocaleSnapshot, (): Locale => "en");

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(() => ({
    locale,
    setLocale: (nextLocale: Locale) => {
      window.localStorage.setItem("portfolio-locale", nextLocale);
      window.dispatchEvent(new Event(languageChangeEvent));
    },
    text: copy[locale],
  }), [locale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
