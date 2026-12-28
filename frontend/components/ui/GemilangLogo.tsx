"use client";

import React, { useId } from "react";
import { cn } from "@/lib/utils";
import { useDaytimeTheme } from "@/lib/daytime-context";

export interface GemilangLogoProps {
  /**
   * "full": Eclipse G Mark + gemilang.space wordmark
   * "mark": Only Eclipse G Mark
   * "type": Only gemilang.space wordmark
   */
  variant?: "full" | "mark" | "type";
  iconColor?: string;
  textColor?: string;
  className?: string;
  markClassName?: string;
  textClassName?: string;
  alt?: string;
}

export function GemilangMark({
  color,
  className,
}: {
  color?: string;
  className?: string;
}) {
  const { currentTheme } = useDaytimeTheme();
  const fill = color || currentTheme.accentColor;
  const maskId = useId();

  return (
    <svg
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-full w-auto aspect-square shrink-0 select-none", className)}
      aria-hidden="true"
    >
      <defs>
        <mask id={maskId}>
          <rect width="512" height="512" fill="#000000" />
          <circle cx="256" cy="256" r="230" fill="#FFFFFF" />
          <circle cx="152" cy="256" r="104" fill="#000000" />
          <rect x="26" y="232" width="460" height="24" fill="#FFFFFF" />
          <rect x="0" y="256" width="199" height="24" fill="#000000" />
        </mask>
      </defs>
      <circle
        cx="256"
        cy="256"
        r="230"
        fill={fill}
        mask={`url(#${maskId})`}
        className="transition-colors duration-500"
      />
    </svg>
  );
}

export function GemilangType({
  color = "#FFFFFF",
  className,
}: {
  color?: string;
  className?: string;
}) {
  return (
    <span
      style={{
        color,
        fontFamily: "var(--font-syne), 'Syne', sans-serif",
        letterSpacing: "0.01em",
      }}
      className={cn(
        "inline-flex items-baseline leading-none select-none lowercase text-[1.15em]",
        className
      )}
    >
      <span className="font-semibold">gemilang</span>
    </span>
  );
}

export function GemilangLogo({
  variant = "full",
  iconColor,
  textColor = "#FFFFFF",
  className,
  markClassName,
  textClassName,
  alt = "gemilang.space",
}: GemilangLogoProps) {
  if (variant === "mark") {
    return (
      <span className={cn("inline-flex items-center h-8", className)} aria-label={alt}>
        <GemilangMark color={iconColor} className={markClassName} />
      </span>
    );
  }

  if (variant === "type") {
    return (
      <span className={cn("inline-flex items-center h-8", className)} aria-label={alt}>
        <GemilangType color={textColor} className={textClassName} />
      </span>
    );
  }

  return (
    <span
      className={cn("inline-flex items-center gap-2.5 h-8", className)}
      aria-label={alt}
    >
      <GemilangMark color={iconColor} className={markClassName} />
      <GemilangType color={textColor} className={textClassName} />
    </span>
  );
}

export default GemilangLogo;
