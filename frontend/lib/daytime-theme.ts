export interface DayTimeTheme {
  id: "morning" | "noon" | "afternoon" | "night";
  name: string;
  nameId: string;
  hourRange: string;
  // Primary neon accent for logo, buttons, badges, glows
  accentColor: string;
  accentHover: string;
  accentText: string;
  accentGlow: string;
  accentBorder: string;
  accentBg: string;
  // Theme-adaptive GradientWave colors (6 stops for dynamic WebGL waves)
  waveColors: string[];
  // Original exact cloudscape settings (Hero Left Card)
  colorBottom: string;
  colorMid: string;
  colorTop: string;
  speed: number;
  isNight?: boolean;
}

export const DAYTIME_THEMES: Record<string, DayTimeTheme> = {
  morning: {
    id: "morning",
    name: "Solar Dawn (Fajar Surya)",
    nameId: "Fajar Surya",
    hourRange: "05:00 - 10:59",
    // Emas Surya Hangat (Solar Gold)
    accentColor: "#F59E0B",
    accentHover: "#FBBF24",
    accentText: "#04060A",
    accentGlow: "rgba(245, 158, 11, 0.32)",
    accentBorder: "rgba(245, 158, 11, 0.4)",
    accentBg: "rgba(245, 158, 11, 0.12)",
    // Deep Space + Solar Gold Corona Wave
    waveColors: ["#05070C", "#16120B", "#52370A", "#B45309", "#F59E0B", "#FDE68A"],
    colorBottom: "#080B14",
    colorMid: "#78350F",
    colorTop: "#FDE68A",
    speed: 0.55,
    isNight: true,
  },
  noon: {
    id: "noon",
    name: "Starlight (Cahaya Bintang)",
    nameId: "Cahaya Bintang",
    hourRange: "11:00 - 15:59",
    // Perak Bintang (Lunar Silver / Starlight)
    accentColor: "#E2E8F0",
    accentHover: "#FFFFFF",
    accentText: "#04060A",
    accentGlow: "rgba(226, 232, 240, 0.28)",
    accentBorder: "rgba(226, 232, 240, 0.38)",
    accentBg: "rgba(226, 232, 240, 0.12)",
    // Interstellar Slate + Starlight Wave
    waveColors: ["#04060A", "#0F172A", "#1E293B", "#475569", "#94A3B8", "#E2E8F0"],
    colorBottom: "#04060A",
    colorMid: "#1E293B",
    colorTop: "#E2E8F0",
    speed: 0.5,
    isNight: true,
  },
  afternoon: {
    id: "afternoon",
    name: "Eclipse Corona (Korona Gerhana)",
    nameId: "Korona Gerhana",
    hourRange: "16:00 - 18:59",
    // Jingga Korona Gerhana (Eclipse Copper)
    accentColor: "#FB923C",
    accentHover: "#FDBA74",
    accentText: "#04060A",
    accentGlow: "rgba(251, 146, 60, 0.34)",
    accentBorder: "rgba(251, 146, 60, 0.42)",
    accentBg: "rgba(251, 146, 60, 0.13)",
    // Obsidian Void + Solar Eclipse Corona Wave
    waveColors: ["#05060A", "#1C0D07", "#6B240C", "#C2410C", "#FB923C", "#FED7AA"],
    colorBottom: "#05070E",
    colorMid: "#9A3412",
    colorTop: "#FDBA74",
    speed: 0.5,
    isNight: true,
  },
  night: {
    id: "night",
    name: "Deep Aurora (Aurora Semesta)",
    nameId: "Aurora Semesta",
    hourRange: "19:00 - 04:59",
    // Signature Aurora Emerald Gemilang
    accentColor: "#00E1BA",
    accentHover: "#2DD4BF",
    accentText: "#04060A",
    accentGlow: "rgba(0, 225, 186, 0.3)",
    accentBorder: "rgba(0, 225, 186, 0.38)",
    accentBg: "rgba(0, 225, 186, 0.12)",
    // Interstellar Void + Aurora Teal Wave
    waveColors: ["#03070B", "#062022", "#0B4F4A", "#008B7A", "#00E1BA", "#99F6E4"],
    colorBottom: "#03060A",
    colorMid: "#0B3B3A",
    colorTop: "#5EEAD4",
    speed: 0.42,
    isNight: true,
  },
};

/**
 * Return theme based on hour of day (0 - 23.99)
 */
export function getThemeByHour(hour: number): DayTimeTheme {
  const h = (hour + 24) % 24;
  if (h >= 5 && h < 11) {
    return DAYTIME_THEMES.morning;
  }
  if (h >= 11 && h < 16) {
    return DAYTIME_THEMES.noon;
  }
  if (h >= 16 && h < 19) {
    return DAYTIME_THEMES.afternoon;
  }
  return DAYTIME_THEMES.night;
}
