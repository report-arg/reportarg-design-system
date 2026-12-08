#!/usr/bin/env python3
"""Genera assets/tokens.css a partir de tokens.json (única fuente de verdad).

Uso: python3 scripts/build-tokens.py
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
tokens = json.loads((ROOT / "tokens.json").read_text(encoding="utf-8"))


def resolve(value, theme, first):
    if isinstance(value, str):
        return value
    return value.get(theme, value.get(first))


def css_value(value):
    # Los alias {token} se convierten en var(--token).
    return re.sub(r"\{([^}]+)\}", r"var(--\1)", value)


themes = [t["id"] for t in tokens["color"]["themes"]]
first = themes[0]
blocks = {t: [] for t in themes}

for family in ("color", "shadow"):
    for tok in tokens[family]["tokens"]:
        for theme in themes:
            if theme == first or isinstance(tok["value"], dict):
                blocks[theme].append(f"  --{tok['name']}: {css_value(resolve(tok['value'], theme, first))};")

static = []
for family in ("spacing", "radius", "size", "zIndex", "duration"):
    for tok in tokens.get(family, {}).get("tokens", []):
        static.append(f"  --{tok['name']}: {tok['value']};")
for key, stack in tokens["type"]["families"].items():
    static.append(f"  --font-{key}: {stack};")

out = ["/* ReportARG — generado desde tokens.json por scripts/build-tokens.py. No editar a mano. */"]
out.append(f':root, [data-theme="{first}"] {{\n  color-scheme: {first};\n' + "\n".join(blocks[first]) + "\n}")
for theme in themes[1:]:
    out.append(f'[data-theme="{theme}"] {{\n  color-scheme: {theme};\n' + "\n".join(blocks[theme]) + "\n}")
out.append(":root {\n" + "\n".join(static) + "\n}")
for group in tokens["type"]["groups"]:
    for style in group["styles"]:
        rules = [f"font-family: var(--font-{style.get('family', group['family'])})",
                 f"font-size: {style['fontSize']}", f"line-height: {style['lineHeight']}",
                 f"font-weight: {style['fontWeight']}"]
        if "letterSpacing" in style:
            rules.append(f"letter-spacing: {style['letterSpacing']}")
        out.append(f".{style['name']} {{ " + "; ".join(rules) + "; }")

(ROOT / "assets" / "tokens.css").write_text("\n\n".join(out) + "\n", encoding="utf-8")
print("assets/tokens.css generado")
