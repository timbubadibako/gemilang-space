"use client";

import React, { useEffect, useId, useRef } from "react";
import gsap from "gsap";

export interface EclipseLogoAnimProps {
  color?: string;
  className?: string;
}

export function EclipseLogoAnim({
  color = "var(--theme-accent)",
  className = "",
}: EclipseLogoAnimProps) {
  const maskId = useId();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const moonRef = useRef<SVGCircleElement | null>(null);
  const whiteBarRef = useRef<SVGRectElement | null>(null);
  const blackBarRef = useRef<SVGRectElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const moon = moonRef.current;
    const whiteBar = whiteBarRef.current;
    const blackBar = blackBarRef.current;
    if (!svg || !moon || !whiteBar || !blackBar) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.6 });

      tl.set(svg, { scale: 0.9, opacity: 0.7 })
        .set(moon, { attr: { cx: 610, cy: 256, r: 104 } })
        .set(whiteBar, { attr: { x: 26, width: 0 } })
        .set(blackBar, { attr: { x: 0, width: 0 } })
        // 1. Pure full round Sun emerges
        .to(svg, { scale: 1, opacity: 1, duration: 0.9, ease: "expo.out" })
        // 2. Moon glides across into eclipse (power4.inOut)
        .to(moon, { attr: { cx: 152, cy: 256 }, duration: 1.55, ease: "power4.inOut" }, "+=0.35")
        // 3. Light beam slices cleanly through the moon
        .to(whiteBar, { attr: { width: 460 }, duration: 0.62, ease: "expo.out" }, "-=0.2")
        .to(blackBar, { attr: { width: 199 }, duration: 0.5, ease: "power3.out" }, "-=0.42");
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      className={`flex items-center justify-center rounded-3xl bg-[#070A10] border border-white/10 p-10 ${className}`}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 512 512"
        className="w-56 h-56 sm:w-64 sm:h-64 block"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Gemilang Eclipse Logo Animation"
      >
        <defs>
          <mask id={maskId}>
            <rect width="512" height="512" fill="#000000" />
            <circle cx="256" cy="256" r="230" fill="#FFFFFF" />
            <circle ref={moonRef} cx="152" cy="256" r="104" fill="#000000" />
            <rect ref={whiteBarRef} x="26" y="232" width="460" height="24" fill="#FFFFFF" />
            <rect ref={blackBarRef} x="0" y="256" width="199" height="24" fill="#000000" />
          </mask>
        </defs>
        <circle cx="256" cy="256" r="230" fill={color} mask={`url(#${maskId})`} />
      </svg>
    </div>
  );
}
