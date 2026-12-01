#!/usr/bin/env python3
"""Download & crop listing-card primaries for /products/retail-ecommerce-supplies."""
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
    / "retail-ecommerce-supplies"
    / "categories"
)
TW, TH = 1200, 600


def px(pid: int) -> str:
    return f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=2400"


PRIMARIES: dict[str, tuple[str, float, float]] = {
    "e-commerce-boxes": (px(6169020), 0.38, 0.72),
    "shipping-and-mailing-supplies": (px(5883623), 0.62, 0.54),
    "protective-packaging": (px(6159689), 0.5, 0.5),
    "void-fill-and-cushioning": (px(10445972), 0.52, 0.44),
    "packaging-tapes": (px(12354555), 0.48, 0.38),
    "packaging-labels-and-stickers": (px(7857539), 0.48, 0.44),
    "retail-bags": (px(3080665), 0.5, 0.45),
    "retail-packaging": (px(9594419), 0.58, 0.5),
    "retail-display-and-merchandising": (px(10558189), 0.5, 0.45),
    "retail-tags-and-cards": (px(9594090), 0.55, 0.48),
    "e-commerce-inserts-and-marketing": (px(6348093), 0.52, 0.46),
    "poly-bags-and-garment-packaging": (px(34590180), 0.5, 0.35),
    "wrapping-supplies": (px(7940646), 0.5, 0.44),
    "fulfillment-and-warehouse-supplies": (px(1267329), 0.55, 0.42),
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