<h1 align="center">Style<sup><i>by Geode-solutions</i></sup></h1>
<h3 align="center">The Geode-solutions visual identity, for CSS, JS/TS and Python</h3>

<p align="center">
  <img src="https://img.shields.io/github/release/Geode-solutions/Style.svg" alt="Version">
  <img src="https://img.shields.io/npm/v/@geode/style" alt="npm">
  <img src="https://img.shields.io/pypi/v/geode-style" alt="PyPI">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License">
  <img src="https://img.shields.io/badge/%20%20%F0%9F%93%A6%F0%9F%9A%80-semantic--release-e10079.svg" alt="Semantic-release">
</p>

---

The colors, themes, radii, fonts, logos and icons of the Geode-solutions brand book (2025), in one place for every app and site: Vease, OpenGeodeWeb, the documentation…

`style.json` is the single source. Everything else is generated from it:

| File                      | Content                                                       |
| ------------------------- | ------------------------------------------------------------- |
| `style.css`               | `--geode-*` CSS custom properties, framework-agnostic         |
| `index.js` / `index.d.ts` | the same values as typed JS constants                         |
| `geode_style` (Python)    | the same values for Python, viewer colors as VTK colors (0-1) |
| `fonts.css`, `fonts/`     | Urbanist (headings) and Onest (text), self-hosted             |
| `logos/`                  | wordmark and mark, light and dark, favicon                    |
| `icons.js` / `icons.d.ts` | the Phosphor icons, pinned (hand-written, Node only)          |

## CSS

```css
@import "@geode/style/fonts.css";
@import "@geode/style/style.css";

h1 {
  font-family: var(--geode-font-heading);
  color: var(--geode-on-background);
}
```

- Brand values: `--geode-palette-<name>` (the 10 brand book colors), `--geode-radius-control|container`, `--geode-font-heading|body`, `--geode-logo-light|dark`, `--geode-viewer-*`.
- Both themes, always defined: `--geode-light-<role>` and `--geode-dark-<role>` (`background`, `on-background`, `surface`, `primary`, `accent`…).
- The active theme: `--geode-<role>`, light by default, dark under `[data-geode-theme="dark"]`. Map your own dark mode switch to it, for instance `.dark { --geode-background: var(--geode-dark-background); … }`.

## JS / TS

```js
import { PALETTE, THEMES, VIEWER_HIGHLIGHT_COLORS } from "@geode/style";

// Vuetify themes: { dark, colors, variables }
createVuetify({ theme: { themes: THEMES } });
```

`PALETTE`, `TINT`, `THEMES`, `LIGHT_THEME_NAME`, `DARK_THEME_NAME`, `RADIUS`, `FONT`, `LOGO_COLORS`, `VIEWER_SCENE_COLORS`, `VIEWER_HIGHLIGHT_COLORS`, `VIEWER_ORIENTATION_COLORS`, `hexToRgb()`.

Files: `@geode/style/style.json`, `@geode/style/logos/<name>`, `@geode/style/fonts/<name>`.

## Python

```bash
pip install geode-style
```

```python
import geode_style

geode_style.PALETTE["orange"]  # "#F48830"
geode_style.VIEWER_HIGHLIGHT_COLORS["color"]  # (0.956…, 0.533…, 0.188…)
geode_style.vtk_rgb("#F48830")
```

## Icons

The icons of the brand are [Phosphor](https://phosphoricons.com): the regular weight, and the fill weight for an active or selected state (a favorite, the current step).

`@geode/style` depends on `@phosphor-icons/web` (icon fonts) and `@phosphor-icons/core` (SVG files), pinned to an exact version: every app gets the same icons, and an icon changes only with a `@geode/style` release. Apps do not install Phosphor themselves: they take it from `@geode/style/icons` (Node only, for build configs, tests and scripts).

```js
import { iconFontCss, iconFontFolder, iconSvg } from "@geode/style/icons";

// Nuxt: the icon fonts, classes "ph ph-trash" and "ph-fill ph-star"
export default defineNuxtConfig({
  css: [iconFontCss("regular"), iconFontCss("fill")],
  vite: { server: { fs: { allow: [iconFontFolder()] } } },
});

// The SVG markup of an icon, for a config or a page generator
iconSvg("magnifying-glass"); // regular
iconSvg("star", "fill");
```

`ICON_WEIGHTS`, `iconFontCss(weight)`, `iconFontFolder()`, `iconSvgPath(name, weight)`, `iconSvg(name, weight)`; the weight defaults to `regular`.

## Changing a value

1. Edit `style.json`. A value written `{group.name}` refers to another one, such as `{palette.orange}`.
2. Run `npm run build` to regenerate the derived files, then `npm test`.
3. Commit everything: the tests fail if a generated file is out of date.

## License

[MIT](LICENSE), logos included. The fonts are under the SIL Open Font License ([fonts/OFL.txt](fonts/OFL.txt)).

Copyright (c) 2026 Geode-solutions
