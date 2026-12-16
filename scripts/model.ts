// The resolved style, checked against the shape the generators expect

// Local imports
import { type Resolved, type ResolvedGroup, resolvedStyle } from "./tokens.ts";

type Strings = Record<string, string>;

interface ThemeValues {
  dark: boolean;
  colors: Strings;
  variables: Record<string, string | number>;
}

interface Style {
  palette: Strings;
  tint: Strings;
  theme: { light: ThemeValues; dark: ThemeValues };
  radius: Strings;
  font: Record<string, string[]>;
  logo: Strings;
  viewer: { scene: Strings; highlight: Strings; orientation: Strings };
}

function isGroup(value: Resolved | undefined): value is ResolvedGroup {
  return typeof value === "object" && !Array.isArray(value);
}

function group(node: ResolvedGroup, key: string): ResolvedGroup {
  const value = node[key];
  if (!isGroup(value)) {
    throw new Error(`${key} must be a group`);
  }
  return value;
}

function valuesOf<Value>(
  node: ResolvedGroup,
  key: string,
  accepts: (value: Resolved) => value is Resolved & Value,
): Record<string, Value> {
  return Object.fromEntries(
    Object.entries(group(node, key)).map(([name, value]) => {
      if (!accepts(value)) {
        throw new Error(`Unexpected value for ${key}.${name}: ${JSON.stringify(value)}`);
      }
      return [name, value];
    }),
  );
}

function isString(value: Resolved): value is string {
  return typeof value === "string";
}

function isFontList(value: Resolved): value is string[] {
  return Array.isArray(value);
}

function isVariable(value: Resolved): value is string | number {
  return typeof value === "string" || typeof value === "number";
}

function theme(node: ResolvedGroup, name: string): ThemeValues {
  const values = group(node, name);
  const { dark } = values;
  if (typeof dark !== "boolean") {
    throw new TypeError(`theme.${name}.dark must be a boolean`);
  }
  return {
    dark,
    colors: valuesOf(values, "colors", isString),
    variables: valuesOf(values, "variables", isVariable),
  };
}

function loadStyle(): Style {
  const style = resolvedStyle();
  const themes = group(style, "theme");
  const viewer = group(style, "viewer");
  return {
    palette: valuesOf(style, "palette", isString),
    tint: valuesOf(style, "tint", isString),
    theme: { light: theme(themes, "light"), dark: theme(themes, "dark") },
    radius: valuesOf(style, "radius", isString),
    font: valuesOf(style, "font", isFontList),
    logo: valuesOf(style, "logo", isString),
    viewer: {
      scene: valuesOf(viewer, "scene", isString),
      highlight: valuesOf(viewer, "highlight", isString),
      orientation: valuesOf(viewer, "orientation", isString),
    },
  };
}

export type { Strings, Style, ThemeValues };
export { loadStyle };
