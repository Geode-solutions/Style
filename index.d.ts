// Geode-solutions style, generated from style.json by scripts/build.ts: do not edit.

declare const LIGHT_THEME_NAME: "light";
declare const DARK_THEME_NAME: "dark";

declare const PALETTE: {
  readonly vertPlatine: "#3E6965";
  readonly vertNoir: "#0C2825";
  readonly bleuFumee: "#B2C5CC";
  readonly bleuHorizon: "#31444B";
  readonly beige: "#EEEBE7";
  readonly anthracite: "#1E1E1E";
  readonly orange: "#F48830";
  readonly rougeGothique: "#5C3236";
  readonly roseQuartz: "#BE8388";
  readonly auburn: "#47250A";
};

declare const TINT: {
  readonly fumeePale: "#E8EEF0";
  readonly horizonInk: "#1F2E33";
};

declare const THEMES: {
  readonly light: {
    readonly dark: false;
    readonly colors: {
      readonly background: "#B2C5CC";
      readonly "on-background": "#0C2825";
      readonly surface: "#D9E3E6";
      readonly "on-surface": "#0C2825";
      readonly "surface-bright": "#E8EEF0";
      readonly "surface-light": "#CAD7DB";
      readonly "surface-variant": "#31444B";
      readonly "on-surface-variant": "#E8EEF0";
      readonly primary: "#31444B";
      readonly "on-primary": "#E8EEF0";
      readonly secondary: "#1F2E33";
      readonly "on-secondary": "#E8EEF0";
      readonly accent: "#F48830";
      readonly "on-accent": "#1E1E1E";
      readonly error: "#8F3326";
      readonly info: "#31444B";
      readonly success: "#2E6448";
      readonly warning: "#F48830";
      readonly "activity-viewer": "#3E6965";
      readonly "on-activity-viewer": "#E8EEF0";
      readonly "activity-extension": "#BE8388";
      readonly "on-activity-extension": "#1E1E1E";
    };
    readonly variables: {
      readonly "border-color": "#31444B";
      readonly "border-opacity": number;
      readonly "high-emphasis-opacity": number;
      readonly "medium-emphasis-opacity": number;
      readonly "hover-opacity": number;
    };
  };
  readonly dark: {
    readonly dark: true;
    readonly colors: {
      readonly background: "#0C2825";
      readonly "on-background": "#B2C5CC";
      readonly surface: "#12322E";
      readonly "on-surface": "#B2C5CC";
      readonly "surface-bright": "#1B413C";
      readonly "surface-light": "#173A36";
      readonly "surface-variant": "#EEEBE7";
      readonly "on-surface-variant": "#0C2825";
      readonly primary: "#9EB4B2";
      readonly "on-primary": "#0C2825";
      readonly secondary: "#C5D2D0";
      readonly "on-secondary": "#0C2825";
      readonly accent: "#F48830";
      readonly "on-accent": "#1E1E1E";
      readonly error: "#E8796E";
      readonly info: "#B2C5CC";
      readonly success: "#7FB89A";
      readonly warning: "#F48830";
      readonly "activity-viewer": "#3E6965";
      readonly "on-activity-viewer": "#E8EEF0";
      readonly "activity-extension": "#BE8388";
      readonly "on-activity-extension": "#1E1E1E";
    };
    readonly variables: {
      readonly "border-color": "#EEEBE7";
      readonly "border-opacity": number;
      readonly "high-emphasis-opacity": number;
      readonly "medium-emphasis-opacity": number;
      readonly "hover-opacity": number;
    };
  };
};

declare const RADIUS: {
  readonly control: "6px";
  readonly container: "12px";
};

declare const FONT: {
  readonly heading: '"Urbanist", "Onest", system-ui, sans-serif';
  readonly body: '"Onest", system-ui, sans-serif';
};

declare const LOGO_COLORS: {
  readonly light: "#0C2825";
  readonly dark: "#B2C5CC";
};

declare const VIEWER_SCENE_COLORS: {
  readonly background: {
    readonly red: number;
    readonly green: number;
    readonly blue: number;
    readonly alpha: number;
  };
  readonly text: {
    readonly red: number;
    readonly green: number;
    readonly blue: number;
    readonly alpha: number;
  };
};

declare const VIEWER_HIGHLIGHT_COLORS: {
  readonly color: {
    readonly red: number;
    readonly green: number;
    readonly blue: number;
  };
  readonly outline_color: {
    readonly red: number;
    readonly green: number;
    readonly blue: number;
  };
  readonly surfaces_color: {
    readonly red: number;
    readonly green: number;
    readonly blue: number;
  };
  readonly lines_color: {
    readonly red: number;
    readonly green: number;
    readonly blue: number;
  };
  readonly corners_color: {
    readonly red: number;
    readonly green: number;
    readonly blue: number;
  };
};

declare const VIEWER_ORIENTATION_COLORS: {
  readonly north: "#F48830";
  readonly northBorder: "color-mix(in srgb, #F48830 60%, transparent)";
};

type PaletteName = keyof typeof PALETTE;
type ThemeName = keyof typeof THEMES;
type Theme = (typeof THEMES)[ThemeName];

export type { ColorRGB } from "./color.js";
export { hexToRgb } from "./color.js";
export type { PaletteName, Theme, ThemeName };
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
