# geode-style

The Geode-solutions visual identity for Python: brand colors, themes, radii, fonts, and the colors of the 3D viewers as VTK colors (0-1).

```python
import geode_style

geode_style.PALETTE["orange"]  # "#F48830"
geode_style.VIEWER_HIGHLIGHT_COLORS["color"]  # (0.956…, 0.533…, 0.188…)
geode_style.vtk_rgb("#F48830")
```

Generated from `style.json` in [Geode-solutions/Style](https://github.com/Geode-solutions/Style), which also publishes the CSS and JS/TS package `@geode/style`.
