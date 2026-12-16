// Geode-solutions style, generated from style.json by scripts/build.ts: do not edit.

const LIGHT_THEME_NAME = "light";
const DARK_THEME_NAME = "dark";

const PALETTE = {
  vertPlatine: "#3E6965",
  vertNoir: "#0C2825",
  bleuFumee: "#B2C5CC",
  bleuHorizon: "#31444B",
  beige: "#EEEBE7",
  anthracite: "#1E1E1E",
  orange: "#F48830",
  rougeGothique: "#5C3236",
  roseQuartz: "#BE8388",
  auburn: "#47250A",
};

const TINT = {
  fumeePale: "#E8EEF0",
  horizonInk: "#1F2E33",
};

const THEMES = {
  light: {
    dark: false,
    colors: {
      background: "#B2C5CC",
      "on-background": "#0C2825",
      surface: "#D9E3E6",
      "on-surface": "#0C2825",
      "surface-bright": "#E8EEF0",
      "surface-light": "#CAD7DB",
      "surface-variant": "#31444B",
      "on-surface-variant": "#E8EEF0",
      primary: "#31444B",
      "on-primary": "#E8EEF0",
      secondary: "#1F2E33",
      "on-secondary": "#E8EEF0",
      accent: "#F48830",
      "on-accent": "#1E1E1E",
      error: "#8F3326",
      info: "#31444B",
      success: "#2E6448",
      warning: "#F48830",
      "activity-viewer": "#3E6965",
      "on-activity-viewer": "#E8EEF0",
      "activity-extension": "#BE8388",
      "on-activity-extension": "#1E1E1E",
    },
    variables: {
      "border-color": "#31444B",
      "border-opacity": 0.2,
      "high-emphasis-opacity": 0.96,
      "medium-emphasis-opacity": 0.76,
      "hover-opacity": 0.06,
    },
  },
  dark: {
    dark: true,
    colors: {
      background: "#0C2825",
      "on-background": "#B2C5CC",
      surface: "#12322E",
      "on-surface": "#B2C5CC",
      "surface-bright": "#1B413C",
      "surface-light": "#173A36",
      "surface-variant": "#EEEBE7",
      "on-surface-variant": "#0C2825",
      primary: "#9EB4B2",
      "on-primary": "#0C2825",
      secondary: "#C5D2D0",
      "on-secondary": "#0C2825",
      accent: "#F48830",
      "on-accent": "#1E1E1E",
      error: "#E8796E",
      info: "#B2C5CC",
      success: "#7FB89A",
      warning: "#F48830",
      "activity-viewer": "#3E6965",
      "on-activity-viewer": "#E8EEF0",
      "activity-extension": "#BE8388",
      "on-activity-extension": "#1E1E1E",
    },
    variables: {
      "border-color": "#EEEBE7",
      "border-opacity": 0.14,
      "high-emphasis-opacity": 0.94,
      "medium-emphasis-opacity": 0.74,
      "hover-opacity": 0.08,
    },
  },
};

const RADIUS = {
  control: "6px",
  container: "12px",
};

const FONT = {
  heading: '"Urbanist", "Onest", system-ui, sans-serif',
  body: '"Onest", system-ui, sans-serif',
};

const LOGO_COLORS = {
  light: "#0C2825",
  dark: "#B2C5CC",
};

const VIEWER_SCENE_COLORS = {
  background: {
    red: 160,
    green: 180,
    blue: 187,
    alpha: 1,
  },
  text: {
    red: 31,
    green: 46,
    blue: 51,
    alpha: 1,
  },
};

const VIEWER_HIGHLIGHT_COLORS = {
  color: {
    red: 244,
    green: 136,
    blue: 48,
  },
  outline_color: {
    red: 71,
    green: 37,
    blue: 10,
  },
  surfaces_color: {
    red: 244,
    green: 136,
    blue: 48,
  },
  lines_color: {
    red: 30,
    green: 30,
    blue: 30,
  },
  corners_color: {
    red: 71,
    green: 37,
    blue: 10,
  },
};

const VIEWER_ORIENTATION_COLORS = {
  north: "#F48830",
  northBorder: "color-mix(in srgb, #F48830 60%, transparent)",
};

export { hexToRgb } from "./color.js";
export {
  DARK_THEME_NAME,
  FONT,
  LIGHT_THEME_NAME,
  LOGO_COLORS,
  PALETTE,
  RADIUS,
  THEMES,
  TINT,
  VIEWER_HIGHLIGHT_COLORS,
  VIEWER_ORIENTATION_COLORS,
  VIEWER_SCENE_COLORS,
};
