"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Play, Film } from "lucide-react";
import NebulaBackground from "@/components/NebulaBackground";
import BlossomFlower from "@/components/BlossomFlower";
import { content } from "@/lib/content";
import BlossomGarden from "@/components/BlossomGarden";

function seeded(seed: number) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

const CONFETTI_COLORS = ["#f472b6", "#a78bfa", "#facc15", "#38bdf8", "#fb7185"];

export default function FinaleScene() {
    const confetti = useMemo(
        () =>
            Array.from({ length: 40 }, (_, i) => ({
                left: seeded(i * 17.3) * 100,
                delay: seeded(i * 5.7 + 2) * 3,
                duration: 3 + seeded(i * 9.1 + 4) * 3,
                color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                size: 5 + seeded(i * 3.3 + 6) * 5,
            })),
        [],
    );

    return (
        <div className="scene">
            <NebulaBackground starCount={50} />
            <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
                <BlossomGarden theme="teal" className="w-full h-full" />
            </div>
            {/* 
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {confetti.map((c, i) => (
                    <motion.span
                        key={i}
                        className="absolute top-0 rounded-sm"
                        style={{
                            left: `${c.left}%`,
                            width: c.size,
                            height: c.size * 1.6,
                            backgroundColor: c.color,
                        }}
                        initial={{ y: -20, opacity: 0, rotate: 0 }}
                        animate={{
                            y: "110vh",
                            opacity: [0, 1, 1, 0],
                            rotate: 360,
                        }}
                        transition={{
                            duration: c.duration,
                            delay: c.delay,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    />
                ))}
            </div> */}

            <div className="pointer-events-none absolute bottom-0 left-2 opacity-80 sm:left-8">
                <BlossomFlower size={65} delay={0.6} />
            </div>
            <div className="pointer-events-none absolute bottom-0 right-2 opacity-80 sm:right-8">
                <BlossomFlower size={80} delay={0.9} />
            </div>
            {/* 
            <motion.h2
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="font-display text-4xl sm:text-5xl heading-gradient mb-8 tracking-wide"
            >
                {content.finale.title}
            </motion.h2>

            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10"
            >
                {content.finale.videoSrc ? (
                    <video
                        src={content.finale.videoSrc}
                        controls
                        autoPlay
                        loop
                        className="aspect-video w-full bg-black object-cover"
                    />
                ) : (
                    <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-nebula-mid/50 to-black/50 text-white/40">
                        <Film className="h-8 w-8" strokeWidth={1.4} />
                        <span className="text-xs">Video kejutan di sini</span>
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blush-500/70">
                            <Play className="h-5 w-5 translate-x-0.5 text-white" />
                        </span>
                    </div>
                )}
            </motion.div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.7 }}
                className="font-script text-3xl text-blush-200 mt-8"
            >
                {content.finale.thanksScript} <span aria-hidden>♥</span>
            </motion.p>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.65, duration: 0.7 }}
                className="mt-2 max-w-sm text-center text-sm text-white/60"
            >
                {content.finale.message}
            </motion.p>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.7 }}
                className="font-script text-2xl text-blush-300 mt-4"
            >
                {content.finale.closing} <span aria-hidden>♥</span>
            </motion.p>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.95, duration: 0.7 }}
                className="mt-4 text-center text-sm text-white/60"
            >
                {content.finale.footer}
            </motion.p> */}
        </div>
    );
}
