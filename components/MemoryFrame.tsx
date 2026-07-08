"use client";

import Image from "next/image";
import { Camera, Heart } from "lucide-react";

type Props = {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  /** aspect ratio tailwind class, e.g. "aspect-[4/3]" or "aspect-square" */
  aspect?: string;
};

export default function MemoryFrame({
  src,
  alt,
  caption,
  className = "",
  aspect = "aspect-[4/3]",
}: Props) {
  if (!src) {
    return (
      <div className={`memory-frame ${aspect} ${className}`}>
        <div className="flex flex-col items-center gap-2 text-white/35">
          <Camera className="h-7 w-7" strokeWidth={1.4} />
          <span className="text-[11px] tracking-wide">Foto kenangan di sini</span>
        </div>
        {caption && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-6">
            <p className="text-xs text-white/70">{caption}</p>
          </div>
        )}
        <Heart
          className="absolute right-3 top-3 h-3.5 w-3.5 text-blush-400/40"
          fill="currentColor"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-2xl ${aspect} ${className}`}>
      <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
      {caption && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-6">
          <p className="text-xs text-white/85">{caption}</p>
        </div>
      )}
    </div>
  );
}
