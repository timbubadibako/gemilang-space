"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  ReactNode,
} from "react";
import { DayTimeTheme, DAYTIME_THEMES, getThemeByHour } from "./daytime-theme";

interface DaytimeContextValue {
  currentTheme: DayTimeTheme;
  simulatedHour: number;
  setSimulatedHour: (hour: number) => void;
  isAutoTime: boolean;
  setIsAutoTime: (auto: boolean) => void;
  mounted: boolean;
}

const DaytimeThemeContext = createContext<DaytimeContextValue | null>(null);

const COSMIC_WAVE_FILTERS: Record<DayTimeTheme["id"], string> = {
  morning: "hue-rotate(-128deg) saturate(1.15) brightness(0.95)",
  noon: "saturate(0.12) brightness(1.05)",
  afternoon: "hue-rotate(-148deg) saturate(1.25) brightness(0.9)",
  night: "none",
};

function applyThemeCssVariables(theme: DayTimeTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.style.setProperty("--theme-accent", theme.accentColor);
  root.style.setProperty("--theme-accent-hover", theme.accentHover);
  root.style.setProperty("--theme-accent-text", theme.accentText);
  root.style.setProperty("--theme-accent-glow", theme.accentGlow);
  root.style.setProperty("--theme-accent-border", theme.accentBorder);
  root.style.setProperty("--theme-accent-bg", theme.accentBg);
  root.style.setProperty("--wave-filter", COSMIC_WAVE_FILTERS[theme.id] || "none");
}

// Consistent default hour matching Solar Dawn CSS fallback
const DEFAULT_HOUR = 8;

export function DaytimeThemeProvider({ children }: { children: ReactNode }) {
  const [simulatedHour, setSimulatedHour] = useState<number>(DEFAULT_HOUR);
  const [isAutoTime, setIsAutoTime] = useState(true);
  const [mounted, setMounted] = useState(false);

  // Sync with user's actual local clock only AFTER hydration completes
  useEffect(() => {
    setMounted(true);
    const initialHour = new Date().getHours();
    setSimulatedHour(initialHour);
  }, []);

  const currentTheme = useMemo(() => {
    return getThemeByHour(simulatedHour);
  }, [simulatedHour]);

  // Apply CSS custom properties only after mount (pre-paint inline script handles initial frame)
  useEffect(() => {
    if (!mounted) return;
    applyThemeCssVariables(currentTheme);
  }, [currentTheme, mounted]);

  return (
    <DaytimeThemeContext.Provider
      value={{
        currentTheme,
        simulatedHour,
        setSimulatedHour,
        isAutoTime,
        setIsAutoTime,
        mounted,
      }}
    >
      {children}
    </DaytimeThemeContext.Provider>
  );
}

export function useDaytimeTheme(): DaytimeContextValue {
  const ctx = useContext(DaytimeThemeContext);
  if (!ctx) {
    const defaultTheme = DAYTIME_THEMES.night;
    return {
      currentTheme: defaultTheme,
      simulatedHour: DEFAULT_HOUR,
      setSimulatedHour: () => {},
      isAutoTime: true,
      setIsAutoTime: () => {},
      mounted: false,
    };
  }
  return ctx;
}
