"""Create a root-level static site ZIP, excluding private and development files."""
import json
import re
import struct
from pathlib import Path
from xml.etree import ElementTree
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parent
ORIGIN = "https://alphabet.shwez.in/"
FILES = """
index.html 404.html style.css app.js letters.js demo.js strokes.js icons.js
sky.svg garden.svg fredoka.ttf OFL.txt LICENSE favicon.svg favicon.ico
apple-touch-icon.png icon-192.png icon-512.png site.webmanifest share.png
robots.txt sitemap.xml
""".split()


def validate():
    html = (ROOT / "index.html").read_text()
    assert f'rel="canonical" href="{ORIGIN}"' in html
    graph = json.loads(re.search(
        r'<script type="application/ld\+json">(.*?)</script>', html, re.S
    )[1])["@graph"]
    assert any("WebApplication" in obj["@type"] for obj in graph)
    assert html.count(ORIGIN + "share.png") >= 3
    assert ORIGIN + "sitemap.xml" in (ROOT / "robots.txt").read_text()
    assert ElementTree.parse(ROOT / "sitemap.xml").findtext(".//{*}loc") == ORIGIN
    for path in FILES:
        if path.endswith(".svg"):
            ElementTree.parse(ROOT / path)
    manifest = json.loads((ROOT / "site.webmanifest").read_text())
    for icon in manifest["icons"]:
        assert icon["src"].lstrip("/") in FILES
    for name, size in {"share": (1200, 630), "icon-192": (192, 192),
                       "icon-512": (512, 512), "apple-touch-icon": (180, 180)}.items():
        assert struct.unpack(">II", (ROOT / (name + ".png")).read_bytes()[16:24]) == size


if __name__ == "__main__":
    validate()
    output = ROOT / "alphabet.shwez.in.zip"
    with ZipFile(output, "w", compression=ZIP_DEFLATED) as package:
        for name in FILES:
            package.write(ROOT / name, name)
    with ZipFile(output) as archive:
        assert not archive.testzip()
    print(f"Verified {len(FILES)} files in {output.name}")
