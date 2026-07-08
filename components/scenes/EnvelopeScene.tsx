"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import NebulaBackground from "@/components/NebulaBackground";
import { content } from "@/lib/content";

const floatingHearts = [
  { top: "12%", left: "8%", size: 22, delay: 0 },
  { top: "70%", left: "12%", size: 16, delay: 0.6 },
  { top: "22%", left: "88%", size: 18, delay: 0.3 },
  { top: "78%", left: "85%", size: 24, delay: 0.9 },
  { top: "45%", left: "5%", size: 14, delay: 1.2 },
];

export default function EnvelopeScene({ onOpened }: { onOpened: () => void }) {
  const [opening, setOpening] = useState(false);

  function handleOpen() {
    if (opening) return;
    setOpening(true);
    setTimeout(onOpened, 950);
  }

  return (
    <div className="scene">
      <NebulaBackground starCount={70} />

      {floatingHearts.map((h, i) => (
        <Heart
          key={i}
          className="absolute text-blush-400/25 animate-drift"
          style={{ top: h.top, left: h.left, animationDelay: `${h.delay}s` }}
          width={h.size}
          height={h.size}
          fill="currentColor"
        />
      ))}

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="font-script text-4xl text-blush-200 mb-2"
      >
        {content.envelope.eyebrow} <Heart className="inline h-6 w-6 -translate-y-1" fill="currentColor" />
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-white/50 text-sm mb-14 tracking-wide"
      >
        {content.envelope.subtitle}
      </motion.p>

      <motion.button
        aria-label="Buka amplop"
        onClick={handleOpen}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={
          opening
            ? { scale: [1, 1.06, 22], opacity: [1, 1, 0] }
            : { opacity: 1, scale: 1, y: [0, -8, 0] }
        }
        transition={
          opening
            ? { duration: 0.9, times: [0, 0.3, 1], ease: "easeIn" }
            : { y: { duration: 3, repeat: Infinity, ease: "easeInOut" }, opacity: { duration: 0.6 } }
        }
        className="relative focus-visible:outline focus-visible:outline-2 focus-visible:outline-blush-200 rounded-3xl"
      >
        <svg width="220" height="150" viewBox="0 0 220 150" fill="none">
          <rect x="4" y="4" width="212" height="142" rx="14" fill="url(#env-grad)" />
          <path d="M4 18 L110 90 L216 18" stroke="#ffffff40" strokeWidth="2" fill="none" />
          <circle cx="110" cy="75" r="18" fill="#f472b6" />
          <path
            d="M110 84c-9-7-16-12-16-19 0-5 4-8 8-8 4 0 6 2 8 5 2-3 4-5 8-5 4 0 8 3 8 8 0 7-7 12-16 19z"
            fill="#fff"
          />
          <defs>
            <linearGradient id="env-grad" x1="0" y1="0" x2="220" y2="150" gradientUnits="userSpaceOnUse">
              <stop stopColor="#f472b6" />
              <stop offset="1" stopColor="#d6266f" />
            </linearGradient>
          </defs>
        </svg>
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className="mt-10 text-xs text-white/40 tracking-wide"
      >
        {content.envelope.hint}
      </motion.p>
    </div>
  );
}
