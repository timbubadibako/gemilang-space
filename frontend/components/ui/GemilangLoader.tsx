"use client";

import React, { useEffect, useId, useRef } from "react";
import gsap from "gsap";

export interface GemilangLoaderProps {
  /** Diameter of the loader mark in pixels (default: 48) */
  size?: number;
  /** Fill color of the G mark (default: var(--theme-accent)) */
  color?: string;
  /** Optional loading label displayed below the mark */
  label?: string;
  /** Render centered inside a full-screen dark backdrop */
  fullScreen?: boolean;
  className?: string;
}

export function GemilangLoader({
  size = 48,
  color = "var(--theme-accent)",
  label,
  fullScreen = false,
  className = "",
}: GemilangLoaderProps) {
  const maskId = useId();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const moonRef = useRef<SVGCircleElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const moon = moonRef.current;
    if (!svg || !moon) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.35 });
      tl.to(svg, {
        rotate: 360,
        duration: 1.5,
        ease: "power2.inOut",
        transformOrigin: "50% 50%",
      }).to(
        moon,
        {
          attr: { cx: 256, r: 72 },
          duration: 0.48,
          ease: "power2.inOut",
          yoyo: true,
          repeat: 1,
        },
        0.25
      );
    });

    return () => ctx.revert();
  }, []);

  const content = (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex flex-col items-center justify-center gap-3 ${className}`}
    >
      <svg
        ref={svgRef}
        width={size}
        height={size}
        viewBox="0 0 512 512"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <mask id={maskId}>
            <rect width="512" height="512" fill="#000000" />
            <circle cx="256" cy="256" r="230" fill="#FFFFFF" />
            <circle ref={moonRef} cx="152" cy="256" r="104" fill="#000000" />
            <rect x="26" y="232" width="460" height="24" fill="#FFFFFF" />
            <rect x="0" y="256" width="199" height="24" fill="#000000" />
          </mask>
        </defs>
        <circle cx="256" cy="256" r="230" fill={color} mask={`url(#${maskId})`} />
      </svg>
      {label ? (
        <span className="text-xs font-mono tracking-widest uppercase text-zinc-400">
          {label}
        </span>
      ) : (
        <span className="sr-only">Loading...</span>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060A]/90 backdrop-blur-sm">
        {content}
      </div>
    );
  }

  return content;
}
