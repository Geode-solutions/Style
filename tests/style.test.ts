// Node imports
import fs from "node:fs";
import path from "node:path";

// Third party imports
import { describe, expect, test, vi } from "vitest";

// Local imports
import { PALETTE, THEMES, hexToRgb } from "@geode/style";
import { ROOT } from "@scripts/tokens.ts";
import { loadStyle } from "@scripts/model.ts";
import { outdatedFiles } from "@scripts/build.ts";

const HEX_COLOR = /^#[\dA-F]{6}$/u;
const ACTIVITY_ROLES = [
  "activity-viewer",
  "on-activity-viewer",
  "activity-extension",
  "on-activity-extension",
];
const WILDCARD = "/*";

vi.setConfig({ testTimeout: 10_000 });

function isObject(value: unknown): value is object {
  return typeof value === "object" && value !== null;
}

function exportTargets(): string[] {
  const packageJson: unknown = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  if (!isObject(packageJson) || !("exports" in packageJson) || !isObject(packageJson.exports)) {
    throw new Error("package.json has no exports");
  }
  return Object.values(packageJson.exports).flatMap((target: unknown) => {
    if (typeof target === "string") {
      return [target];
    }
    if (!isObject(target)) {
      throw new Error("Unexpected export target");
    }
    return Object.values(target).filter((value) => typeof value === "string");
  });
}

function exportedPath(target: string): string {
  if (target.endsWith(WILDCARD)) {
    return target.slice(0, -WILDCARD.length);
  }
  return target;
}

describe("style.json", () => {
  test("every reference resolves, and colors are uppercase #RRGGBB", () => {
    const style = loadStyle();
    const colors = [
      style.palette,
      style.tint,
      style.logo,
      style.viewer.scene,
      style.viewer.highlight,
      style.theme.light.colors,
      style.theme.dark.colors,
    ].flatMap((group) => Object.values(group));
    for (const color of colors) {
      expect(color).toMatch(HEX_COLOR);
    }
  });

  test("both themes define the same roles, activity sources included", () => {
    const lightRoles = Object.keys(THEMES.light.colors).toSorted();

    expect(Object.keys(THEMES.dark.colors).toSorted()).toStrictEqual(lightRoles);
    expect(lightRoles).toStrictEqual(expect.arrayContaining(ACTIVITY_ROLES));
    expect(Object.keys(THEMES.dark.variables)).toStrictEqual(Object.keys(THEMES.light.variables));
  });

  test("the generated files are up to date", () => {
    expect(outdatedFiles()).toStrictEqual([]);
  });
});

describe("package", () => {
  test("every export points to an existing file", () => {
    const missing = exportTargets().filter(
      (target) => !fs.existsSync(path.join(ROOT, exportedPath(target))),
    );

    expect(missing).toStrictEqual([]);
  });

  test("hexToRgb", () => {
    expect(hexToRgb(PALETTE.orange)).toStrictEqual({ red: 244, green: 136, blue: 48 });
    expect(() => hexToRgb("orange")).toThrow(/Not a #RRGGBB color/u);
  });
});
