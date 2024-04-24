export { defaultTheme } from "./default";
export { neutralTheme } from "./neutral";
export type { Theme, ThemeColors } from "./types";

import { defaultTheme } from "./default";
import { neutralTheme } from "./neutral";
import type { Theme } from "./types";

export const themes: Record<string, Theme> = {
  default: defaultTheme,
  neutral: neutralTheme,
};

export const themeNames = Object.keys(themes);
