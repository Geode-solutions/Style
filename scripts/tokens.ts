// Reads style.json (W3C design tokens) and resolves its {group.name} references

// Node imports
import fs from "node:fs";
import path from "node:path";

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
type JsonObject = Record<string, Json>;
// A resolved value: a color, a size, an opacity, a list of fonts… or a group of them
type Resolved = string | number | boolean | string[] | ResolvedGroup;
interface ResolvedGroup {
  [key: string]: Resolved;
}

const ROOT = path.resolve(import.meta.dirname, "..");
const STYLE_FILE = path.join(ROOT, "style.json");
const REFERENCE = /\{(?<reference>[^{}]+)\}/gu;
const WHOLE_REFERENCE = /^\{(?<reference>[^{}]+)\}$/u;

function isJson(value: unknown): value is Json {
  if (value === null || ["string", "number", "boolean"].includes(typeof value)) {
    return true;
  }
  if (Array.isArray(value)) {
    return value.every((item) => isJson(item));
  }
  return typeof value === "object" && Object.values(value).every((item) => isJson(item));
}

function isObject(node: Json): node is JsonObject {
  return typeof node === "object" && node !== null && !Array.isArray(node);
}

function isToken(node: Json): node is JsonObject & { $value: Json } {
  return isObject(node) && Object.hasOwn(node, "$value");
}

function children(node: JsonObject): [string, Json][] {
  return Object.entries(node).filter(([key]) => !key.startsWith("$"));
}

function lookup(style: JsonObject, reference: string): Json {
  let node: Json = style;
  for (const key of reference.split(".")) {
    const child: Json | undefined = isObject(node) ? node[key] : undefined;
    if (child === undefined) {
      throw new Error(`Unknown reference {${reference}}`);
    }
    node = child;
  }
  if (!isToken(node)) {
    throw new Error(`Reference {${reference}} is a group, not a value`);
  }
  return node.$value;
}

function toResolved(value: Json): Resolved {
  if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
    return value;
  }
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return value;
  }
  throw new Error(`Unsupported value: ${JSON.stringify(value)}`);
}

function resolveValue(style: JsonObject, value: Json, seen: string[]): Resolved {
  if (typeof value !== "string") {
    return toResolved(value);
  }
  function resolveReference(reference: string): Resolved {
    if (seen.includes(reference)) {
      throw new Error(`Circular reference: ${[...seen, reference].join(" -> ")}`);
    }
    return resolveValue(style, lookup(style, reference), [...seen, reference]);
  }
  const whole = WHOLE_REFERENCE.exec(value)?.groups?.reference;
  if (whole !== undefined) {
    return resolveReference(whole);
  }
  return value.replaceAll(REFERENCE, (_match, reference: string) => {
    const resolved = resolveReference(reference);
    if (typeof resolved !== "string" && typeof resolved !== "number") {
      throw new TypeError(`{${reference}} cannot be inserted in a text: ${value}`);
    }
    return String(resolved);
  });
}

// Every value of the tree, resolved, keeping the groups: {palette: {"vert-platine": "#3E6965", …}, …}
function resolveTree(style: JsonObject, node: JsonObject): ResolvedGroup {
  return Object.fromEntries(
    children(node).map(([key, child]) => {
      if (isToken(child)) {
        return [key, resolveValue(style, child.$value, [])];
      }
      if (!isObject(child)) {
        throw new Error(`${key} is neither a group nor a value`);
      }
      return [key, resolveTree(style, child)];
    }),
  );
}

function readStyle(): JsonObject {
  const style: unknown = JSON.parse(fs.readFileSync(STYLE_FILE, "utf8"));
  if (!isJson(style) || !isObject(style)) {
    throw new Error("style.json must hold an object");
  }
  return style;
}

function resolvedStyle(): ResolvedGroup {
  const style = readStyle();
  return resolveTree(style, style);
}

export type { Resolved, ResolvedGroup };
export { ROOT, STYLE_FILE, resolvedStyle };
