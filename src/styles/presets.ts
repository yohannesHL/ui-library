/**
 * A visual style changes how components use design tokens. Themes remain
 * responsible for the color palette and color mode.
 */
export interface UIStyle {
  displayName: string;
  /** CSS custom properties applied to the document root while this style is active. */
  cssVars: Record<string, string>;
}

export const uiStyles: Record<string, UIStyle> = {
  default: {
    displayName: "Default",
    cssVars: {},
  },
  flat: {
    displayName: "Flat",
    cssVars: {
      "--radius": "0px",
      "--radius-xs": "0px",
      "--radius-sm": "0px",
      "--radius-DEFAULT": "0px",
      "--radius-md": "0px",
      "--radius-lg": "0px",
      "--radius-xl": "0px",
      "--radius-2xl": "0px",
      "--radius-3xl": "0px",
      "--radius-control-inner": "0px",
      "--radius-group": "0px",
      "--shadow-xs": "none",
      "--shadow-sm": "none",
      "--shadow-md": "none",
      "--shadow-lg": "none",
      "--shadow-xl": "none",
      "--shadow-2xl": "none",
    },
  },
};

export const styleNames = Object.keys(uiStyles);
