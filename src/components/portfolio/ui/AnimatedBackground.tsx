"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -top-56 left-1/2 h-144 w-xl -translate-x-1/2 rounded-full bg-cyan-400/16 blur-[130px]"
        animate={{ x: ["-18%", "16%", "-18%"], y: ["-6%", "12%", "-6%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-40 top-1/3 h-120 w-120 rounded-full bg-violet-500/14 blur-[130px]"
        animate={{ x: [0, -80, 0], y: [0, 70, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.08),transparent_35%),radial-gradient(circle_at_80%_70%,rgba(139,92,246,0.12),transparent_30%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(2,6,23,0.35),rgba(2,6,23,0.95))]" />
    </div>
  );
}
