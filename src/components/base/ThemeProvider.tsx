import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { themeNames, themes } from "../../themes";
import type { Theme } from "../../themes/types";

export type ColorMode = "dark" | "light" | "system";

export type ThemeProviderProps = {
  children: React.ReactNode;
  /** Theme identifier - must match a key in themes registry (e.g., 'default', 'neutral') */
  name?: string;
  /** Color mode: 'light', 'dark', or 'system' */
  defaultColorMode?: ColorMode;
  /** Storage key for persisting color mode preference */
  storageKey?: string;
};

export type ThemeProviderState = {
  /** Current theme configuration */
  theme: Theme;
  /** Current theme id */
  themeId: string;
  /** Set theme by id */
  setTheme: (themeId: string) => void;
  /** Current color mode setting */
  colorMode: ColorMode;
  /** Resolved color mode (never 'system', always 'light' or 'dark') */
  resolvedColorMode: "light" | "dark";
  /** Set color mode */
  setColorMode: (mode: ColorMode) => void;
  /** Available theme names */
  availableThemes: string[];
};

const initialState: ThemeProviderState = {
  theme: themes.default,
  themeId: "default",
  setTheme: () => null,
  colorMode: "system",
  resolvedColorMode: "light",
  setColorMode: () => null,
  availableThemes: themeNames,
};

const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

function getSystemColorMode(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyThemeToDOM(theme: Theme, resolvedMode: "light" | "dark") {
  const root = window.document.documentElement;
  const cssVars = theme.cssVars[resolvedMode];

  // Apply CSS variables
  Object.entries(cssVars).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });

  // Apply color mode classes
  root.classList.remove("light", "dark-mode", "dark");
  if (resolvedMode === "dark") {
    root.classList.add("dark-mode", "dark");
  } else {
    root.classList.add("light");
  }

  // Set data attribute for theme
  root.dataset.theme = theme.name;
}

export function ThemeProvider({
  children,
  name = "default",
  defaultColorMode = "system",
  storageKey = "ui-color-mode",
}: ThemeProviderProps) {
  const [themeId, setThemeId] = useState<string>(name);
  const [colorMode, setColorModeState] = useState<ColorMode>(() => {
    if (typeof window === "undefined") return defaultColorMode;
    return (localStorage.getItem(storageKey) as ColorMode) || defaultColorMode;
  });
  const [systemMode, setSystemMode] = useState<"light" | "dark">(
    getSystemColorMode,
  );

  // Get the theme object
  const theme = useMemo(() => themes[themeId] ?? themes.default, [themeId]);

  // Resolve the actual color mode
  const resolvedColorMode = useMemo(
    () => (colorMode === "system" ? systemMode : colorMode),
    [colorMode, systemMode],
  );

  // Listen for system color scheme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      setSystemMode(e.matches ? "dark" : "light");
    };
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // Apply theme to DOM when theme or color mode changes
  useEffect(() => {
    applyThemeToDOM(theme, resolvedColorMode);
  }, [theme, resolvedColorMode]);

  // Update theme when id prop changes
  useEffect(() => {
    if (name !== themeId) {
      setThemeId(name);
    }
  }, [name]);

  const setTheme = useCallback((newThemeId: string) => {
    if (themes[newThemeId]) {
      setThemeId(newThemeId);
    } else {
      console.warn(
        `Theme "${newThemeId}" not found. Available themes: ${themeNames.join(", ")}`,
      );
    }
  }, []);

  const setColorMode = useCallback(
    (mode: ColorMode) => {
      localStorage.setItem(storageKey, mode);
      setColorModeState(mode);
    },
    [storageKey],
  );

  const value = useMemo<ThemeProviderState>(
    () => ({
      theme,
      themeId,
      setTheme,
      colorMode,
      resolvedColorMode,
      setColorMode,
      availableThemes: themeNames,
    }),
    [theme, themeId, setTheme, colorMode, resolvedColorMode, setColorMode],
  );

  return (
    <ThemeProviderContext.Provider value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeProviderContext);

  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
}
