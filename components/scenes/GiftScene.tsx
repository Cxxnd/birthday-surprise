"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import NebulaBackground from "@/components/NebulaBackground";
import { content } from "@/lib/content";

export default function GiftScene({ onNext }: { onNext: () => void }) {
    const [opened, setOpened] = useState(false);

    return (
        <div className="scene">
            <NebulaBackground starCount={60} />

            <AnimatePresence mode="wait">
                {!opened ? (
                    <motion.div
                        key="closed"
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex flex-col items-center"
                    >
                        <p className="mb-10 text-white/60">
                            {content.gift.subtitle}
                        </p>
                        <motion.button
                            aria-label="Buka hadiah"
                            onClick={() => setOpened(true)}
                            animate={{ y: [0, -6, 0] }}
                            transition={{
                                duration: 2.2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-blush-200 rounded-2xl"
                        >
                            <svg
                                width="180"
                                height="170"
                                viewBox="0 0 180 170"
                                fill="none"
                            >
                                <rect
                                    x="20"
                                    y="70"
                                    width="140"
                                    height="90"
                                    rx="8"
                                    fill="url(#box-grad)"
                                />
                                <rect
                                    x="20"
                                    y="70"
                                    width="140"
                                    height="24"
                                    fill="#7a1650"
                                />
                                <rect
                                    x="78"
                                    y="70"
                                    width="24"
                                    height="90"
                                    fill="#f472b6"
                                />
                                <path
                                    d="M90 70c-30-10-40-45-10-45 18 0 10 30 10 45z"
                                    fill="#f9a8d4"
                                />
                                <path
                                    d="M90 70c30-10 40-45 10-45-18 0-10 30-10 45z"
                                    fill="#f472b6"
                                />
                                <defs>
                                    <linearGradient
                                        id="box-grad"
                                        x1="20"
                                        y1="70"
                                        x2="160"
                                        y2="160"
                                        gradientUnits="userSpaceOnUse"
                                    >
                                        <stop stopColor="#5b1140" />
                                        <stop offset="1" stopColor="#3a0b2a" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </motion.button>
                        <p className="mt-8 text-xs text-white/40">
                            {content.gift.hint}
                        </p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="open"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, type: "spring" }}
                        className="glass-card max-w-md p-8 text-center"
                    >
                        <Heart
                            className="mx-auto mb-4 h-10 w-10 text-blush-400"
                            fill="currentColor"
                        />
                        <h3 className="font-display text-2xl text-blush-200 mb-3">
                            {content.gift.revealTitle}
                        </h3>
                        <p className="text-sm leading-relaxed text-white/70">
                            {content.gift.revealMessage}
                        </p>
                        <button onClick={onNext} className="btn-primary mt-6">
                            Lanjutkan <span aria-hidden>→</span>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
