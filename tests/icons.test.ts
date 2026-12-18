// Node imports
import fs from "node:fs";
import path from "node:path";

// Third party imports
import { describe, expect, test, vi } from "vitest";

// Local imports
import {
  ICON_WEIGHTS,
  iconFontCss,
  iconFontFolder,
  iconSvg,
  iconSvgPath,
} from "@geode/style/icons";
import { ROOT } from "@scripts/tokens.ts";

const PINNED = /^\d+\.\d+\.\d+$/u;

vi.setConfig({ testTimeout: 10_000 });

function dependencies(): Record<string, unknown> {
  const packageJson: unknown = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  if (
    typeof packageJson !== "object" ||
    packageJson === null ||
    !("dependencies" in packageJson) ||
    typeof packageJson.dependencies !== "object" ||
    packageJson.dependencies === null
  ) {
    throw new Error("package.json has no dependencies");
  }
  return { ...packageJson.dependencies };
}

describe("icons", () => {
  test("the Phosphor packages are pinned to an exact version", () => {
    expect(dependencies()["@phosphor-icons/core"]).toMatch(PINNED);
    expect(dependencies()["@phosphor-icons/web"]).toMatch(PINNED);
  });

  test("every weight has its font CSS, in the font folder", () => {
    for (const weight of ICON_WEIGHTS) {
      const css = iconFontCss(weight);

      expect(fs.readFileSync(css, "utf8")).toMatch(/\.ph-magnifying-glass:before/u);
      expect(css.startsWith(iconFontFolder() + path.sep)).toBe(true);
    }

    expect(iconFontCss()).toBe(iconFontCss("regular"));
  });

  test("an icon is an SVG of every weight, regular by default", () => {
    expect(iconSvg("magnifying-glass")).toMatch(/^<svg [^>]*viewBox="0 0 256 256"/u);
    expect(iconSvgPath("star")).toBe(iconSvgPath("star", "regular"));
    expect(iconSvg("star", "fill")).not.toBe(iconSvg("star"));
  });

  test("an unknown icon throws", () => {
    expect(() => iconSvgPath("not-an-icon")).toThrow(/Cannot find module/u);
  });
});
