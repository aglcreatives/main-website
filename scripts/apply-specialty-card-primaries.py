#!/usr/bin/env python3
"""Download & crop listing-card primaries for specialty-box products."""
from __future__ import annotations

from io import BytesIO
from pathlib import Path
import urllib.request

from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / "public" / "images" / "products" / "boxes" / "specialty-boxes"
TW, TH = 1200, 600

W = {
    "chineseGable": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Chinese_Gift_Box_%282542216189%29.jpg/1280px-Chinese_Gift_Box_%282542216189%29.jpg",
}


def px(pid: int) -> str:
    return f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=2400"


PRIMARIES: dict[str, tuple[str, float, float]] = {
    "specialty-pillow": (px(7262734), 0.5, 0.86),
    "specialty-gable": (W["chineseGable"], 0.36, 0.42),
    "hexagon-box": (px(4397912), 0.52, 0.42),
    "round-box": (px(30796343), 0.52, 0.46),
    "tube-box": (px(30796343), 0.22, 0.5),
    "pyramid-box": (px(1661965), 0.44, 0.46),
    "specialty-custom-shape": (px(10445972), 0.58, 0.44),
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