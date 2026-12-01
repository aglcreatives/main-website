#!/usr/bin/env python3
"""Download & crop listing-card primaries for /products/labels-stickers category cards."""
from __future__ import annotations

from io import BytesIO
from pathlib import Path
import urllib.request

from PIL import Image

ROOT = (
    Path(__file__).resolve().parents[1]
    / "public"
    / "images"
    / "products"
    / "labels-stickers"
    / "categories"
)
TW, TH = 1200, 600


def px(pid: int) -> str:
    return f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=2400"


PRIMARIES: dict[str, tuple[str, float, float]] = {
    "adhesive-labels-pressure-sensitive-labels": (px(1550336), 0.5, 0.46),
    "sticker-labels": (px(10535623), 0.52, 0.44),
    "sleeve-labels": (px(8821935), 0.5, 0.48),
    "in-mold-labels": (px(12118676), 0.5, 0.32),
    "glue-applied-labels": (px(8450216), 0.55, 0.42),
    "functional-labels": (px(7857539), 0.48, 0.44),
    "safety-and-warning-labels": (px(40137050), 0.62, 0.5),
    "security-and-authentication-labels": (px(40500286), 0.5, 0.48),
    "variable-and-smart-labels": (px(7289721), 0.52, 0.46),
    "specialty-decorative-labels": (px(36935833), 0.5, 0.42),
    "tags": (px(9594090), 0.55, 0.48),
    "application-based-labels": (px(9594419), 0.58, 0.5),
}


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


def main() -> None:
    headers = {"User-Agent": "AGL-Website-Asset-Sync/1.0"}
    for slug, (url, fx, fy) in PRIMARIES.items():
        dest = ROOT / slug / "01-primary.jpg"
        dest.parent.mkdir(parents=True, exist_ok=True)
        req = urllib.request.Request(url, headers=headers)
        data = urllib.request.urlopen(req, timeout=90).read()
        out = cover_crop(Image.open(BytesIO(data)).convert("RGB"), fx, fy)
        out.save(dest, "JPEG", quality=88, optimize=True)
        print("OK", slug)


if __name__ == "__main__":
    main()