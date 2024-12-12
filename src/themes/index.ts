export { agencyOsTheme } from "./agency-os";
export { defaultTheme } from "./default";
export { neutralTheme } from "./neutral";
export type { Theme, ThemeColors } from "./types";

import { agencyOsTheme } from "./agency-os";
import { defaultTheme } from "./default";
import { neutralTheme } from "./neutral";
import type { Theme } from "./types";

export const themes: Record<string, Theme> = {
  "agency-os": agencyOsTheme,
  default: defaultTheme,
  neutral: neutralTheme,
};

export const themeNames = Object.keys(themes);
