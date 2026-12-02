# Retail & E-Commerce child routes (`/products/retail-ecommerce-supplies/*`)

Subcategory and product listing cards use **1200 × 600 px** `01-primary.jpg` assets.

| Scope | Count | Path pattern |
|-------|------:|--------------|
| Subcategory cards | 56 | `subcategories/<category>/<subcategory>/01-primary.jpg` |
| Product cards | 223 | `products/<full-product-slug>/01-primary.jpg` |

Sources are **Pexels** (free license); theme → photo mapping is in `scripts/apply-retail-ecommerce-all-primaries.py`. Parent **14 category** cards are unchanged (`categories/` — see `categories/IMAGE_CREDITS.md`).

Regenerate manifest and assets:

```bash
npx tsx scripts/export-retail-ecommerce-manifest.mjs
python3 scripts/apply-retail-ecommerce-all-primaries.py
```

**Proxies:** Many SKUs share themed stock photos (e.g. all carton tapes use taped-carton imagery; specialty mailers may not match exact box style). No dedicated stock was found for some niche items (e.g. true packing-peanut macro, dedicated tape-roll hero).