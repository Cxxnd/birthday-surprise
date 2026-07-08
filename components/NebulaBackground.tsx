"use client";

import { useMemo } from "react";

/** Simple seeded pseudo-random generator so server & client render identical output */
function seeded(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

type Props = {
  /** density of stars, tune per-scene if desired */
  starCount?: number;
  className?: string;
};

export default function NebulaBackground({ starCount = 60, className = "" }: Props) {
  const stars = useMemo(
    () =>
      Array.from({ length: starCount }, (_, i) => ({
        left: seeded(i * 12.9898) * 100,
        top: seeded(i * 78.233 + 1) * 100,
        size: 1 + seeded(i * 37.719 + 2) * 2,
        delay: seeded(i * 4.1 + 3) * 4,
        duration: 2.4 + seeded(i * 9.3 + 4) * 2.4,
      })),
    [starCount]
  );

  return (
    <div className={`pointer-events-none absolute inset-0 -z-10 bg-void ${className}`}>
      <div className="absolute inset-0 bg-nebula-radial" />
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
