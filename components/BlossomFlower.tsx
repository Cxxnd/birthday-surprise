"use client";

type Props = {
    /** ukuran total bunga dalam px */
    size?: number;
    /** delay sebelum animasi mulai, dalam detik */
    delay?: number;
    className?: string;
};

/**
 * Bunga yang "mekar" pakai CSS murni: batang tumbuh, daun muncul,
 * lalu kelopak mekar satu-satu. Dibuat sedikit miring natural,
 * tapi kepala bunga tetap tegak.
 */
export default function BlossomFlower({
    size = 90,
    delay = 0,
    className = "",
}: Props) {
    const petals = [0, 1, 2, 3, 4];
    const tiltSeed = Math.sin(size * 0.031 + delay * 11.7) * 10000;
    const tilt = ((tiltSeed - Math.floor(tiltSeed)) * 16 - 8).toFixed(2);

    return (
        <div
            className={`blossom relative ${className}`}
            style={
                {
                    width: size,
                    height: size * 1.6,
                    ["--bf-delay" as any]: `${delay}s`,
                    ["--bf-tilt" as any]: `${tilt}deg`,
                } as React.CSSProperties
            }
        >
            <div className="blossom__plant absolute inset-0">
                {/* batang */}
                <div className="blossom__stem-wrap absolute bottom-0 left-1/2 h-[55%] w-[3px] -translate-x-1/2">
                    <div className="blossom__stem-line absolute inset-0 rounded-full bg-gradient-to-t from-emerald-700 to-emerald-500" />
                </div>

                {/* daun */}
                <span className="blossom__leaf blossom__leaf--l absolute bottom-[28%] left-1/2 -translate-x-[95%] rounded-tl-full rounded-br-full bg-emerald-500" />
                <span className="blossom__leaf blossom__leaf--r absolute bottom-[40%] left-1/2 translate-x-[5%] rounded-tr-full rounded-bl-full bg-emerald-500" />

                {/* kepala bunga */}
                <div className="blossom__head absolute left-1/2 top-0 -translate-x-1/2">
                    {petals.map((i) => (
                        <span
                            key={i}
                            className="blossom__petal absolute rounded-[50%_50%_50%_0] bg-gradient-to-br from-blush-200 to-blush-500"
                            style={
                                {
                                    width: size * 0.42,
                                    height: size * 0.42,
                                    transform: `rotate(${i * 72}deg)`,
                                    ["--bf-i" as any]: i,
                                } as React.CSSProperties
                            }
                        />
                    ))}

                    <span
                        className="blossom__center absolute rounded-full bg-yellow-300 shadow-[0_0_10px_rgba(253,224,71,0.7)]"
                        style={{ width: size * 0.22, height: size * 0.22 }}
                    />
                </div>
            </div>

            <style jsx>{`
                .blossom {
                    transform-origin: bottom center;
                }

                .blossom__plant {
                    transform-origin: bottom center;
                    transform: rotate(var(--bf-tilt));
                    animation: bf-sway 4.5s ease-in-out infinite;
                    animation-delay: var(--bf-delay);
                    will-change: transform;
                }

                .blossom__stem-wrap {
                    transform-origin: bottom center;
                }

                .blossom__stem-line {
                    transform-origin: bottom center;
                    transform: scaleY(0);
                    animation: bf-grow 0.8s ease-out forwards;
                    animation-delay: var(--bf-delay);
                    will-change: transform;
                }

                .blossom__leaf {
                    width: ${size * 0.4}px;
                    height: ${size * 0.22}px;
                    opacity: 0;
                    transform: scale(0.3);
                    animation: bf-leaf 0.6s ease-out forwards;
                    will-change: transform, opacity;
                }

                .blossom__leaf--l {
                    animation-delay: calc(var(--bf-delay) + 0.5s);
                }

                .blossom__leaf--r {
                    animation-delay: calc(var(--bf-delay) + 0.65s);
                }

                .blossom__head {
                    width: ${size * 0.42}px;
                    height: ${size * 0.42}px;
                    opacity: 0;
                    transform-origin: center bottom;
                    transform: translateX(-50%)
                        rotate(calc(var(--bf-tilt) * -1)) scale(0.2);
                    animation: bf-head-in 0.5s ease-out forwards;
                    animation-delay: calc(var(--bf-delay) + 0.9s);
                    will-change: transform, opacity;
                }

                .blossom__petal {
                    top: 50%;
                    left: 50%;
                    margin-top: -${size * 0.21}px;
                    margin-left: -${size * 0.21}px;
                    transform-origin: 100% 100%;
                    opacity: 0;
                    animation: bf-petal 0.55s ease-out forwards;
                    animation-delay: calc(
                        var(--bf-delay) + 1.05s + var(--bf-i) * 0.08s
                    );
                    will-change: transform, opacity;
                }

                .blossom__center {
                    top: 100%;
                    left: 100%;
                    transform: translate(-50%, -50%) scale(0);
                    opacity: 0;
                    animation: bf-center 0.4s ease-out forwards;
                    animation-delay: calc(var(--bf-delay) + 1.5s);
                    will-change: transform, opacity;
                }

                @keyframes bf-grow {
                    to {
                        transform: scaleY(1);
                    }
                }

                @keyframes bf-leaf {
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }

                @keyframes bf-head-in {
                    to {
                        opacity: 1;
                        transform: translateX(-50%)
                            rotate(calc(var(--bf-tilt) * -1)) scale(1);
                    }
                }

                @keyframes bf-petal {
                    from {
                        opacity: 0;
                        transform: rotate(calc(var(--bf-i) * 72deg)) scale(0.2);
                    }
                    to {
                        opacity: 1;
                        transform: rotate(calc(var(--bf-i) * 72deg)) scale(1);
                    }
                }

                @keyframes bf-center {
                    to {
                        opacity: 1;
                        transform: translate(-50%, -50%) scale(1);
                    }
                }

                @keyframes bf-sway {
                    0% {
                        transform: rotate(calc(var(--bf-tilt) - 1.8deg));
                    }
                    50% {
                        transform: rotate(calc(var(--bf-tilt) + 1.8deg));
                    }
                    100% {
                        transform: rotate(calc(var(--bf-tilt) - 1.8deg));
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .blossom__plant,
                    .blossom__stem-line,
                    .blossom__leaf,
                    .blossom__head,
                    .blossom__petal,
                    .blossom__center {
                        animation: none !important;
                        opacity: 1 !important;
                        transform: none !important;
                    }
                }
            `}</style>
        </div>
    );
}
