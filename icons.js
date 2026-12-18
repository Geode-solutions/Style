// Phosphor icons, the icon set of the brand (hand-written). Node only: build configs, tests, scripts.
// @geode/style pins the Phosphor packages, so every app gets the same icons.

// Node imports
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);

/** @type {readonly import("./icons.d.ts").IconWeight[]} */
const ICON_WEIGHTS = ["thin", "light", "regular", "bold", "fill", "duotone"];
const DEFAULT_WEIGHT = "regular";

/**
 * The CSS of the icon font of a weight: classes "ph ph-<name>" (regular) or "ph-<weight> ph-<name>"
 * @param {import("./icons.d.ts").IconWeight} [weight]
 * @returns {string}
 */
function iconFontCss(weight = DEFAULT_WEIGHT) {
  return require.resolve(`@phosphor-icons/web/${weight}`);
}

/**
 * The folder of the icon fonts and their CSS, for a dev server that serves only allowed folders
 * @returns {string}
 */
function iconFontFolder() {
  return path.dirname(path.dirname(iconFontCss()));
}

/**
 * The SVG file of an icon
 * @param {string} name
 * @param {import("./icons.d.ts").IconWeight} [weight]
 * @returns {string}
 */
function iconSvgPath(name, weight = DEFAULT_WEIGHT) {
  // The files of the other weights carry the weight: star-fill.svg
  const file = weight === DEFAULT_WEIGHT ? name : `${name}-${weight}`;
  return require.resolve(`@phosphor-icons/core/${weight}/${file}.svg`);
}

/**
 * The SVG markup of an icon
 * @param {string} name
 * @param {import("./icons.d.ts").IconWeight} [weight]
 * @returns {string}
 */
function iconSvg(name, weight = DEFAULT_WEIGHT) {
  return fs.readFileSync(iconSvgPath(name, weight), "utf8").trim();
}

export { ICON_WEIGHTS, iconFontCss, iconFontFolder, iconSvg, iconSvgPath };
