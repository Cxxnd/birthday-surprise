"use client";

import { motion } from "framer-motion";
import NebulaBackground from "@/components/NebulaBackground";
import MemoryFrame from "@/components/MemoryFrame";
import { content } from "@/lib/content";

export default function LetterScene({ onNext }: { onNext: () => void }) {
    return (
        <div className="scene">
            <NebulaBackground starCount={40} />

            <div className="grid w-full max-w-4xl grid-cols-1 gap-8 md:grid-cols-2 md:items-center">
                <motion.div
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <MemoryFrame
                        src="/images/hero/letter-photo.png"
                        alt={`Foto ${content.recipientName}`}
                        aspect="aspect-[3/4]"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="glass-card p-8"
                >
                    <h2 className="font-display text-2xl text-blush-200 mb-4">
                        {content.letter.greeting}
                    </h2>
                    <div className="space-y-4 text-sm sm:text-base leading-relaxed text-white/75">
                        {content.letter.paragraphs.map((p, i) => (
                            <p key={i}>{p}</p>
                        ))}
                    </div>
                    <p className="font-script text-3xl text-blush-300 mt-6 text-right">
                        {content.letter.signOff} <span aria-hidden>♥</span>
                    </p>
                    <button onClick={onNext} className="btn-primary mt-6">
                        {content.letter.cta} <span aria-hidden>→</span>
                    </button>
                </motion.div>
            </div>
        </div>
    );
}
