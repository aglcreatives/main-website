#!/usr/bin/env python3
"""Download & crop listing-card primaries for mailer-box products."""
from __future__ import annotations

from io import BytesIO
from pathlib import Path
import urllib.request

from PIL import Image

BASE = Path(__file__).resolve().parents[1]
ROOT = BASE / "public" / "images" / "products" / "boxes" / "mailer-boxes"
STUDIO_MAILER = ROOT / "category-hero.jpg"
TW, TH = 1200, 600

W = {
    "buchClosed": "https://upload.wikimedia.org/wikipedia/commons/1/18/Buchverpackung_geschlossen.jpg",
    "buchFlat": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Buchverpackung_flachliegend.jpg/1280px-Buchverpackung_flachliegend.jpg",
}


def px(pid: int) -> str:
    return f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=2400"


def cover_crop(img: Image.Image, focus_x: float, focus_y: float) -> Image.Image:
    tr = TW / TH
    w, h = img.size
    if w / h > tr:
        nh = h
        nw = int(h * tr)
        left = int((w - nw) * focus_x)
        left = max(0, min(w - nw, left))
        img = img.crop((left, 0, left + nw, h))
    else:
        nw = w
        nh = int(w / tr)
        top = int((h - nh) * focus_y)
        top = max(0, min(h - nh, top))
        img = img.crop((0, top, w, top + nh))
    return img.resize((TW, TH), Image.Resampling.LANCZOS)


# slug -> (source path or url, focus_x, focus_y)
PRIMARIES: dict[str, tuple[str, float, float]] = {
    "roll-end-tuck-top": (str(STUDIO_MAILER), 0.56, 0.48),
    "roll-end-front-tuck": (str(STUDIO_MAILER), 0.78, 0.44),
    "self-locking-mailer": (W["buchFlat"], 0.52, 0.46),
    "mailer-die-cut": (px(5883623), 0.62, 0.54),
    "corrugated-mailer-box": (px(6169020), 0.36, 0.74),
    "rigid-mailer": (W["buchClosed"], 0.54, 0.48),
}


def load_image(source: str) -> Image.Image:
    path = Path(source)
    if path.is_file():
        return Image.open(path).convert("RGB")
    req = urllib.request.Request(source, headers={"User-Agent": "AGL-Website-Asset-Sync/1.0"})
    data = urllib.request.urlopen(req, timeout=90).read()
    return Image.open(BytesIO(data)).convert("RGB")


def main() -> None:
    for slug, (source, fx, fy) in PRIMARIES.items():
        dest = ROOT / slug / "01-primary.jpg"
        dest.parent.mkdir(parents=True, exist_ok=True)
        out = cover_crop(load_image(source), fx, fy)
        out.save(dest, "JPEG", quality=88, optimize=True)
        print("OK", slug)


if __name__ == "__main__":
    main()