# Labels & Stickers — child route card images

**Scope:** All routes under `/products/labels-stickers/*` except the top-level parent grid (12 categories — see `categories/IMAGE_CREDITS.md`).

## Assets

| Level | Count | Path pattern |
|-------|------:|--------------|
| Subcategory cards | 55 | `subcategories/<category-slug>/<subcategory-slug>/01-primary.jpg` |
| Product cards | 202 | `products/<product-slug>/01-primary.jpg` |

All files are **1200 × 600 px** (2:1 cover crop).

## Regenerate

```bash
npx tsx scripts/export-labels-stickers-manifest.mjs
python3 scripts/apply-labels-stickers-all-primaries.py
```

`apply-labels-stickers-all-primaries.py` maps each title to a themed Pexels source (roll labels, die-cut sheets, bottle labels, barcodes, warning labels, tags, etc.) with per-slug crop jitter. Sources align with `categories/IMAGE_CREDITS.md` Pexels IDs.

## Accuracy limits (themed proxies)

Stock could not uniquely illustrate every SKU. These **product families** share representative photography:

- **In-mold labels** — printed plastic cup, not mold-injection IML
- **Shrink / stretch sleeves** — wrap labels on bottles, not heat-shrink film过程
- **Security / holographic** — optical / holographic texture, not custom tamper void film
- **RFID / NFC** — QR/barcode shipper proxies
- **Emboss / soft-touch** — premium wine label stand-in

Replace with AGL production photography when available.