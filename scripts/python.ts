// Writes the values of the Python package (python/src/geode_style/_style.py)

// Local imports
import { pythonLiteral, snakeCase } from "./literal.ts";
import type { Style } from "./model.ts";
import { constants } from "./constants.ts";

const HEADER =
  "# Geode-solutions style, generated from style.json by scripts/build.ts: do not edit.";
const PACKAGE_FOLDER = "python/src/geode_style";

// Viewer colors stay hex here: the package turns them into VTK colors (0-1) at import
function python(style: Style): string {
  const values = constants(style, {
    rename: snakeCase,
    sceneColor: (hex) => hex,
    highlightColor: (hex) => hex,
  });
  const declarations = Object.entries(values).map(
    ([name, value]) => `${name} = ${pythonLiteral(value)}`,
  );
  return [
    HEADER,
    "",
    'LIGHT_THEME_NAME = "light"',
    'DARK_THEME_NAME = "dark"',
    "",
    declarations.join("\n\n"),
    "",
  ].join("\n");
}

export { PACKAGE_FOLDER, python };
