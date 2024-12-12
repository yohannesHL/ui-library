import type { Theme } from "./types";

/**
 * Agency OS Theme
 * A professional, modern theme for agency and contractor applications.
 * Uses a refined teal/emerald primary color palette that conveys trust,
 * expertise, and professionalism while remaining contemporary.
 */
export const agencyOsTheme: Theme = {
  name: "agency-os",
  displayName: "Agency OS",
  colors: {
    light: {
      // Teal primary - professional yet distinctive
      primary: "hsl(168 76% 36%)",
      primaryForeground: "hsl(0 0% 100%)",
      // Warm gray secondary for balance
      secondary: "hsl(220 14% 96%)",
      secondaryForeground: "hsl(220 20% 18%)",
      // Clean white background with subtle warm undertone
      background: "hsl(0 0% 100%)",
      foreground: "hsl(220 20% 12%)",
      // Muted grays with slight warmth
      muted: "hsl(220 14% 96%)",
      mutedForeground: "hsl(220 10% 46%)",
      // Accent matches primary but lighter
      accent: "hsl(168 50% 94%)",
      accentForeground: "hsl(168 76% 28%)",
      // Warm destructive red
      destructive: "hsl(0 72% 51%)",
      destructiveForeground: "hsl(0 0% 100%)",
      // Subtle borders
      border: "hsl(220 13% 90%)",
      input: "hsl(220 13% 90%)",
      ring: "hsl(168 76% 36%)",
      radius: "0.625rem",
    },
    dark: {
      // Brighter teal for dark mode visibility
      primary: "hsl(168 70% 45%)",
      primaryForeground: "hsl(220 20% 6%)",
      // Muted dark secondary
      secondary: "hsl(220 18% 18%)",
      secondaryForeground: "hsl(220 14% 96%)",
      // Rich dark background
      background: "hsl(220 20% 6%)",
      foreground: "hsl(220 14% 96%)",
      // Dark muted colors
      muted: "hsl(220 18% 14%)",
      mutedForeground: "hsl(220 10% 56%)",
      // Subtle accent in dark mode
      accent: "hsl(168 30% 14%)",
      accentForeground: "hsl(168 70% 55%)",
      // Softer destructive for dark mode
      destructive: "hsl(0 62% 45%)",
      destructiveForeground: "hsl(0 0% 100%)",
      // Subtle dark borders
      border: "hsl(220 18% 18%)",
      input: "hsl(220 18% 18%)",
      ring: "hsl(168 70% 45%)",
      radius: "0.625rem",
    },
  },
  cssVars: {
    light: {
      "--background": "0 0% 100%",
      "--foreground": "220 20% 12%",
      "--primary": "168 76% 36%",
      "--primary-foreground": "0 0% 100%",
      "--secondary": "220 14% 96%",
      "--secondary-foreground": "220 20% 18%",
      "--muted": "220 14% 96%",
      "--muted-foreground": "220 10% 46%",
      "--accent": "168 50% 94%",
      "--accent-foreground": "168 76% 28%",
      "--destructive": "0 72% 51%",
      "--destructive-foreground": "0 0% 100%",
      "--border": "220 13% 90%",
      "--input": "220 13% 90%",
      "--ring": "168 76% 36%",
      "--radius": "0.625rem",
      // Additional semantic colors for proposals
      "--success": "152 76% 36%",
      "--success-foreground": "0 0% 100%",
      "--warning": "38 92% 50%",
      "--warning-foreground": "38 92% 15%",
      "--info": "200 98% 39%",
      "--info-foreground": "0 0% 100%",
    },
    dark: {
      "--background": "220 20% 6%",
      "--foreground": "220 14% 96%",
      "--primary": "168 70% 45%",
      "--primary-foreground": "220 20% 6%",
      "--secondary": "220 18% 18%",
      "--secondary-foreground": "220 14% 96%",
      "--muted": "220 18% 14%",
      "--muted-foreground": "220 10% 56%",
      "--accent": "168 30% 14%",
      "--accent-foreground": "168 70% 55%",
      "--destructive": "0 62% 45%",
      "--destructive-foreground": "0 0% 100%",
      "--border": "220 18% 18%",
      "--input": "220 18% 18%",
      "--ring": "168 70% 45%",
      "--radius": "0.625rem",
      // Additional semantic colors for proposals
      "--success": "152 60% 40%",
      "--success-foreground": "0 0% 100%",
      "--warning": "38 80% 50%",
      "--warning-foreground": "38 80% 10%",
      "--info": "200 80% 50%",
      "--info-foreground": "0 0% 100%",
    },
  },
};
