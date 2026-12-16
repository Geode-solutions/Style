"""Geode-solutions visual identity: colors, themes, radii and fonts.

The values come from style.json (see https://github.com/Geode-solutions/Style).
Colors are "#RRGGBB" strings, except the viewer ones, given as VTK colors (0-1).
"""

# Standard library imports
from __future__ import annotations

import json
import re
from importlib.resources import files
from typing import Any

# Local application imports
from ._style import (
    DARK_THEME_NAME,
    FONT,
    LIGHT_THEME_NAME,
    LOGO_COLORS,
    PALETTE,
    RADIUS,
    THEMES,
    TINT,
    VIEWER_ORIENTATION_COLORS,
)
from ._style import VIEWER_HIGHLIGHT_COLORS as _VIEWER_HIGHLIGHT_HEX
from ._style import VIEWER_SCENE_COLORS as _VIEWER_SCENE_HEX

RGB_MAX = 255
_HEX_COLOR = re.compile(r"^#([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$")
_HEX_RADIX = 16

# A color with channels from 0 to 255
Rgb = tuple[int, int, int]
# A color as VTK takes it: channels from 0 to 1
VtkRgb = tuple[float, float, float]


def rgb(hex_color: str) -> Rgb:
    """'#F48830' -> (244, 136, 48)"""
    match = _HEX_COLOR.match(hex_color)
    if match is None:
        msg = f"Not a #RRGGBB color: {hex_color}"
        raise ValueError(msg)
    red, green, blue = (int(channel, _HEX_RADIX) for channel in match.groups())
    return (red, green, blue)


def vtk_rgb(hex_color: str) -> VtkRgb:
    """'#F48830' -> (244 / 255, 136 / 255, 48 / 255)"""
    red, green, blue = rgb(hex_color)
    return (red / RGB_MAX, green / RGB_MAX, blue / RGB_MAX)


# The 3D scene: background and text (axes labels, scale)
VIEWER_SCENE_COLORS: dict[str, VtkRgb] = {
    name: vtk_rgb(color) for name, color in _VIEWER_SCENE_HEX.items()
}
# The viewer highlight, with the keys of its schema: color, outline_color, surfaces_color...
VIEWER_HIGHLIGHT_COLORS: dict[str, VtkRgb] = {
    name: vtk_rgb(color) for name, color in _VIEWER_HIGHLIGHT_HEX.items()
}

# The whole source, style.json, with its descriptions and unresolved references
STYLE: dict[str, Any] = json.loads(
    files(__package__).joinpath("style.json").read_text(encoding="utf-8")
)

__all__ = [
    "DARK_THEME_NAME",
    "FONT",
    "LIGHT_THEME_NAME",
    "LOGO_COLORS",
    "PALETTE",
    "RADIUS",
    "RGB_MAX",
    "STYLE",
    "THEMES",
    "TINT",
    "VIEWER_HIGHLIGHT_COLORS",
    "VIEWER_ORIENTATION_COLORS",
    "VIEWER_SCENE_COLORS",
    "Rgb",
    "VtkRgb",
    "rgb",
    "vtk_rgb",
]
