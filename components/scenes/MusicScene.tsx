"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Play, Pause, SkipBack, SkipForward, Music2 } from "lucide-react";
import NebulaBackground from "@/components/NebulaBackground";
import { content } from "@/lib/content";

function formatTime(sec: number) {
    if (!isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
}

/** Ubah "menit:detik" (mis. "1:05") jadi total detik */
function parseTime(mmss: string): number {
    const [m, s] = mmss.split(":").map(Number);
    return (m || 0) * 60 + (s || 0);
}

export default function MusicScene({ onNext }: { onNext: () => void }) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const lyricRefs = useRef<(HTMLParagraphElement | null)[]>([]);
    const [playing, setPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [unavailable, setUnavailable] = useState(false);

    const lyricTimes = useMemo(
        () => content.music.lyrics.map((line) => parseTime(line.time)),
        [],
    );

    // baris terakhir yang waktunya sudah lewat = baris yang lagi dinyanyikan
    const activeIndex = useMemo(() => {
        let idx = -1;
        for (let i = 0; i < lyricTimes.length; i++) {
            if (progress >= lyricTimes[i]) idx = i;
        }
        return idx;
    }, [progress, lyricTimes]);

    useEffect(() => {
        lyricRefs.current[activeIndex]?.scrollIntoView({
            behavior: "smooth",
            block: "center",
        });
    }, [activeIndex]);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;
        const onTime = () => setProgress(audio.currentTime);
        const onMeta = () => setDuration(audio.duration);
        const onEnd = () => setPlaying(false);
        audio.addEventListener("timeupdate", onTime);
        audio.addEventListener("loadedmetadata", onMeta);
        audio.addEventListener("ended", onEnd);
        return () => {
            audio.removeEventListener("timeupdate", onTime);
            audio.removeEventListener("loadedmetadata", onMeta);
            audio.removeEventListener("ended", onEnd);
        };
    }, []);

    function toggle() {
        const audio = audioRef.current;
        if (!audio) return;
        if (playing) {
            audio.pause();
            setPlaying(false);
        } else {
            audio
                .play()
                .then(() => setPlaying(true))
                .catch(() => setUnavailable(true));
        }
    }

    return (
        <div className="scene">
            <NebulaBackground starCount={40} />
            <audio ref={audioRef} src={content.music.src} preload="metadata" />

            <div className="glass-card w-full max-w-lg p-8">
                <div className="flex items-center gap-6">
                    <motion.div
                        className="relative h-28 w-28 shrink-0 rounded-full bg-black shadow-lg sm:h-32 sm:w-32"
                        animate={{ rotate: playing ? 360 : 0 }}
                        transition={{
                            repeat: playing ? Infinity : 0,
                            duration: 4,
                            ease: "linear",
                        }}
                    >
                        <div className="absolute inset-2 rounded-full border border-white/10" />
                        <div className="absolute inset-6 overflow-hidden rounded-full bg-gradient-to-br from-blush-500 to-nebula-mid">
                            {content.music.coverImage && (
                                <Image
                                    src={content.music.coverImage}
                                    alt={`Cover ${content.music.title}`}
                                    fill
                                    className="object-cover"
                                    sizes="128px"
                                />
                            )}
                        </div>
                        <div className="absolute inset-[46%] rounded-full bg-void" />
                    </motion.div>

                    <div className="min-w-0">
                        <p className="truncate font-display text-xl text-white">
                            {content.music.title}{" "}
                            <span className="text-blush-400">♥</span>
                        </p>
                        <p className="truncate text-sm text-white/50">
                            {content.music.artist}
                        </p>

                        <div className="mt-4 flex items-center gap-3">
                            <button
                                aria-label="Sebelumnya"
                                className="text-white/50 hover:text-white"
                            >
                                <SkipBack className="h-4 w-4" />
                            </button>
                            <button
                                aria-label={playing ? "Jeda" : "Putar"}
                                onClick={toggle}
                                className="flex h-11 w-11 items-center justify-center rounded-full bg-blush-500 text-white hover:bg-blush-600"
                            >
                                {playing ? (
                                    <Pause className="h-5 w-5" />
                                ) : (
                                    <Play className="h-5 w-5 translate-x-0.5" />
                                )}
                            </button>
                            <button
                                aria-label="Berikutnya"
                                className="text-white/50 hover:text-white"
                            >
                                <SkipForward className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-5">
                    <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                            className="h-full rounded-full bg-blush-400"
                            style={{
                                width: duration
                                    ? `${(progress / duration) * 100}%`
                                    : "0%",
                            }}
                        />
                    </div>
                    <div className="mt-1 flex justify-between text-[11px] text-white/40">
                        <span>{formatTime(progress)}</span>
                        <span>{formatTime(duration)}</span>
                    </div>
                </div>

                {unavailable && (
                    <p className="mt-3 flex items-center gap-1.5 text-xs text-white/35">
                        <Music2 className="h-3.5 w-3.5" /> Tambahkan file lagu
                        di public/music/song.mp3
                    </p>
                )}

                <div className="no-scrollbar mt-6 max-h-32 space-y-2 overflow-y-auto border-t border-white/10 pt-4 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]">
                    {content.music.lyrics.map((line, i) => (
                        <p
                            key={i}
                            ref={(el) => {
                                lyricRefs.current[i] = el;
                            }}
                            className={`text-sm transition-all duration-300 ${
                                i === activeIndex
                                    ? "scale-100 font-medium text-blush-300"
                                    : "text-white/30"
                            }`}
                        >
                            {line.text}
                        </p>
                    ))}
                </div>
            </div>

            <button onClick={onNext} className="btn-primary mt-10">
                Lanjutkan <span aria-hidden>→</span>
            </button>
        </div>
    );
}
