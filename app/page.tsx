"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import EnvelopeScene from "@/components/scenes/EnvelopeScene";
import HeroScene from "@/components/scenes/HeroScene";
import LetterScene from "@/components/scenes/LetterScene";
// import TimelineScene from "@/components/scenes/TimelineScene";
// import GalleryScene from "@/components/scenes/GalleryScene";
import MusicScene from "@/components/scenes/MusicScene";
import WishesScene from "@/components/scenes/WishesScene";
import GiftScene from "@/components/scenes/GiftScene";
import FinaleScene from "@/components/scenes/FinaleScene";

const STEP_COUNT = 7; // envelope + 6 story scenes

export default function Home() {
    const [step, setStep] = useState(0);
    const next = () => setStep((s) => Math.min(s + 1, STEP_COUNT - 1));

    return (
        <main className="relative min-h-[100dvh]">
            <AnimatePresence mode="wait">
                <motion.div
                    key={step}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* {step === 0 && <EnvelopeScene onOpened={next} />}
                    {step === 1 && <HeroScene onNext={next} />}
                    {step === 2 && <LetterScene onNext={next} />} */}
                    {/* {step === 3 && <TimelineScene onNext={next} />}
          {step === 4 && <GalleryScene onNext={next} />} */}
                    {/* {step === 3 && <MusicScene onNext={next} />}
                    {step === 4 && <WishesScene onNext={next} />}
                    {step === 5 && <GiftScene onNext={next} />} */}
                    {step === 0 && <FinaleScene />}
                </motion.div>
            </AnimatePresence>

            {step > 0 && (
                <div className="fixed bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-1.5">
                    {Array.from({ length: STEP_COUNT - 1 }, (_, i) => (
                        <span
                            key={i}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                                i === step - 1
                                    ? "w-5 bg-blush-400"
                                    : "w-1.5 bg-white/20"
                            }`}
                        />
                    ))}
                </div>
            )}
        </main>
    );
}
