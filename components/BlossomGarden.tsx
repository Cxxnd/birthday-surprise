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
 * digambar ulang dari nol pakai SVG.
 */
export default function BlossomGarden({
    className = "",
    theme = "teal",
}: Props) {
    const babyBlue = "#A7D8FF";
    const roseQuartz = "#F7CADB";
    const highlight = "#FFFFFF";
    const edgeBlue = "#6BB8F8";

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
                return { x, h, lean, color, hide: x > 160 && x < 950 };
            }),
        [grassColors],
    );

    const flowers = [
        { x: 330, topY: 410, baseY: 880, tilt: -6, scale: 1.15, delay: 0.3 },
        { x: 540, topY: 235, baseY: 840, tilt: 2, scale: 1.35, delay: 0 },
        { x: 750, topY: 370, baseY: 880, tilt: 7, scale: 1.2, delay: 0.55 },
    ];

    const mound = [
        { cx: 300, cy: 900, r: 130, tone: "dark" },
        { cx: 430, cy: 860, r: 150, tone: "mid" },
        { cx: 560, cy: 880, r: 160, tone: "dark" },
        { cx: 690, cy: 855, r: 150, tone: "mid" },
        { cx: 810, cy: 900, r: 130, tone: "dark" },
        { cx: 380, cy: 800, r: 110, tone: "mid" },
        { cx: 540, cy: 770, r: 120, tone: "mid" },
        { cx: 700, cy: 800, r: 110, tone: "mid" },
        { cx: 460, cy: 750, r: 90, tone: "light" },
        { cx: 620, cy: 745, r: 90, tone: "light" },
    ] as const;

    return (
        <div className={`relative w-full ${className}`}>
            <svg
                viewBox="0 0 1080 980"
                width="100%"
                height="100%"
                className="absolute inset-0"
                preserveAspectRatio="xMidYMid slice"
            >
                <defs>
                    <radialGradient id="bg-glow" cx="55%" cy="30%" r="70%">
                        <stop
                            offset="0%"
                            stopColor={theme === "teal" ? "#0a2b2b" : "#2a1030"}
                        />
                        <stop offset="100%" stopColor="#050308" />
                    </radialGradient>

                    <radialGradient id="petal-glow" cx="48%" cy="42%" r="80%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                        <stop
                            offset="30%"
                            stopColor="#FFD9EC"
                            stopOpacity="0.7"
                        />
                        <stop
                            offset="65%"
                            stopColor="#BFE8FF"
                            stopOpacity="0.45"
                        />
                        <stop
                            offset="100%"
                            stopColor="#8FD3FF"
                            stopOpacity="0"
                        />
                    </radialGradient>

                    <radialGradient id="petal-grad" cx="22%" cy="20%" r="95%">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="10%" stopColor="#FFFFFF" />
                        <stop offset="28%" stopColor="#FFE8F3" />
                        <stop offset="50%" stopColor="#F7CADB" />
                        <stop offset="68%" stopColor="#CFEAFF" />
                        <stop offset="88%" stopColor="#A7D8FF" />
                        <stop offset="100%" stopColor="#6BB8F8" />
                    </radialGradient>

                    <linearGradient id="stem-grad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor={leafDark} />
                        <stop offset="45%" stopColor={stemColor} />
                        <stop offset="60%" stopColor="#bdf3ec" />
                        <stop offset="100%" stopColor={leafDark} />
                    </linearGradient>

                    <linearGradient id="leaf-grad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#bdf3ec" />
                        <stop offset="45%" stopColor={leafMid} />
                        <stop offset="100%" stopColor={leafDark} />
                    </linearGradient>

                    <radialGradient id="mound-dark" cx="35%" cy="30%" r="75%">
                        <stop offset="0%" stopColor={leafMid} />
                        <stop offset="100%" stopColor={leafDark} />
                    </radialGradient>
                    <radialGradient id="mound-mid" cx="32%" cy="28%" r="75%">
                        <stop
                            offset="0%"
                            stopColor="#a8f3ea"
                            stopOpacity="0.9"
                        />
                        <stop offset="40%" stopColor={leafMid} />
                        <stop offset="100%" stopColor={leafDark} />
                    </radialGradient>
                    <radialGradient id="mound-light" cx="30%" cy="25%" r="75%">
                        <stop offset="0%" stopColor="#d9fbf5" />
                        <stop offset="100%" stopColor={leafMid} />
                    </radialGradient>

                    <radialGradient id="core-grad" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#FFFDF9" />
                        <stop offset="35%" stopColor="#FFF4C5" />
                        <stop offset="70%" stopColor="#FFE38E" />
                        <stop offset="100%" stopColor="#FFC857" />
                    </radialGradient>

                    <filter
                        id="soft-glow"
                        x="-80%"
                        y="-80%"
                        width="260%"
                        height="260%"
                    >
                        <feGaussianBlur stdDeviation="8" />
                    </filter>

                    <filter
                        id="drop-shadow"
                        x="-60%"
                        y="-60%"
                        width="220%"
                        height="220%"
                    >
                        <feDropShadow
                            dx="0"
                            dy="10"
                            stdDeviation="8"
                            floodColor="#000000"
                            floodOpacity="0.4"
                        />
                    </filter>

                    <filter
                        id="drop-shadow-soft"
                        x="-60%"
                        y="-60%"
                        width="220%"
                        height="220%"
                    >
                        <feDropShadow
                            dx="2"
                            dy="5"
                            stdDeviation="4"
                            floodColor="#000000"
                            floodOpacity="0.35"
                        />
                    </filter>
                </defs>

                <rect width="1080" height="980" fill="url(#bg-glow)" />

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

                {grassBlades.map(
                    (g, i) =>
                        !g.hide && (
                            <path
                                key={i}
                                d={`M${g.x} 980 Q${g.x + g.lean * 0.6} ${
                                    980 - g.h * 0.6
                                } ${g.x + g.lean} ${980 - g.h}`}
                                stroke={g.color}
                                strokeWidth={5}
                                strokeLinecap="round"
                                fill="none"
                                opacity={0.9}
                                style={{
                                    animation: `bg-grass-sway ${
                                        2.6 + seeded(i * 2.2) * 1.8
                                    }s ease-in-out ${
                                        seeded(i * 3.7 + 9) * 2
                                    }s infinite`,
                                    transformOrigin: `${g.x}px 980px`,
                                }}
                            />
                        ),
                )}

                <g filter="url(#drop-shadow)">
                    {mound
                        .filter((m) => m.tone === "dark")
                        .map((m, i) => (
                            <ellipse
                                key={`dark-${i}`}
                                cx={m.cx}
                                cy={m.cy}
                                rx={m.r * 1.16}
                                ry={m.r * 0.82}
                                fill="url(#mound-dark)"
                                opacity={0.95}
                            />
                        ))}
                    {mound
                        .filter((m) => m.tone === "mid")
                        .map((m, i) => (
                            <ellipse
                                key={`mid-${i}`}
                                cx={m.cx}
                                cy={m.cy}
                                rx={m.r * 1.18}
                                ry={m.r * 0.84}
                                fill="url(#mound-mid)"
                                opacity={0.95}
                            />
                        ))}
                </g>

                {flowers.map((fl, i) => (
                    <g
                        key={i}
                        style={{
                            animation: `bg-plant-sway 6s ease-in-out ${fl.delay}s infinite`,
                            transformOrigin: `${fl.x}px ${fl.baseY}px`,
                        }}
                    >
                        <path
                            d={`M${fl.x} ${fl.baseY} Q${fl.x + fl.tilt * 4.5} ${
                                (fl.baseY + fl.topY) / 2
                            } ${fl.x + fl.tilt * 8} ${fl.topY + 26}`}
                            stroke="url(#stem-grad)"
                            strokeWidth={10}
                            strokeLinecap="round"
                            fill="none"
                            filter="url(#drop-shadow-soft)"
                        />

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
                                    filter="url(#drop-shadow-soft)"
                                >
                                    <g
                                        style={{
                                            animation: `bg-leaf-flutter 3.4s ease-in-out ${
                                                li * 0.4
                                            }s infinite`,
                                            transformOrigin: `${px}px ${py}px`,
                                        }}
                                    >
                                        <ellipse
                                            cx={px}
                                            cy={py}
                                            rx={26}
                                            ry={13}
                                            fill="url(#leaf-grad)"
                                            opacity={0.95}
                                        />
                                        <path
                                            d={`M${px - 18} ${py} Q${px} ${
                                                py - 2
                                            } ${px + 18} ${py}`}
                                            stroke="#D9FFF7"
                                            strokeWidth={1}
                                            opacity={0.45}
                                            fill="none"
                                        />
                                    </g>
                                </g>
                            );
                        })}

                        <g
                            transform={`translate(${fl.x + fl.tilt * 8} ${fl.topY}) scale(${fl.scale})`}
                            filter="url(#drop-shadow)"
                        >
                            <g
                                style={{
                                    animation: `bg-sway 5s ease-in-out ${fl.delay}s infinite`,
                                    transformBox: "fill-box",
                                    transformOrigin: "center bottom",
                                }}
                            >
                                <g filter="url(#soft-glow)" opacity="0.65">
                                    {[0, 1, 2, 3, 4].map((p) => (
                                        <ellipse
                                            key={`glow-${p}`}
                                            cx="0"
                                            cy="-42"
                                            rx="42"
                                            ry="56"
                                            fill="url(#petal-glow)"
                                            transform={`rotate(${p * 72})`}
                                        />
                                    ))}
                                </g>

                                {[0, 1, 2, 3, 4].map((p) => (
                                    <g key={p} transform={`rotate(${p * 72})`}>
                                        <ellipse
                                            cx="0"
                                            cy="-42"
                                            rx="34"
                                            ry="48"
                                            fill="url(#petal-grad)"
                                            stroke="#9FD8FF"
                                            strokeWidth="0.7"
                                        />
                                        <ellipse
                                            cx="-10"
                                            cy="-58"
                                            rx="10"
                                            ry="16"
                                            fill="#FFFFFF"
                                            opacity="0.75"
                                        />
                                        <ellipse
                                            cx="8"
                                            cy="-26"
                                            rx="18"
                                            ry="28"
                                            fill="#DAB6E8"
                                            opacity="0.16"
                                        />
                                        <ellipse
                                            cx="-5"
                                            cy="-46"
                                            rx="18"
                                            ry="26"
                                            fill="#FFFFFF"
                                            opacity="0.18"
                                        />
                                    </g>
                                ))}

                                <ellipse
                                    cx="0"
                                    cy="0"
                                    rx="24"
                                    ry="11"
                                    fill="#FFFFFF"
                                    opacity="0.98"
                                />
                                <ellipse
                                    cx="0"
                                    cy="0"
                                    rx="16"
                                    ry="7"
                                    fill="url(#core-grad)"
                                />
                                <ellipse
                                    cx="-4"
                                    cy="-2"
                                    rx="6"
                                    ry="3"
                                    fill="#FFFDF5"
                                    opacity="0.95"
                                />
                            </g>
                        </g>
                    </g>
                ))}

                <g filter="url(#drop-shadow)">
                    {mound
                        .filter((m) => m.tone === "light")
                        .map((m, i) => (
                            <ellipse
                                key={`light-${i}`}
                                cx={m.cx}
                                cy={m.cy}
                                rx={m.r * 1.16}
                                ry={m.r * 0.82}
                                fill="url(#mound-light)"
                                opacity={0.6}
                            />
                        ))}
                </g>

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
