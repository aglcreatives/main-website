# Box catalogue images

Images are chosen **per product slug** (two-piece lid & base, magnetic closure, STE carton, RSC, mailer, etc.) — not from a random stock pool.

**Sources:** Pexels / Unsplash (licensed) + Wikimedia Commons (CC, folding-carton diagrams, flute reference).

**Regenerate:** `node scripts/refresh-box-product-images.mjs`  
Mappings live in that script (`REMOTE_IMAGE_SETS`).  
When Wikimedia rate-limits, re-run after a few minutes or replace slots with AGL studio photos.

**Note:** We do not hotlink random Google Image results (copyright). For pixel-perfect matches to your dielines, upload AGL photography into the matching `public/images/products/boxes/<category>/<slug>/` folder.