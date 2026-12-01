#!/usr/bin/env python3
"""Download & crop listing-card primaries for food-takeaway-box products."""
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
    / "boxes"
    / "food-takeaway-boxes"
)
TW, TH = 1200, 600

W = {
    "chineseGable": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Chinese_Gift_Box_%282542216189%29.jpg/1280px-Chinese_Gift_Box_%282542216189%29.jpg",
}


def px(pid: int) -> str:
    return f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=2400"


PRIMARIES: dict[str, tuple[str, float, float]] = {
    "pizza-box": (px(4061560), 0.52, 0.44),
    "burger-box": (px(33673831), 0.5, 0.46),
    "bakery-box": (px(13126952), 0.52, 0.4),
    "cake-box": (px(8015704), 0.5, 0.48),
    "cupcake-box": (px(7552743), 0.48, 0.46),
    "noodle-box": (px(8212078), 0.5, 0.38),
    "food-gable-box": (W["chineseGable"], 0.5, 0.18),
    "food-tray": (px(8165289), 0.5, 0.42),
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