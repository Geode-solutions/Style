# Standard library imports
import json
from pathlib import Path

# Third party imports
import pytest

# Local application imports
import geode_style

ROOT_STYLE = Path(__file__).resolve().parents[2] / "style.json"


def test_rgb() -> None:
    assert geode_style.rgb("#F48830") == (244, 136, 48)
    with pytest.raises(ValueError, match="Not a #RRGGBB color"):
        geode_style.rgb("orange")


def test_viewer_highlight_colors() -> None:
    # The values OpenGeodeWeb-Viewer used before taking them from this package
    rgb_max = geode_style.RGB_MAX
    orange = (244 / rgb_max, 136 / rgb_max, 48 / rgb_max)
    auburn = (71 / rgb_max, 37 / rgb_max, 10 / rgb_max)
    anthracite = (30 / rgb_max, 30 / rgb_max, 30 / rgb_max)
    assert {
        "color": orange,
        "outline_color": auburn,
        "surfaces_color": orange,
        "lines_color": anthracite,
        "corners_color": auburn,
    } == geode_style.VIEWER_HIGHLIGHT_COLORS


def test_viewer_scene_colors() -> None:
    rgb_max = geode_style.RGB_MAX
    assert {
        "background": (160 / rgb_max, 180 / rgb_max, 187 / rgb_max),
        "text": (31 / rgb_max, 46 / rgb_max, 51 / rgb_max),
    } == geode_style.VIEWER_SCENE_COLORS


def test_themes() -> None:
    assert geode_style.THEMES["light"]["colors"]["accent"] == geode_style.PALETTE["orange"]
    assert geode_style.THEMES["dark"]["dark"] is True


def test_style_is_the_source() -> None:
    # Only in a checkout of the repository: an installed package has no root style.json
    if not ROOT_STYLE.exists():
        pytest.skip("No style.json at the repository root")
    assert json.loads(ROOT_STYLE.read_text(encoding="utf-8")) == geode_style.STYLE
