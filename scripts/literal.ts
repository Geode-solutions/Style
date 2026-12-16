// Source literals laid out as oxfmt and ruff format them, so the generated files stay unchanged once formatted

type Literal = string | number | boolean | LiteralObject;
interface LiteralObject {
  [key: string]: Literal;
}

const JS_INDENT = "  ";
const PYTHON_INDENT = "    ";
const IDENTIFIER = /^[A-Za-z_$][\w$]*$/u;
// Generic font families are CSS keywords: they must not be quoted
const GENERIC_FONTS = new Set([
  "serif",
  "sans-serif",
  "monospace",
  "cursive",
  "fantasy",
  "system-ui",
  "ui-sans-serif",
  "ui-serif",
  "ui-monospace",
]);

function camelCase(name: string): string {
  return name.replaceAll(/-(?<letter>\w)/gu, (_match, letter: string) => letter.toUpperCase());
}

function snakeCase(name: string): string {
  return name.replaceAll("-", "_");
}

// A CSS font-family value from a list of fonts
function fontFamily(fonts: string[]): string {
  return fonts.map((font) => (GENERIC_FONTS.has(font) ? font : `"${font}"`)).join(", ");
}

// Double quotes, unless the text holds some and no single quote (fewer escapes)
function quote(text: string): string {
  if (text.includes('"') && !text.includes("'")) {
    return `'${text}'`;
  }
  return JSON.stringify(text);
}

function propertyName(key: string): string {
  if (IDENTIFIER.test(key)) {
    return key;
  }
  return quote(key);
}

function scalar(value: string | number | boolean): string {
  if (typeof value === "string") {
    return quote(value);
  }
  return String(value);
}

// A JS value, objects laid out one property per line
function jsLiteral(value: Literal, depth = 0): string {
  if (typeof value !== "object") {
    return scalar(value);
  }
  const pad = JS_INDENT.repeat(depth + 1);
  const lines = Object.entries(value).map(
    ([key, child]) => `${pad}${propertyName(key)}: ${jsLiteral(child, depth + 1)},`,
  );
  return `{\n${lines.join("\n")}\n${JS_INDENT.repeat(depth)}}`;
}

// The TS type of a JS value: readonly literal types (but number), one property per line
function tsLiteral(value: Literal, depth = 0): string {
  if (typeof value === "number") {
    return "number";
  }
  if (typeof value !== "object") {
    return scalar(value);
  }
  const pad = JS_INDENT.repeat(depth + 1);
  const lines = Object.entries(value).map(
    ([key, child]) => `${pad}readonly ${propertyName(key)}: ${tsLiteral(child, depth + 1)};`,
  );
  return `{\n${lines.join("\n")}\n${JS_INDENT.repeat(depth)}}`;
}

// A Python value, dicts laid out one item per line (the trailing comma keeps ruff from joining them)
function pythonLiteral(value: Literal, depth = 0): string {
  if (typeof value === "boolean") {
    return value ? "True" : "False";
  }
  if (typeof value !== "object") {
    return scalar(value);
  }
  const pad = PYTHON_INDENT.repeat(depth + 1);
  const lines = Object.entries(value).map(
    ([key, child]) => `${pad}${quote(key)}: ${pythonLiteral(child, depth + 1)},`,
  );
  return `{\n${lines.join("\n")}\n${PYTHON_INDENT.repeat(depth)}}`;
}

export type { Literal, LiteralObject };
export { camelCase, fontFamily, jsLiteral, pythonLiteral, snakeCase, tsLiteral };
