#!/usr/bin/env python3
"""Generate 01-primary.jpg for all retail/e-commerce subcategory + product listing cards."""
from __future__ import annotations

import hashlib
import json
from io import BytesIO
from pathlib import Path
import urllib.request

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = Path(__file__).resolve().parent / "retail-ecommerce-manifest.json"
PUBLIC = ROOT / "public" / "images" / "products" / "retail-ecommerce-supplies"
TW, TH = 1200, 600


def px(pid: int) -> str:
    return f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=2400"


# (pexels_id, base_fx, base_fy)
THEME: dict[str, tuple[int, float, float]] = {
    "mailer": (6169020, 0.52, 0.45),
    "shipping_box": (12354555, 0.5, 0.45),
    "corrugated": (4464817, 0.5, 0.42),
    "heavy_duty": (15086618, 0.52, 0.48),
    "folding_carton": (4464887, 0.5, 0.5),
    "rigid_box": (5872188, 0.5, 0.5),
    "window_box": (4397912, 0.55, 0.38),
    "display_product": (8764356, 0.5, 0.46),
    "subscription_box": (9594419, 0.58, 0.5),
    "poly_mailer": (5883623, 0.62, 0.54),
    "bubble_mailer": (6159689, 0.48, 0.46),
    "padded_mailer": (5883623, 0.5, 0.45),
    "kraft_envelope": (5883623, 0.38, 0.48),
    "courier_bag": (5883623, 0.5, 0.42),
    "security_bag": (6667691, 0.5, 0.44),
    "mailing_tube": (30796343, 0.22, 0.5),
    "document_pouch": (6348093, 0.55, 0.46),
    "bubble_wrap": (6159689, 0.5, 0.5),
    "foam_pack": (7262734, 0.5, 0.55),
    "kraft_paper": (10445972, 0.5, 0.44),
    "crinkle_void": (10445972, 0.42, 0.46),
    "honeycomb_paper": (10445972, 0.58, 0.42),
    "void_peanuts": (10445972, 0.48, 0.5),
    "corner_protector": (1561145, 0.22, 0.38),
    "insert_divider": (10445972, 0.55, 0.45),
    "tape_carton": (12354555, 0.48, 0.38),
    "shipping_label": (7857539, 0.48, 0.44),
    "barcode_label": (7857539, 0.55, 0.5),
    "handling_label": (40137050, 0.62, 0.5),
    "tamper_label": (6667691, 0.5, 0.44),
    "paper_bag": (3080665, 0.5, 0.45),
    "plastic_shopping_bag": (3080665, 0.42, 0.48),
    "reusable_bag": (3080665, 0.58, 0.42),
    "gift_bag": (7940646, 0.5, 0.44),
    "pouch": (8821935, 0.5, 0.48),
    "sleeve_pack": (8821935, 0.58, 0.46),
    "gift_wrap": (7940646, 0.5, 0.44),
    "tissue_paper": (7940646, 0.62, 0.48),
    "ribbon_decor": (7940646, 0.45, 0.42),
    "stretch_film": (15763942, 0.5, 0.38),
    "shelf_display": (10558189, 0.5, 0.45),
    "pop_display": (8764356, 0.5, 0.46),
    "floor_display": (12354555, 0.5, 0.22),
    "pegboard": (10558189, 0.62, 0.48),
    "standee": (8764356, 0.48, 0.5),
    "hang_tag": (9594090, 0.55, 0.48),
    "price_tag": (9594090, 0.48, 0.5),
    "insert_card": (9594419, 0.45, 0.48),
    "promo_flyer": (9594419, 0.52, 0.5),
    "garment_poly": (34590180, 0.5, 0.35),
    "drawstring_bag": (7940646, 0.55, 0.44),
    "food_box": (4061560, 0.52, 0.44),
    "bakery_box": (13126952, 0.52, 0.4),
    "takeaway_food": (8212078, 0.5, 0.38),
    "warehouse_ops": (1267329, 0.55, 0.42),
    "pallet_ops": (1267329, 0.48, 0.38),
    "qr_label": (7289721, 0.52, 0.46),
    "default_ecom_box": (6169020, 0.38, 0.72),
    "default_shipping": (5883623, 0.62, 0.54),
    "default_protective": (6159689, 0.5, 0.5),
    "default_void": (10445972, 0.52, 0.44),
    "default_tape": (12354555, 0.48, 0.38),
    "default_label": (7857539, 0.48, 0.44),
    "default_bags": (3080665, 0.5, 0.45),
    "default_retail_pkg": (9594419, 0.58, 0.5),
    "default_display": (10558189, 0.5, 0.45),
    "default_tags": (9594090, 0.55, 0.48),
    "default_inserts": (6348093, 0.52, 0.46),
    "default_poly": (34590180, 0.5, 0.35),
    "default_wrap": (7940646, 0.5, 0.44),
    "default_fulfillment": (1267329, 0.55, 0.42),
}


def pick_theme(title: str, subcategory: str, category_slug: str) -> str:
    t = title.lower()
    s = subcategory.lower()

    if any(k in t for k in ("thank you", "care card", "care instruction", "product information card")):
        return "insert_card"
    if any(k in t for k in ("coupon", "discount card", "loyalty", "referral", "brand card", "story card")):
        return "promo_flyer"
    if any(k in t for k in ("catalog", "flyer", "promotional insert")):
        return "promo_flyer"
    if "hang tag" in t or "swing" in t or s.endswith("hang tags"):
        return "hang_tag"
    if "price tag" in t or "sale tag" in t or "discount tag" in t:
        return "price_tag"

    if any(k in t for k in ("counter display", "floor display", "pop display", "pdq", "display tray")):
        return "pop_display"
    if any(k in t for k in ("shelf-ready", "shelf display", "shelf tray", "shelf divider")):
        return "shelf_display"
    if any(k in t for k in ("hanging box", "hanging card", "pegboard")):
        return "pegboard"
    if any(k in t for k in ("standee", "floor stand", "promotional display", "counter display")):
        return "standee"

    if any(k in t for k in ("wrapping paper", "kraft wrapping", "printed wrapping")):
        return "gift_wrap"
    if "tissue" in t:
        return "tissue_paper"
    if any(k in t for k in ("ribbon", "twine", "raffia", "decorative string")):
        return "ribbon_decor"
    if any(k in t for k in ("stretch film", "shrink film", "pallet wrap")):
        return "stretch_film"
    if "bubble wrap" in t and category_slug in ("wrapping-supplies", "fulfillment-and-warehouse-supplies"):
        return "bubble_wrap"

    if any(k in t for k in ("garment poly", "shirt bag", "clothing bag", "suit bag", "clear poly", "self-seal poly", "resealable poly", "hang-hole poly")):
        return "garment_poly"
    if any(k in t for k in ("dust bag", "drawstring", "zip bag", "reusable garment")):
        return "drawstring_bag"

    if any(k in t for k in ("kraft paper bag", "paper shopping", "luxury paper bag", "white paper bag")):
        return "paper_bag"
    if any(k in t for k in ("t-shirt bag", "die-cut handle", "soft loop", "retail poly bag")):
        return "plastic_shopping_bag"
    if any(k in t for k in ("non-woven", "cotton bag", "jute bag", "reusable shopping")):
        return "reusable_bag"
    if any(k in t for k in ("bottle bag", "gift bag", "garment bag", "takeaway bag")) and "retail" in category_slug or category_slug == "retail-bags":
        if "gift" in t:
            return "gift_bag"
        return "paper_bag"

    if any(k in t for k in ("fragile", "this side up", "handle with care", "do not bend")):
        return "handling_label"
    if any(k in t for k in ("tamper-evident label", "void label", "security seal")):
        return "tamper_label"
    if any(k in t for k in ("upc", "ean", "sku label", "qr code label", "barcode")):
        return "barcode_label"
    if any(k in t for k in ("address label", "courier label", "shipping label", "pallet label", "bin label", "shelf label", "inventory")):
        return "shipping_label"
    if any(k in t for k in ("brand label", "product label", "information label")):
        return "barcode_label"

    if any(k in t for k in ("bopp tape", "kraft tape", "pvc tape", "packing tape", "carton sealing", "printed tape", "logo tape", "warning tape", "water-activated", "masking tape", "filament tape", "double-sided tape")):
        return "tape_carton"

    if any(k in t for k in ("corner protector", "edge guard", "foam corner")):
        return "corner_protector"
    if any(k in t for k in ("cardboard insert", "corrugated insert", "foam insert", "molded pulp", "die-cut insert")):
        return "insert_divider"
    if "foam" in t and category_slug == "protective-packaging":
        return "foam_pack"
    if any(k in t for k in ("bubble pouch", "bubble bag", "bubble sheet")):
        return "bubble_wrap"
    if "bubble wrap" in t:
        return "bubble_wrap"
    if any(k in t for k in ("air pillow", "air bubble", "air cushion")):
        return "void_peanuts"
    if any(k in t for k in ("packing peanut", "foam peanut")):
        return "void_peanuts"
    if any(k in t for k in ("honeycomb", "shredded paper", "crinkle paper", "kraft fill")):
        return "crinkle_void"
    if any(k in t for k in ("kraft paper", "paper cushion", "paper void")):
        return "kraft_paper"

    if any(k in t for k in ("mailing tube", "poster tube", "square mailing", "triangular mailing")):
        return "mailing_tube"
    if any(k in t for k in ("packing list pouch", "document pouch", "invoice pouch", "adhesive document")):
        return "document_pouch"
    if "poly mailer" in t or "poly shipping" in t:
        return "poly_mailer"
    if "bubble mailer" in t:
        return "bubble_mailer"
    if "padded mailer" in t:
        return "padded_mailer"
    if any(k in t for k in ("paper mailer", "kraft mailer", "bookfold mailer")):
        return "kraft_envelope"
    if any(k in t for k in ("courier bag", "document bag")):
        return "courier_bag"
    if any(k in t for k in ("tamper-evident bag", "security bag")):
        return "security_bag"

    if any(k in t for k in ("roll-end", "self-locking mailer", "die-cut mailer", "book-style mailer", "subscription mailer", "apparel mailer")):
        return "mailer"
    if "mailer" in t:
        return "mailer"
    if any(k in t for k in ("heavy-duty shipping", "corrugated shipping")):
        return "heavy_duty"
    if any(k in t for k in ("regular shipping", "small shipping", "large shipping", "shipping box")):
        return "shipping_box"
    if "folding carton" in t:
        return "folding_carton"
    if "rigid" in t and "box" in t:
        return "rigid_box"
    if "window" in t:
        return "window_box"
    if "display product" in t or "display box" in t:
        return "display_product"
    if any(k in t for k in ("subscription box", "gift shipping", "book shipping", "long product")):
        return "subscription_box"

    if any(k in t for k in ("bakery box", "cake")):
        return "bakery_box"
    if any(k in t for k in ("food box", "takeaway box", "food bag", "food pouch")):
        return "takeaway_food"
    if any(k in t for k in ("pouch", "sleeve")) and category_slug == "retail-packaging":
        return "pouch"
    if any(k in t for k in ("gift box", "gift wrap", "gift tag")):
        return "gift_wrap"
    if any(k in t for k in ("garment box", "apparel mailer", "clothing tag")):
        return "garment_poly"

    if any(k in t for k in ("pallet cover", "edge protector", "strapping", "pallet label")):
        return "pallet_ops"
    if any(k in t for k in ("forklift", "warehouse", "void fill", "packing paper")) and category_slug == "fulfillment-and-warehouse-supplies":
        return "warehouse_ops"

    defaults = {
        "e-commerce-boxes": "default_ecom_box",
        "shipping-and-mailing-supplies": "default_shipping",
        "protective-packaging": "default_protective",
        "void-fill-and-cushioning": "default_void",
        "packaging-tapes": "default_tape",
        "packaging-labels-and-stickers": "default_label",
        "retail-bags": "default_bags",
        "retail-packaging": "default_retail_pkg",
        "retail-display-and-merchandising": "default_display",
        "retail-tags-and-cards": "default_tags",
        "e-commerce-inserts-and-marketing": "default_inserts",
        "poly-bags-and-garment-packaging": "default_poly",
        "wrapping-supplies": "default_wrap",
        "fulfillment-and-warehouse-supplies": "default_fulfillment",
    }
    return defaults.get(category_slug, "default_ecom_box")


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
    failed: list[str] = []

    for entry in data["entries"]:
        theme_key = pick_theme(
            entry["title"], entry["subcategoryTitle"], entry["categorySlug"]
        )
        if theme_key not in THEME:
            failed.append(f"{entry['slug']}: missing theme {theme_key}")
            theme_key = "default_ecom_box"
        pid, fx, fy = THEME[theme_key]
        fx, fy = focus_jitter(entry["storageKey"], fx, fy)
        stats[theme_key] = stats.get(theme_key, 0) + 1

        kind = entry["kind"]
        if kind == "subcategory":
            dest = PUBLIC / "subcategories" / entry["storageKey"] / "01-primary.jpg"
        else:
            dest = PUBLIC / "products" / entry["storageKey"] / "01-primary.jpg"

        dest.parent.mkdir(parents=True, exist_ok=True)
        try:
            if pid not in cache:
                url = px(pid)
                req = urllib.request.Request(url, headers=headers)
                cache[pid] = urllib.request.urlopen(req, timeout=90).read()
            out = cover_crop(Image.open(BytesIO(cache[pid])).convert("RGB"), fx, fy)
            out.save(dest, "JPEG", quality=87, optimize=True)
        except Exception as exc:  # noqa: BLE001
            failed.append(f"{entry['slug']}: {exc}")

    print("Wrote", len(data["entries"]), "primaries")
    print("Themes:", dict(sorted(stats.items(), key=lambda x: -x[1])))
    if failed:
        print("Failures:", len(failed))
        for line in failed[:20]:
            print(" ", line)


if __name__ == "__main__":
    main()