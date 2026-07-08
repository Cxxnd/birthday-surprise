"use client";

import { motion } from "framer-motion";
import BlossomGarden from "@/components/BlossomGarden";
import { content } from "@/lib/content";

export default function WishesScene({ onNext }: { onNext: () => void }) {
    return (
        <div className="scene !justify-between overflow-hidden pt-24 pb-0">
            {/* ilustrasi taman bunga bercahaya sebagai latar bawah */}
            <div className="pointer-events-none absolute inset-0 -z-10">
                <BlossomGarden theme="teal" className="h-full" />
            </div>

            <div className="flex flex-col items-center">
                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-display text-4xl text-blush-300 mb-6 [text-shadow:0_2px_20px_rgba(0,0,0,0.8)]"
                >
                    {content.wishes.title}
                </motion.h2>

                <div className="max-w-md space-y-3 text-center text-sm text-white/80 leading-relaxed sm:text-base [text-shadow:0_1px_12px_rgba(0,0,0,0.9)]">
                    {content.wishes.paragraphs.map((p, i) => (
                        <motion.p
                            key={i}
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.12 }}
                        >
                            {p}
                        </motion.p>
                    ))}
                </div>

                <button onClick={onNext} className="btn-primary mt-8">
                    {content.wishes.cta} <span aria-hidden>→</span>
                </button>
            </div>

            {/* spacer supaya ilustrasi taman di bagian bawah punya ruang tampil */}
            <div className="h-[42vh] w-full shrink-0 sm:h-[46vh]" />
        </div>
    );
}
