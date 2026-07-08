"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import NebulaBackground from "@/components/NebulaBackground";
import BlossomFlower from "@/components/BlossomFlower";
import { content } from "@/lib/content";

export default function HeroScene({ onNext }: { onNext: () => void }) {
  return (
    <div className="scene">
      <NebulaBackground starCount={90} />

      <div className="pointer-events-none absolute bottom-0 left-2 opacity-70 sm:left-6">
        <BlossomFlower size={70} delay={1.2} />
      </div>
      <div className="pointer-events-none absolute bottom-0 right-2 opacity-70 sm:right-6">
        <BlossomFlower size={55} delay={1.5} />
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="font-display text-5xl sm:text-6xl font-bold text-center leading-[1.1] heading-gradient"
      >
        {content.hero.title1}
        <br />
        <span className="text-blush-400">{content.hero.title2}</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25 }}
        className="font-script text-4xl sm:text-5xl text-blush-200 mt-3"
      >
        {content.recipientName} <span aria-hidden>♥</span>
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-6 max-w-md text-center text-white/60 text-sm sm:text-base leading-relaxed"
      >
        {content.hero.tagline}
      </motion.p>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        onClick={onNext}
        className="btn-primary mt-10"
      >
        {content.hero.cta} <span aria-hidden>→</span>
      </motion.button>

      <motion.button
        aria-label="Lanjut ke bawah"
        onClick={onNext}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 text-white/40 hover:text-white/70"
      >
        <ChevronDown />
      </motion.button>
    </div>
  );
}
