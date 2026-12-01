#!/usr/bin/env python3
"""Download & crop listing-card primaries for folding-carton products (cardboard only)."""
from __future__ import annotations

from io import BytesIO
from pathlib import Path
import urllib.request

from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / "public" / "images" / "products" / "boxes" / "folding-cartons"
TW, TH = 1200, 600

W = {
    "buchClosed": "https://upload.wikimedia.org/wikipedia/commons/1/18/Buchverpackung_geschlossen.jpg",
    "buchFlat": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Buchverpackung_flachliegend.jpg",
    "brownGift": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Brown_gift_box_with_red_ribbon_and_bow.jpg",
}


def px(pid: int) -> str:
    return f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=2400"


# slug -> (url, focus_x, focus_y) for cover crop to 2:1
PRIMARIES: dict[str, tuple[str, float, float]] = {
    "straight-tuck-end-box": (px(4464887), 0.5, 0.5),
    "reverse-tuck-end-box": (px(5872188), 0.48, 0.52),
    "auto-lock-bottom-box": (px(4397912), 0.5, 0.42),
    "snap-lock-bottom-box": (px(10445972), 0.38, 0.45),
    "seal-end-box": (W["buchClosed"], 0.5, 0.5),
    "four-corner-box": (px(10445972), 0.72, 0.55),
    "six-corner-box": (px(17260157), 0.5, 0.35),
    "folding-carton-tray": (px(4464817), 0.5, 0.55),
    "folding-carton-sleeve": (W["buchFlat"], 0.5, 0.5),
    "pillow-box": (W["brownGift"], 0.5, 0.45),
    "window-box": (px(4397912), 0.55, 0.38),
    "carrier-box": (px(1561145), 0.5, 0.5),
    "display-carton": (px(17260157), 0.5, 0.62),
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