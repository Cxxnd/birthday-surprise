"use client";

import { useMemo } from "react";

function seeded(seed: number) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

type Props = {
    className?: string;
    /** ganti jadi true untuk versi tema pink (default: teal seperti referensi) */
    theme?: "teal" | "blush";
};

/**
 * Ilustrasi taman bunga bercahaya dengan rumput & kunang-kunang,
 * terinspirasi dari referensi gambar, digambar ulang dari nol pakai SVG.
 */
export default function BlossomGarden({
    className = "",
    theme = "teal",
}: Props) {
    const petal = theme === "teal" ? "#8fe3d8" : "#f9c9de";
    const petalCore = theme === "teal" ? "#d9fbf5" : "#fff0f6";
    const leafDark = theme === "teal" ? "#0d4f52" : "#5b1e45";
    const leafMid = theme === "teal" ? "#1e8a86" : "#a3315f";
    const stemColor = theme === "teal" ? "#2fa6a0" : "#c25b8c";
    const grassColors =
        theme === "teal"
            ? ["#1a6b3c", "#22984f", "#166534"]
            : ["#3f7d4a", "#2f9950", "#1f6b3a"];

    const fireflies = useMemo(
        () =>
            Array.from({ length: 26 }, (_, i) => ({
                cx: 40 + seeded(i * 12.9) * 1000,
                cy: 30 + seeded(i * 7.7 + 1) * 380,
                r: 2 + seeded(i * 3.3 + 2) * 3,
                color: i % 3 === 0 ? "#facc15" : "#5ee0ff",
                delay: seeded(i * 5.1 + 3) * 4,
                dur: 2.5 + seeded(i * 9.9 + 4) * 2.5,
            })),
        [],
    );

    const grassBlades = useMemo(
        () =>
            Array.from({ length: 22 }, (_, i) => {
                const x = 30 + (i / 21) * 1020 + (seeded(i * 4.2) - 0.5) * 30;
                const h = 90 + seeded(i * 6.6 + 1) * 130;
                const lean = (seeded(i * 8.8 + 2) - 0.5) * 60;
                const color = grassColors[i % grassColors.length];
                // skip a gap in the middle where the bush sits
                return { x, h, lean, color, hide: x > 380 && x < 700 };
            }),
        [grassColors],
    );

    const bush = useMemo(
        () =>
            Array.from({ length: 16 }, (_, i) => ({
                cx: 380 + seeded(i * 3.1) * 320,
                cy: 780 + seeded(i * 4.4 + 1) * 130,
                r: 55 + seeded(i * 5.5 + 2) * 55,
                opacity: 0.55 + seeded(i * 6.6 + 3) * 0.4,
            })),
        [],
    );

    const flowers = [
        { x: 380, topY: 380, baseY: 850, tilt: -6, scale: 0.82, delay: 0.3 },
        { x: 540, topY: 210, baseY: 860, tilt: 0, scale: 1, delay: 0 },
        { x: 700, topY: 340, baseY: 850, tilt: 7, scale: 0.88, delay: 0.55 },
    ];

    return (
        <div className={`relative w-full ${className}`}>
            <svg
                viewBox="0 0 1080 980"
                className="h-full w-full"
                preserveAspectRatio="xMidYMax slice"
            >
                <defs>
                    <radialGradient id="bg-glow" cx="55%" cy="30%" r="70%">
                        <stop
                            offset="0%"
                            stopColor={theme === "teal" ? "#0a2b2b" : "#2a1030"}
                        />
                        <stop offset="100%" stopColor="#050308" />
                    </radialGradient>
                    <linearGradient id="petal-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={petalCore} />
                        <stop offset="100%" stopColor={petal} />
                    </linearGradient>
                    <linearGradient id="stem-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={stemColor} />
                        <stop offset="100%" stopColor={leafDark} />
                    </linearGradient>
                    <radialGradient id="core-grad" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#fff7cc" />
                        <stop offset="100%" stopColor="#f4c542" />
                    </radialGradient>
                    <filter
                        id="soft-glow"
                        x="-80%"
                        y="-80%"
                        width="260%"
                        height="260%"
                    >
                        <feGaussianBlur stdDeviation="6" />
                    </filter>
                </defs>

                <rect width="1080" height="980" fill="url(#bg-glow)" />

                {/* kunang-kunang & kilau */}
                {fireflies.map((f, i) => (
                    <circle
                        key={i}
                        cx={f.cx}
                        cy={f.cy}
                        r={f.r}
                        fill={f.color}
                        opacity={0.7}
                        style={{
                            animation: `bg-twinkle ${f.dur}s ease-in-out ${f.delay}s infinite, bg-float ${
                                f.dur * 1.6
                            }s ease-in-out ${f.delay}s infinite`,
                            transformOrigin: `${f.cx}px ${f.cy}px`,
                        }}
                    />
                ))}

                {/* semak daun di dasar */}
                <g opacity="0.95">
                    {bush.map((b, i) => (
                        <circle
                            key={i}
                            cx={b.cx}
                            cy={b.cy}
                            r={b.r}
                            fill={leafMid}
                            opacity={b.opacity}
                        />
                    ))}
                    {bush.slice(0, 8).map((b, i) => (
                        <circle
                            key={`d-${i}`}
                            cx={b.cx - 10}
                            cy={b.cy + 10}
                            r={b.r * 0.7}
                            fill={leafDark}
                            opacity={0.5}
                        />
                    ))}
                </g>

                {/* rumput */}
                {grassBlades.map(
                    (g, i) =>
                        !g.hide && (
                            <path
                                key={i}
                                d={`M${g.x} 980 Q${g.x + g.lean * 0.6} ${980 - g.h * 0.6} ${g.x + g.lean} ${980 - g.h}`}
                                stroke={g.color}
                                strokeWidth={5}
                                strokeLinecap="round"
                                fill="none"
                                opacity={0.9}
                                style={{
                                    animation: `bg-grass-sway ${2.6 + seeded(i * 2.2) * 1.8}s ease-in-out ${
                                        seeded(i * 3.7 + 9) * 2
                                    }s infinite`,
                                    transformOrigin: `${g.x}px 980px`,
                                }}
                            />
                        ),
                )}

                {/* batang + daun + bunga */}
                {flowers.map((fl, i) => (
                    <g
                        key={i}
                        style={{
                            animation: `bg-plant-sway 6s ease-in-out ${fl.delay}s infinite`,
                            transformOrigin: `${fl.x}px ${fl.baseY}px`,
                        }}
                    >
                        <path
                            d={`M${fl.x} ${fl.baseY} Q${fl.x + fl.tilt * 3} ${(fl.baseY + fl.topY) / 2} ${
                                fl.x + fl.tilt * 6
                            } ${fl.topY + 26}`}
                            stroke="url(#stem-grad)"
                            strokeWidth={9}
                            strokeLinecap="round"
                            fill="none"
                        />
                        {/* daun sepanjang batang, selang-seling kiri kanan */}
                        {[0.3, 0.55, 0.78].map((t, li) => {
                            const py = fl.baseY - (fl.baseY - fl.topY) * t;
                            const px =
                                fl.x +
                                fl.tilt * (t * 6) +
                                (li % 2 === 0 ? -34 : 34);
                            const rot = li % 2 === 0 ? -35 : 35;
                            return (
                                <g
                                    key={li}
                                    transform={`rotate(${rot} ${px} ${py})`}
                                >
                                    <g
                                        style={{
                                            animation: `bg-leaf-flutter 3.4s ease-in-out ${li * 0.4}s infinite`,
                                            transformOrigin: `${px}px ${py}px`,
                                        }}
                                    >
                                        <ellipse
                                            cx={px}
                                            cy={py}
                                            rx={26}
                                            ry={13}
                                            fill={leafMid}
                                            opacity={0.9}
                                        />
                                    </g>
                                </g>
                            );
                        })}

                        {/* kepala bunga: 5 kelopak */}
                        <g
                            transform={`translate(${fl.x + fl.tilt * 6} ${fl.topY}) scale(${fl.scale})`}
                        >
                            <g
                                style={{
                                    animation: `bg-sway 5s ease-in-out ${fl.delay}s infinite`,
                                    transformBox: "fill-box",
                                    transformOrigin: "center bottom",
                                }}
                            >
                                {/* halo blur di belakang, terpisah dari kelopak tajam supaya bentuknya tetap jelas */}
                                <g filter="url(#soft-glow)" opacity="0.5">
                                    {[0, 1, 2, 3, 4].map((p) => (
                                        <ellipse
                                            key={p}
                                            cx="0"
                                            cy="-34"
                                            rx="22"
                                            ry="30"
                                            fill={petal}
                                            transform={`rotate(${p * 72})`}
                                        />
                                    ))}
                                </g>

                                {/* kelopak tajam */}
                                {[0, 1, 2, 3, 4].map((p) => (
                                    <ellipse
                                        key={p}
                                        cx="0"
                                        cy="-34"
                                        rx="22"
                                        ry="30"
                                        fill="url(#petal-grad)"
                                        stroke={petal}
                                        strokeWidth="0.5"
                                        transform={`rotate(${p * 72})`}
                                    />
                                ))}
                                <ellipse
                                    cx="0"
                                    cy="0"
                                    rx="20"
                                    ry="9"
                                    fill="#ffffff"
                                    opacity="0.95"
                                />
                                <ellipse
                                    cx="0"
                                    cy="0"
                                    rx="13"
                                    ry="5.5"
                                    fill="url(#core-grad)"
                                />
                            </g>
                        </g>
                    </g>
                ))}

                <style>{`
          @keyframes bg-twinkle {
            0%, 100% { opacity: 0.25; }
            50% { opacity: 1; }
          }
          @keyframes bg-float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-14px); }
          }
          @keyframes bg-sway {
            0%, 100% { transform: rotate(-2deg); }
            50% { transform: rotate(2deg); }
          }
          @keyframes bg-plant-sway {
            0%, 100% { transform: rotate(-1.4deg); }
            50% { transform: rotate(1.4deg); }
          }
          @keyframes bg-leaf-flutter {
            0%, 100% { transform: rotate(-6deg) scaleX(1); }
            50% { transform: rotate(6deg) scaleX(0.96); }
          }
          @keyframes bg-grass-sway {
            0%, 100% { transform: rotate(-3deg); }
            50% { transform: rotate(3deg); }
          }

          @media (prefers-reduced-motion: reduce) {
            circle, path, g, ellipse {
              animation: none !important;
            }
          }
        `}</style>
            </svg>
        </div>
    );
}
