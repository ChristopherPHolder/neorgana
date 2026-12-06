"""Generate the counted cross-stitch artwork in public/img/stitch/.

Each letter in a chart is one cross-stitch cell in a thread colour; '.' is
bare cotton. Run: python3 tools/stitch.py
"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public/img/stitch"
THREAD = {
    "M": "#d4105a",  # bugambilia
    "Y": "#ffbf1f",  # marigold
    "G": "#0e8a5f",  # emerald
    "B": "#2f4fd8",  # cobalt
    "I": "#16163a",  # ink
    "W": "#ffffff",  # cotton
}

CHARTS = {
    # The yoke edge: flowers on a vine, repeats horizontally.
    "band": [
        "................",
        ".....M...M......",
        "....MMM.MMM.....",
        "....MMMYMMM.....",
        ".....MYYYM......",
        "....MMMYMMM.....",
        "GG..MMM.MMM..GG.",
        ".GG..M...M..GG..",
        "..GGG.....GGG...",
        "....GGGGGGG.....",
        "................",
    ],
    # The hem: a running zigzag, repeats horizontally.
    "hem": [
        "........",
        "Y...Y...",
        ".Y.Y.Y.Y",
        "..Y...Y.",
        "........",
        "W.W.W.W.",
        "........",
    ],
    # One flower, for single marks.
    "flower": [
        ".M...M.",
        "MMM.MMM",
        "MMMYMMM",
        ".MYYYM.",
        "MMMYMMM",
        "MMM.MMM",
        ".M...M.",
    ],
    # A single cross, for list markers and the custody line.
    "x-ink": ["I"],
    "x-action": ["M"],
}


def svg(chart: list[str], cell: int) -> str:
    rows, cols = len(chart), len(chart[0])
    w, h = cols * cell, rows * cell
    pad, sw = cell * 0.2, cell * 0.26
    paths: dict[str, list[str]] = {}
    for y, row in enumerate(chart):
        for x, ch in enumerate(row):
            if ch == ".":
                continue
            x0, y0 = x * cell + pad, y * cell + pad
            x1, y1 = (x + 1) * cell - pad, (y + 1) * cell - pad
            paths.setdefault(ch, []).append(
                f"M{x0:g} {y0:g}L{x1:g} {y1:g}M{x1:g} {y0:g}L{x0:g} {y1:g}"
            )
    body = "".join(
        f'<path stroke="{THREAD[c]}" d="{"".join(d)}"/>' for c, d in paths.items()
    )
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" '
        f'viewBox="0 0 {w} {h}" fill="none" stroke-width="{sw:g}" '
        f'stroke-linecap="round">{body}</svg>\n'
    )


for name, chart in CHARTS.items():
    cell = 10 if name.startswith("x-") else 6
    (OUT / f"{name}.svg").write_text(svg(chart, cell))
    print(name, len(chart[0]) * cell, "x", len(chart) * cell)
