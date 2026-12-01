# Folding carton product card images (`/products/boxes/folding-cartons`)

Listing card files use **1200 × 600 px** (2:1 cover crop). Only `01-primary.jpg` drives the category grid; `02.jpg`–`05.jpg` are PDP gallery slots.

| Product slug | `01-primary.jpg` source |
|--------------|-------------------------|
| `straight-tuck-end-box` | [Pexels 4464887](https://www.pexels.com/photo/set-of-white-carton-packages-on-marble-surface-4464887/) |
| `reverse-tuck-end-box` | [Pexels 5872188](https://www.pexels.com/photo/a-clean-white-setup-box-with-a-lid-5872188/) |
| `auto-lock-bottom-box` | [Pexels 4397912](https://www.pexels.com/photo/partially-open-presentation-box-4397912/) |
| `snap-lock-bottom-box` | [Pexels 10445972](https://www.pexels.com/photo/a-variety-of-cardboard-packaging-10445972/) |
| `seal-end-box` | [Wikimedia Buchverpackung geschlossen](https://commons.wikimedia.org/wiki/File:Buchverpackung_geschlossen.jpg) |
| `four-corner-box` | [Pexels 10445972](https://www.pexels.com/photo/a-variety-of-cardboard-packaging-10445972/) (alternate crop) |
| `six-corner-box` | [Pexels 17260157](https://www.pexels.com/photo/close-up-of-cardboard-boxes-and-lids-17260157/) |
| `folding-carton-tray` | [Pexels 4464817](https://www.pexels.com/photo/open-cardboard-box-on-white-surface-4464817/) |
| `folding-carton-sleeve` | [Wikimedia Buchverpackung flachliegend](https://commons.wikimedia.org/wiki/File:Buchverpackung_flachliegend.jpg) |
| `pillow-box` | [Wikimedia Brown gift box](https://commons.wikimedia.org/wiki/File:Brown_gift_box_with_red_ribbon_and_bow.jpg) |
| `window-box` | [Pexels 4397912](https://www.pexels.com/photo/partially-open-presentation-box-4397912/) (alternate crop) |
| `carrier-box` | [Pexels 1561145](https://www.pexels.com/photo/bottles-inside-boxes-1561145/) |
| `display-carton` | [Pexels 17260157](https://www.pexels.com/photo/close-up-of-cardboard-boxes-and-lids-17260157/) (alternate crop) |

Refresh listing cards: `python3 scripts/apply-folding-card-primaries.py`  
Full gallery sync: `node scripts/refresh-box-product-images.mjs --only=folding-cartons`

Replace with AGL photography when available.