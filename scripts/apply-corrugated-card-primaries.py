#!/usr/bin/env python3
"""Download & crop listing-card primaries for corrugated-box products."""
from __future__ import annotations

from io import BytesIO
from pathlib import Path
import urllib.request

from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / "public" / "images" / "products" / "boxes" / "corrugated-boxes"
TW, TH = 1200, 600

W = {
    "unassembled": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Unassembled_banker%27s_boxes.JPG",
}


def px(pid: int) -> str:
    return f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=2400"


# slug -> (url, focus_x, focus_y)
PRIMARIES: dict[str, tuple[str, float, float]] = {
    "regular-slotted-container": (px(12354555), 0.5, 0.45),
    "half-slotted-container": (px(4464817), 0.5, 0.42),
    "full-overlap-container": (px(15086618), 0.52, 0.48),
    "full-flap-box": (px(6169020), 0.38, 0.72),
    "one-piece-folder": (W["unassembled"], 0.5, 0.45),
    "corrugated-mailer": (px(6169020), 0.52, 0.18),
    "corrugated-telescope": (px(17260157), 0.48, 0.52),
    "corrugated-tray": (px(4464817), 0.5, 0.38),
    "corrugated-die-cut": (px(5883623), 0.68, 0.52),
    "partition-box": (px(1561145), 0.22, 0.38),
    "corrugated-display-box": (px(10445972), 0.55, 0.45),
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