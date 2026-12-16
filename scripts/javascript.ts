// Writes index.js and index.d.ts: the style values as typed JS constants

// Local imports
import { type LiteralObject, camelCase, jsLiteral, tsLiteral } from "./literal.ts";
import type { Style } from "./model.ts";
import { constants } from "./constants.ts";
import { hexToRgb } from "#color.js";

const HEADER =
  "// Geode-solutions style, generated from style.json by scripts/build.ts: do not edit.";
const SCENE_ALPHA = 1;
const THEME_NAMES = { LIGHT_THEME_NAME: "light", DARK_THEME_NAME: "dark" };

function jsConstants(style: Style): Record<string, LiteralObject> {
  return constants(style, {
    rename: camelCase,
    sceneColor: (hex) => ({ ...hexToRgb(hex), alpha: SCENE_ALPHA }),
    highlightColor: (hex) => ({ ...hexToRgb(hex) }),
  });
}

function exportList(names: string[]): string {
  const lines = names.toSorted().map((name) => `  ${name},`);
  return `export {\n${lines.join("\n")}\n};`;
}

function exportedNames(values: Record<string, LiteralObject>): string[] {
  return [...Object.keys(THEME_NAMES), ...Object.keys(values)];
}

function javascript(style: Style): string {
  const values = jsConstants(style);
  const themeNames = Object.entries(THEME_NAMES).map(
    ([name, value]) => `const ${name} = "${value}";`,
  );
  const declarations = Object.entries(values).map(
    ([name, value]) => `const ${name} = ${jsLiteral(value)};`,
  );
  return [
    HEADER,
    "",
    themeNames.join("\n"),
    "",
    declarations.join("\n\n"),
    "",
    'export { hexToRgb } from "./color.js";',
    exportList(exportedNames(values)),
    "",
  ].join("\n");
}

function typescript(style: Style): string {
  const values = jsConstants(style);
  const themeNames = Object.entries(THEME_NAMES).map(
    ([name, value]) => `declare const ${name}: "${value}";`,
  );
  const declarations = Object.entries(values).map(
    ([name, value]) => `declare const ${name}: ${tsLiteral(value)};`,
  );
  return [
    HEADER,
    "",
    themeNames.join("\n"),
    "",
    declarations.join("\n\n"),
    "",
    "type PaletteName = keyof typeof PALETTE;",
    "type ThemeName = keyof typeof THEMES;",
    "type Theme = (typeof THEMES)[ThemeName];",
    "",
    'export type { ColorRGB } from "./color.js";',
    'export { hexToRgb } from "./color.js";',
    "export type { PaletteName, Theme, ThemeName };",
    exportList(exportedNames(values)),
    "",
  ].join("\n");
}

export { javascript, typescript };
