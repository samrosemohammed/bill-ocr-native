import { DarkTheme, DefaultTheme, type Theme } from "@react-navigation/native";
import { useColorScheme } from "react-native";

// Keep these values in sync with the CSS variables in global.css
export const PALETTE = {
  light: {
    background: "#FFFFFF",
    card: "#FFFFFF",
    border: "#E5E7EB",
    text: "#0F172A",
    primary: "rgb(20, 71, 230)",
    muted: "#9CA3AF",
  },
  dark: {
    background: "#0B0F19",
    card: "#111827",
    border: "#1F2937",
    text: "#F9FAFB",
    primary: "rgb(96, 132, 255)",
    muted: "#6B7280",
  },
} as const;

export function useThemeColors() {
  return PALETTE[useColorScheme() === "dark" ? "dark" : "light"];
}

export function useNavigationTheme(): Theme {
  const dark = useColorScheme() === "dark";
  const c = PALETTE[dark ? "dark" : "light"];
  const base = dark ? DarkTheme : DefaultTheme;

  return {
    ...base,
    colors: {
      ...base.colors,
      background: c.background,
      card: c.card,
      border: c.border,
      text: c.text,
      primary: c.primary,
    },
  };
}
