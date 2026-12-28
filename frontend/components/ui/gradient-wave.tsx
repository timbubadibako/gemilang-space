"use client";

import React, { useEffect, useRef, useState } from "react";
import { useDaytimeTheme } from "@/lib/daytime-context";

export interface GradientWaveProps {
  colors?: string[];
  isPlaying?: boolean;
  className?: string;
  shadowPower?: number;
  darkenTop?: boolean;
  noiseSpeed?: number;
  noiseFrequency?: [number, number];
  deform?: {
    incline?: number;
    offsetTop?: number;
    offsetBottom?: number;
    noiseFreq?: [number, number];
    noiseAmp?: number;
    noiseSpeed?: number;
    noiseFlow?: number;
    noiseSeed?: number;
  };
}

export function GradientWave({
  isPlaying = true,
  className = "",
}: GradientWaveProps) {
  const { currentTheme } = useDaytimeTheme();
  const themeId = currentTheme?.id || "morning";
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (isDesktop && videoRef.current && isPlaying) {
      videoRef.current.play().catch(() => {});
    }
  }, [themeId, isPlaying, isDesktop]);

  return (
    <div
      className={`absolute inset-0 z-0 w-full h-full overflow-hidden ${className}`}
      style={{
        background:
          "radial-gradient(120% 90% at 80% 15%, var(--theme-accent, #F59E0B) 0%, rgba(15, 23, 42, 0.92) 60%, #090C15 100%)",
      }}
    >
      {isDesktop && (
        <video
          ref={videoRef}
          src="/videos/wave-night.webm"
          autoPlay={isPlaying}
          loop
          muted
          playsInline
          preload="metadata"
          style={{ filter: "var(--wave-filter, hue-rotate(-128deg) saturate(1.15) brightness(0.95))" }}
          className="w-full h-full object-cover pointer-events-none"
        />
      )}
    </div>
  );
}

