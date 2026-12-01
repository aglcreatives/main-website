#!/usr/bin/env python3
"""Generate 01-primary.jpg for all label subcategory + product listing cards."""
from __future__ import annotations

import hashlib
import json
from io import BytesIO
from pathlib import Path
import urllib.request

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = Path(__file__).resolve().parent / "labels-stickers-manifest.json"
PUBLIC = ROOT / "public" / "images" / "products" / "labels-stickers"
TW, TH = 1200, 600


def px(pid: int) -> str:
    return f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=2400"


# (pexels_id, base_fx, base_fy)
THEME: dict[str, tuple[int, float, float]] = {
    "roll": (1550336, 0.5, 0.46),
    "sheet": (7123558, 0.48, 0.42),
    "sticker_sheet": (10535623, 0.52, 0.44),
    "die_cut": (10474466, 0.5, 0.45),
    "clear_vinyl": (10535623, 0.68, 0.44),
    "vinyl_outdoor": (10474466, 0.62, 0.48),
    "paper_matte": (7123558, 0.55, 0.5),
    "kraft": (28460403, 0.5, 0.44),
    "holographic": (40500286, 0.5, 0.48),
    "foil_wine": (36935833, 0.5, 0.42),
    "sleeve_bottle": (8821935, 0.5, 0.48),
    "shrink": (15763942, 0.5, 0.38),
    "iml": (12118676, 0.5, 0.32),
    "glue_apply": (8450216, 0.55, 0.42),
    "barcode_ship": (7857539, 0.48, 0.44),
    "shipping": (6348093, 0.52, 0.46),
    "qr_smart": (7289721, 0.52, 0.46),
    "qr_jar": (12935049, 0.55, 0.4),
    "warning": (40137050, 0.62, 0.5),
    "hazmat_sign": (40137050, 0.45, 0.48),
    "tamper": (6667691, 0.5, 0.44),
    "security_holo": (40500286, 0.42, 0.5),
    "tags_hang": (9594090, 0.55, 0.48),
    "tags_retail": (9594419, 0.58, 0.5),
    "cosmetic_jar": (8450216, 0.48, 0.4),
    "food_label": (15763942, 0.48, 0.42),
    "pharma": (8450216, 0.62, 0.38),
    "industrial": (40137050, 0.7, 0.48),
    "price_retail": (7123558, 0.42, 0.46),
    "emboss_premium": (36935833, 0.58, 0.45),
    "ingredient_back": (7857539, 0.55, 0.5),
    "booklet": (9594419, 0.45, 0.48),
    "linerless": (1550336, 0.62, 0.44),
    "wrap": (8821935, 0.58, 0.46),
    "default_adhesive": (1550336, 0.5, 0.46),
    "default_sticker": (10535623, 0.5, 0.44),
    "default_sleeve": (8821935, 0.5, 0.48),
    "default_iml": (12118676, 0.5, 0.32),
    "default_glue": (8450216, 0.55, 0.42),
    "default_functional": (7857539, 0.48, 0.44),
    "default_safety": (40137050, 0.62, 0.5),
    "default_security": (40500286, 0.5, 0.48),
    "default_variable": (7289721, 0.52, 0.46),
    "default_specialty": (36935833, 0.5, 0.42),
    "default_tags": (9594090, 0.55, 0.48),
    "default_application": (9594419, 0.58, 0.5),
}


def pick_theme(title: str, subcategory: str, category_slug: str) -> str:
    t = title.lower()
    s = subcategory.lower()

    if any(k in t for k in ("rfid", "nfc")):
        return "qr_smart"
    if "qr" in t or "serialized qr" in t:
        return "qr_smart"
    if any(k in t for k in ("void", "destructible", "tamper")):
        return "tamper"
    if "hologram" in t or "holographic" in t:
        return "security_holo"
    if any(k in t for k in ("authentication", "anti-counterfeit")):
        return "security_holo"
    if "evidence" in s or "security seal" in t:
        return "tamper"
    if any(k in t for k in ("caution", "danger", "hazard", "ghs", "high voltage", "electrical")):
        return "warning"
    if "chemical" in t and category_slug == "safety-and-warning-labels":
        return "hazmat_sign"
    if any(k in t for k in ("compliance", "regulatory", "certification")):
        return "warning"
    if any(k in t for k in ("barcode", "upc", "ean", "code 128", "sku")):
        return "barcode_ship"
    if any(k in t for k in ("shipping", "courier", "logistics", "address", "pallet", "fragile", "handling")):
        return "shipping"
    if any(k in t for k in ("inventory", "warehouse", "stock", "asset")):
        return "barcode_ship"
    if any(k in t for k in ("expiry", "batch", "lot", "serialized")):
        return "barcode_ship"
    if any(k in t for k in ("instruction", "directional", "usage", "information label", "name label")):
        return "barcode_ship"
    if any(k in t for k in ("equipment", "cable", "machine", "pipe")) and "industrial" in category_slug:
        return "industrial"
    if any(k in t for k in ("hang tag", "swing tag", "tie-on", "string tag", "wire tag", "elastic tag", "luggage tag", "gift tag", "plant tag", "jewelry tag", "price hang")):
        return "tags_hang"
    if "tag" in t or s.endswith("tags"):
        return "tags_hang"
    if any(k in t for k in ("wine", "beer", "luxury", "artisan", "premium brand")):
        return "foil_wine"
    if any(k in t for k in ("gold foil", "silver foil", "colored foil", "gold metallic", "silver metallic", "chrome metallic")):
        return "foil_wine"
    if any(k in t for k in ("emboss", "deboss", "linen", "soft-touch", "texture")):
        return "emboss_premium"
    if any(k in t for k in ("glitter", "reflective", "metallic sticker", "foil sticker")):
        return "holographic"
    if "kraft" in t:
        return "kraft"
    if any(k in t for k in ("gloss vinyl", "outdoor vinyl", "matte vinyl", "clear vinyl")):
        return "vinyl_outdoor"
    if any(k in t for k in ("transparent", "clear bopp", "clear sticker")):
        return "clear_vinyl"
    if any(k in t for k in ("gloss paper", "matte paper")):
        return "paper_matte"
    if any(k in t for k in ("round sticker", "square sticker", "rectangle", "oval", "circle sticker", "custom shape sticker")):
        return "die_cut"
    if "die-cut" in t or "die cut" in t or "kiss-cut" in t or "full-cut" in t:
        return "die_cut"
    if any(k in s for k in ("roll labels",)) or "roll" in t and "label" in t:
        return "roll"
    if "sheet" in t or "a4" in t or "a3" in t or "letter sheet" in t:
        return "sheet"
    if "linerless" in t:
        return "linerless"
    if any(k in t for k in ("booklet", "fold-out", "multi-panel", "front & back", "extended content")):
        return "booklet"
    if "wrap" in t or "bopp wrap" in t:
        return "wrap"
    if any(k in t for k in ("ingredient", "regulatory label", "information label")) and "back" in s.lower():
        return "ingredient_back"
    if any(k in t for k in ("brand label", "product front", "promotional front")):
        return "food_label"
    if "shrink" in t or "shrink" in s:
        return "shrink"
    if "stretch" in t or "stretch" in s:
        return "sleeve_bottle"
    if "seamless sleeve" in t or "seamed sleeve" in t:
        return "shrink"
    if "iml" in t or "in-mold" in category_slug:
        return "iml"
    if "wet-glue" in t or "dry-gum" in t or "hot-melt" in t or "glue-applied" in category_slug:
        return "glue_apply"
    if any(k in t for k in ("cosmetic", "skincare", "makeup", "perfume", "personal care", "haircare")):
        return "cosmetic_jar"
    if any(k in t for k in ("pharmaceutical", "medicine", "prescription", "vial", "medical device")):
        return "pharma"
    if any(k in t for k in ("food label", "beverage", "bottle label", "jar label", "can label", "pouch label")):
        return "food_label"
    if any(k in t for k in ("price label", "shelf label", "promotional label", "sale label")):
        return "price_retail"

    defaults = {
        "adhesive-labels-pressure-sensitive-labels": "default_adhesive",
        "sticker-labels": "default_sticker",
        "sleeve-labels": "default_sleeve",
        "in-mold-labels": "default_iml",
        "glue-applied-labels": "default_glue",
        "functional-labels": "default_functional",
        "safety-and-warning-labels": "default_safety",
        "security-and-authentication-labels": "default_security",
        "variable-and-smart-labels": "default_variable",
        "specialty-decorative-labels": "default_specialty",
        "tags": "default_tags",
        "application-based-labels": "default_application",
    }
    return defaults.get(category_slug, "default_adhesive")


def focus_jitter(storage_key: str, fx: float, fy: float) -> tuple[float, float]:
    h = int(hashlib.md5(storage_key.encode()).hexdigest()[:8], 16)
    jx = ((h % 17) - 8) / 100
    jy = (((h >> 8) % 17) - 8) / 100
    return (
        max(0.08, min(0.92, fx + jx)),
        max(0.08, min(0.92, fy + jy)),
    )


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
    data = json.loads(MANIFEST.read_text())
    headers = {"User-Agent": "AGL-Website-Asset-Sync/1.0"}
    cache: dict[int, bytes] = {}
    stats: dict[str, int] = {}

    for entry in data["entries"]:
        theme_key = pick_theme(
            entry["title"], entry["subcategoryTitle"], entry["categorySlug"]
        )
        pid, fx, fy = THEME[theme_key]
        fx, fy = focus_jitter(entry["storageKey"], fx, fy)
        stats[theme_key] = stats.get(theme_key, 0) + 1

        kind = entry["kind"]
        if kind == "subcategory":
            dest = PUBLIC / "subcategories" / entry["storageKey"] / "01-primary.jpg"
        else:
            dest = PUBLIC / "products" / entry["storageKey"] / "01-primary.jpg"

        dest.parent.mkdir(parents=True, exist_ok=True)
        if pid not in cache:
            url = px(pid)
            req = urllib.request.Request(url, headers=headers)
            cache[pid] = urllib.request.urlopen(req, timeout=90).read()
        out = cover_crop(Image.open(BytesIO(cache[pid])).convert("RGB"), fx, fy)
        out.save(dest, "JPEG", quality=87, optimize=True)

    print("Wrote", len(data["entries"]), "primaries")
    print("Themes:", dict(sorted(stats.items(), key=lambda x: -x[1])))


if __name__ == "__main__":
    main()