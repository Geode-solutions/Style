// Color helpers (hand-written, re-exported by the generated index.js)

const HEX_COLOR = /^#(?<red>[\da-f]{2})(?<green>[\da-f]{2})(?<blue>[\da-f]{2})$/iu;
const HEX_RADIX = 16;

/**
 * "#F48830" -> { red: 244, green: 136, blue: 48 }
 * @param {string} hex
 * @returns {import("./color.d.ts").ColorRGB}
 */
function hexToRgb(hex) {
  const channels = HEX_COLOR.exec(hex)?.groups;
  if (channels === undefined) {
    throw new Error(`Not a #RRGGBB color: ${hex}`);
  }
  const { red = "", green = "", blue = "" } = channels;
  return {
    red: Number.parseInt(red, HEX_RADIX),
    green: Number.parseInt(green, HEX_RADIX),
    blue: Number.parseInt(blue, HEX_RADIX),
  };
}

export { hexToRgb };
