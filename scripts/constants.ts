// The exported constants, built from the style for one target language

// Local imports
import { type Literal, type LiteralObject, fontFamily } from "./literal.ts";
import type { Strings, Style } from "./model.ts";

interface TargetOptions {
  // Key case of the target language
  rename: (key: string) => string;
  // How the target writes a viewer color
  sceneColor: (hex: string) => Literal;
  highlightColor: (hex: string) => Literal;
}

function renameKeys<Value>(
  node: Record<string, Value>,
  rename: (key: string) => string,
): Record<string, Value> {
  return Object.fromEntries(Object.entries(node).map(([key, value]) => [rename(key), value]));
}

function mapValues<Value>(
  node: Record<string, Value>,
  transform: (value: Value) => Literal,
): LiteralObject {
  return Object.fromEntries(Object.entries(node).map(([key, value]) => [key, transform(value)]));
}

// The keys of the viewer highlight schema: color, outline_color, surfaces_color…
function highlightKey(name: string): string {
  return name === "color" ? name : `${name}_color`;
}

function themes(style: Style): LiteralObject {
  return mapValues(style.theme, ({ dark, colors, variables }) => ({ dark, colors, variables }));
}

function constants(
  style: Style,
  { rename, sceneColor, highlightColor }: TargetOptions,
): Record<string, LiteralObject> {
  function renamed(node: Strings): Strings {
    return renameKeys(node, rename);
  }
  return {
    PALETTE: renamed(style.palette),
    TINT: renamed(style.tint),
    THEMES: themes(style),
    RADIUS: renamed(style.radius),
    FONT: mapValues(renameKeys(style.font, rename), fontFamily),
    LOGO_COLORS: renamed(style.logo),
    VIEWER_SCENE_COLORS: mapValues(renamed(style.viewer.scene), sceneColor),
    VIEWER_HIGHLIGHT_COLORS: mapValues(
      renameKeys(style.viewer.highlight, highlightKey),
      highlightColor,
    ),
    VIEWER_ORIENTATION_COLORS: renamed(style.viewer.orientation),
  };
}

export type { TargetOptions };
export { constants };
