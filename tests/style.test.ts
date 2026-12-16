// Node imports
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

// Local imports
import { PALETTE, THEMES, hexToRgb } from "../index.js";
import { ROOT } from "../scripts/tokens.ts";
import { loadStyle } from "../scripts/model.ts";
import { outdatedFiles } from "../scripts/build.ts";

const HEX_COLOR = /^#[\dA-F]{6}$/u;
const ACTIVITY_ROLES = [
  "activity-viewer",
  "on-activity-viewer",
  "activity-extension",
  "on-activity-extension",
];

function exportTargets(): string[] {
  const packageJson: unknown = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  assert.ok(typeof packageJson === "object" && packageJson !== null && "exports" in packageJson);
  const { exports } = packageJson;
  assert.ok(typeof exports === "object" && exports !== null);
  return Object.values(exports).flatMap((target: unknown) => {
    if (typeof target === "string") {
      return [target];
    }
    assert.ok(typeof target === "object" && target !== null);
    return Object.values(target).filter((value) => typeof value === "string");
  });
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
      assert.match(color, HEX_COLOR);
    }
  });

  test("both themes define the same roles, activity sources included", () => {
    const lightRoles = Object.keys(THEMES.light.colors).toSorted();
    assert.deepEqual(Object.keys(THEMES.dark.colors).toSorted(), lightRoles);
    for (const role of ACTIVITY_ROLES) {
      assert.ok(lightRoles.includes(role), role);
    }
    assert.deepEqual(Object.keys(THEMES.dark.variables), Object.keys(THEMES.light.variables));
  });

  test("the generated files are up to date", () => {
    assert.deepEqual(outdatedFiles(), []);
  });
});

describe("package", () => {
  test("every export points to an existing file", () => {
    for (const target of exportTargets()) {
      const file = target.endsWith("/*") ? target.slice(0, -"/*".length) : target;
      assert.ok(fs.existsSync(path.join(ROOT, file)), target);
    }
  });

  test("hexToRgb", () => {
    assert.deepEqual(hexToRgb(PALETTE.orange), { red: 244, green: 136, blue: 48 });
    assert.throws(() => hexToRgb("orange"), /Not a #RRGGBB color/u);
  });
});
