"""Bring the user manual of Molpylot into the website.

The manual is written in the Molpylot repository (``molpylot/manual/src``, one Markdown file per chapter) and
built by ``molpylot.manual.build``. This script builds it afresh into a temporary folder and writes, in the site:

    src/manual/<page>.html           the body of every page, with links and figures rewritten for the site
    src/data/manual.json             the contents: version, pages and their sections
    public/docs/images/<name>.webp   the figures

Run it with the Python environment of Molpylot (the package must be importable):

    python scripts/sync_manual.py

Nothing is written in the Molpylot repository. The pages of the site read these files: never edit them by hand.
"""

from __future__ import annotations

import html
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
PAGES = SITE / "src" / "manual"
DATA = SITE / "src" / "data" / "manual.json"
IMAGES = SITE / "public" / "docs" / "images"
QUALITY = 88  # WebP, lossy: the figures are screenshots, 44 MB as PNG

BODY = re.compile(r"<body>\n(.*)\n</body>", re.DOTALL)
NAV = re.compile(r'<div class="nav(?:-bottom)?">.*?</div>\n?', re.DOTALL)
HREF = re.compile(r'href="([A-Za-z0-9_-]+)\.html(#[^"]*)?"')
FIGURE = re.compile(r'<a href="images/([^"]+)\.png"><img src="images/[^"]+\.png"(?: srcset="[^"]*")? alt="([^"]*)"></a>')
HEADING = re.compile(r'<h([23]) id="([^"]+)">(?:<a name="[^"]*"></a>)?(.*?)</h\1>')
TAG = re.compile(r"<[^>]+>")


def figure(source: Path, target: Path, scale: float) -> tuple[int, int]:
    """Write ``source`` (PNG) as WebP when it is missing or older; the size of the figure in CSS pixels."""
    from PIL import Image

    with Image.open(source) as image:
        width, height = image.size
        if not target.is_file() or target.stat().st_mtime < source.stat().st_mtime:
            image.convert("RGBA" if image.mode in ("RGBA", "LA", "P") else "RGB").save(
                target, "WEBP", quality=QUALITY, method=6)
    return round(width / scale), round(height / scale)


def main() -> int:
    try:
        import molpylot
        from molpylot.manual import build as manual
    except ImportError as exc:
        print(f"Molpylot is not importable ({exc}): run this script with Molpylot's Python environment.",
              file=sys.stderr)
        return 1

    with tempfile.TemporaryDirectory() as folder:
        built = Path(folder) / "html"
        problems = manual.build(built, strict=False)
        for problem in problems:
            print(f"manual: {problem}", file=sys.stderr)
        contents = json.loads((built / "contents.json").read_text(encoding="utf-8"))
        bodies = {item["file"][:-5]: (built / item["file"]).read_text(encoding="utf-8") for item in contents}

    names = set(bodies)
    PAGES.mkdir(parents=True, exist_ok=True)
    IMAGES.mkdir(parents=True, exist_ok=True)
    used: set[str] = set()

    def link(match: re.Match[str]) -> str:
        name, anchor = match.group(1), match.group(2) or ""
        if name == "index":
            return f'href="../{anchor}"'
        if name not in names:
            raise SystemExit(f"a page links to {name}.html, which the manual does not build")
        return f'href="../{name}/{anchor}"'

    def picture(match: re.Match[str]) -> str:
        name, alt = match.group(1), match.group(2)
        source = manual.IMAGES / f"{name}.png"
        width, height = figure(source, IMAGES / f"{name}.webp", manual.figure_scale(source))
        used.add(f"{name}.webp")
        return (f'<a href="../images/{name}.webp"><img src="../images/{name}.webp" width="{width}" '
                f'height="{height}" loading="lazy" decoding="async" alt="{alt}"></a>')

    pages = []
    for item in contents:
        slug = item["file"][:-5]
        found = BODY.search(bodies[slug])
        if not found:
            raise SystemExit(f"{item['file']}: no body")
        body = NAV.sub("", found.group(1))
        body = FIGURE.sub(picture, body)
        if 'src="images/' in body:
            raise SystemExit(f"{item['file']}: a figure was not rewritten")
        body = HREF.sub(link, body).strip() + "\n"
        sections = item["sections"]
        if not sections:  # the generated pages (tool reference, shortcuts): read their headings
            sections = [{"anchor": anchor, "title": html.unescape(TAG.sub("", title)), "level": int(level)}
                        for level, anchor, title in HEADING.findall(body)]
        (PAGES / f"{slug}.html").write_text(body, encoding="utf-8", newline="\n")
        pages.append({"slug": slug, "title": item["title"], "kind": item["kind"], "sections": sections})

    for stale in PAGES.glob("*.html"):
        if stale.stem not in names:
            stale.unlink()
    for stale in IMAGES.glob("*.webp"):
        if stale.name not in used:
            stale.unlink()

    tools = next((page for page in pages if page["slug"] == "tools"), {"sections": []})
    try:
        commit = subprocess.run(["git", "rev-parse", "--short", "HEAD"], cwd=Path(molpylot.__file__).parent,
                                capture_output=True, text=True, check=True).stdout.strip()
    except (OSError, subprocess.CalledProcessError):
        commit = ""
    data = {
        "version": molpylot.__version__,
        "commit": commit,
        "tools": sum(1 for section in tools["sections"] if section["level"] == 3),
        "toolGroups": sum(1 for section in tools["sections"] if section["level"] == 2),
        "figures": len(used),
        "pages": pages,
    }
    DATA.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
    print(f"manual {data['version']} ({commit}): {len(pages)} pages, {len(used)} figures, {data['tools']} tools"
          + (f"; {len(problems)} problems reported by the build" if problems else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main())
