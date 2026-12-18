// Phosphor icons, the icon set of the brand (hand-written). Node only.

/** A Phosphor weight: regular by default, fill for an active or selected state */
type IconWeight = "thin" | "light" | "regular" | "bold" | "fill" | "duotone";

/** Every Phosphor weight */
declare const ICON_WEIGHTS: readonly IconWeight[];

/** Path of the CSS of the icon font of a weight (default regular) */
declare function iconFontCss(weight?: IconWeight): string;

/** Folder of the icon fonts and their CSS, to allow in a dev server */
declare function iconFontFolder(): string;

/** Path of the SVG file of an icon (default weight regular); throws on an unknown icon */
declare function iconSvgPath(name: string, weight?: IconWeight): string;

/** SVG markup of an icon (default weight regular); throws on an unknown icon */
declare function iconSvg(name: string, weight?: IconWeight): string;

export type { IconWeight };
export { ICON_WEIGHTS, iconFontCss, iconFontFolder, iconSvg, iconSvgPath };
