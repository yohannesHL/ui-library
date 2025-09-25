/**
 * A density changes the shared spacing scale used by component recipes.
 * Typography sizes stay fixed so density changes affect layout rather than
 * making text harder to read.
 */
export interface UIDensity {
  displayName: string;
  /** Base spacing value used by Tailwind spacing utilities and library CSS. */
  spacing: string;
}

export const uiDensities: Record<string, UIDensity> = {
  minimal: {
    displayName: "Minimal",
    spacing: "0.1875rem",
  },
  compact: {
    displayName: "Compact",
    spacing: "0.21875rem",
  },
  regular: {
    displayName: "Regular",
    spacing: "0.25rem",
  },
  comfortable: {
    displayName: "Comfortable",
    spacing: "0.28125rem",
  },
};

export const densityNames = Object.keys(uiDensities);
