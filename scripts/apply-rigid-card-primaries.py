#!/usr/bin/env python3
"""Download & crop listing-card primaries for rigid-box products."""
from __future__ import annotations

from io import BytesIO
from pathlib import Path
import urllib.request

from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / "public" / "images" / "products" / "boxes" / "rigid-boxes"
TW, TH = 1200, 600

W = {
    "buchClosed": "https://upload.wikimedia.org/wikipedia/commons/1/18/Buchverpackung_geschlossen.jpg",
    "buchFlat": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Buchverpackung_flachliegend.jpg",
}


def px(pid: int) -> str:
    return f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=2400"


# slug -> (url, focus_x, focus_y)
PRIMARIES: dict[str, tuple[str, float, float]] = {
    "two-piece-rigid-box": (px(5872188), 0.5, 0.5),
    "magnetic-closure": (px(28157686), 0.48, 0.42),
    "hinged-lid": (px(16063553), 0.5, 0.45),
    "book-style-rigid-box": (W["buchClosed"], 0.5, 0.5),
    "drawer-style-rigid-box": (px(8015887), 0.5, 0.5),
    "shoulder-neck-rigid-box": (px(36459921), 0.5, 0.5),
    "collapsible-rigid-box": (W["buchFlat"], 0.5, 0.5),
    "clamshell-rigid-box": (px(30353752), 0.5, 0.45),
    "rigid-telescope": (px(17260157), 0.5, 0.38),
    "rigid-custom-shape": (px(4397912), 0.5, 0.42),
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