// Writes style.css: framework-agnostic --geode-* custom properties

// Local imports
import type { Style, ThemeValues } from "./model.ts";
import { fontFamily } from "./literal.ts";

type Declaration = [string, string];
type ThemeName = keyof Style["theme"];

const HEADER =
  "/* Geode-solutions style, generated from style.json by scripts/build.ts: do not edit. */";
const THEME_NAMES: ThemeName[] = ["light", "dark"];
const HEX_COLOR = /#[\dA-F]{6}\b/giu;

// [["palette-vert-platine", "#3E6965"], …]: every value of a group, prefixed with its path
function flatten(node: Record<string, string | string[]>, prefix: string): Declaration[] {
  return Object.entries(node).map(([key, value]) => {
    if (Array.isArray(value)) {
      return [`${prefix}-${key}`, fontFamily(value)];
    }
    return [`${prefix}-${key}`, value];
  });
}

// The roles of a theme, without its "dark" flag: colors and variables share one namespace
function themeRoles(theme: ThemeValues): Declaration[] {
  return [
    ...Object.entries(theme.colors),
    ...Object.entries(theme.variables).map(([role, value]): Declaration => [role, String(value)]),
  ];
}

// Lowercase hex colors, as oxfmt writes them in CSS
function block(selector: string, declarations: Declaration[]): string {
  const lines = declarations.map(
    ([name, value]) =>
      `  --geode-${name}: ${value.replaceAll(HEX_COLOR, (hex) => hex.toLowerCase())};`,
  );
  return `${selector} {\n${lines.join("\n")}\n}`;
}

function aliases(style: Style, themeName: ThemeName): Declaration[] {
  const roles = themeRoles(style.theme[themeName]).map(([role]): Declaration => [
    role,
    `var(--geode-${themeName}-${role})`,
  ]);
  return [...roles, ["logo", `var(--geode-logo-${themeName})`]];
}

function brandValues(style: Style): Declaration[] {
  return [
    ...flatten(style.palette, "palette"),
    ...flatten(style.tint, "tint"),
    ...flatten(style.radius, "radius"),
    ...flatten(style.font, "font"),
    ...flatten(style.logo, "logo"),
    ...flatten(style.viewer.scene, "viewer-scene"),
    ...flatten(style.viewer.highlight, "viewer-highlight"),
    ...flatten(style.viewer.orientation, "viewer-orientation"),
  ];
}

function css(style: Style): string {
  const themes = THEME_NAMES.flatMap((themeName) =>
    themeRoles(style.theme[themeName]).map(([role, value]): Declaration => [
      `${themeName}-${role}`,
      value,
    ]),
  );
  return [
    HEADER,
    "",
    "/* Brand values, and both themes under --geode-light-* and --geode-dark-* */",
    block(":root", [...brandValues(style), ...themes]),
    "",
    '/* The active theme under --geode-<role>: light by default, dark under data-geode-theme="dark" */',
    block(':root,\n[data-geode-theme="light"]', aliases(style, "light")),
    "",
    block('[data-geode-theme="dark"]', aliases(style, "dark")),
    "",
  ].join("\n");
}

export { css };
