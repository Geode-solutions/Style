// Color helpers (hand-written, re-exported by the generated index.d.ts)

/** A color as the viewers take it: channels from 0 to 255 */
interface ColorRGB {
  red: number;
  green: number;
  blue: number;
}

/** "#F48830" -> { red: 244, green: 136, blue: 48 }; throws on anything but #RRGGBB */
declare function hexToRgb(hex: string): ColorRGB;

export type { ColorRGB };
export { hexToRgb };
