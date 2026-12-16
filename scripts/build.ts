// Generates every file derived from style.json. With --check, fails instead if one is out of date.

// Node imports
import fs from "node:fs";
import path from "node:path";

// Local imports
import { PACKAGE_FOLDER, python } from "./python.ts";
import { ROOT, STYLE_FILE } from "./tokens.ts";
import { javascript, typescript } from "./javascript.ts";
import { css } from "./css.ts";
import { loadStyle } from "./model.ts";

// Relative path -> content of each generated file
function generatedFiles(): Record<string, string> {
  const style = loadStyle();
  return {
    "style.css": css(style),
    "index.js": javascript(style),
    "index.d.ts": typescript(style),
    [`${PACKAGE_FOLDER}/_style.py`]: python(style),
    // The Python package is built from its own folder: it ships its copy of the source
    [`${PACKAGE_FOLDER}/style.json`]: fs.readFileSync(STYLE_FILE, "utf8"),
  };
}

function outdatedFiles(): string[] {
  return Object.entries(generatedFiles())
    .filter(([file, content]) => {
      const target = path.join(ROOT, file);
      return !fs.existsSync(target) || fs.readFileSync(target, "utf8") !== content;
    })
    .map(([file]) => file);
}

function writeFiles(): void {
  for (const [file, content] of Object.entries(generatedFiles())) {
    fs.writeFileSync(path.join(ROOT, file), content);
    process.stdout.write(`Generated ${file}\n`);
  }
}

function main(): void {
  if (!process.argv.includes("--check")) {
    writeFiles();
    return;
  }
  const outdated = outdatedFiles();
  if (outdated.length > 0) {
    throw new Error(`Out of date, run npm run build: ${outdated.join(", ")}`);
  }
}

// Run as a script (npm run build), not imported by the tests
if (path.resolve(process.argv[1] ?? "") === import.meta.filename) {
  main();
}

export { generatedFiles, outdatedFiles };
