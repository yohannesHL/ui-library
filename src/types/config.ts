export type ColorMode = "light" | "dark" | "system";

export interface UILibraryConfig {
  theme: string;
  colorMode?: ColorMode;
  density?: string;
}
