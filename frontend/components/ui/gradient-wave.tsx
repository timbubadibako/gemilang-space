"use client";

import React, { useEffect, useRef } from "react";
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

const COSMIC_VIDEO_FILTERS: Record<string, string> = {
  morning: "hue-rotate(-128deg) saturate(1.15) brightness(0.95)", // Solar Gold
  noon: "saturate(0.12) brightness(1.05)",                        // Starlight Silver
  afternoon: "hue-rotate(-148deg) saturate(1.25) brightness(0.9)", // Eclipse Copper
  night: "none",                                                  // Aurora Emerald
};

export function GradientWave({
  isPlaying = true,
  className = "",
}: GradientWaveProps) {
  const { currentTheme } = useDaytimeTheme();
  const themeId = currentTheme?.id || "night";
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && isPlaying) {
      videoRef.current.play().catch(() => {});
    }
  }, [themeId, isPlaying]);

  return (
    <div className={`absolute inset-0 z-0 w-full h-full overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        src="/videos/wave-night.webm"
        autoPlay={isPlaying}
        loop
        muted
        playsInline
        preload="auto"
        style={{ filter: COSMIC_VIDEO_FILTERS[themeId] || "none" }}
        className="w-full h-full object-cover pointer-events-none transition-[filter] duration-700"
      />
    </div>
  );
}

