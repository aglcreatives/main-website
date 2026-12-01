import { BOX_REMOTE_IMAGE_URLS, boxImageUrlsForSlug } from './boxRemoteImages';

const galleryLocal = (category: string, slug: string) =>
  [1, 2, 3, 4, 5].map((n) =>
    n === 1
      ? `/images/products/boxes/${category}/${slug}/01-primary.jpg`
      : `/images/products/boxes/${category}/${slug}/0${n}.jpg`,
  );

const slugs = (
  category: string,
  list: readonly string[],
): Record<string, string[]> =>
  Object.fromEntries(
    list.map((slug) => [
      slug,
      boxImageUrlsForSlug(slug) ?? galleryLocal(category, slug),
    ]),
  );

const RIGID_SLUGS = [
  'two-piece-rigid-box',
  'magnetic-closure',
  'hinged-lid',
  'book-style-rigid-box',
  'drawer-style-rigid-box',
  'shoulder-neck-rigid-box',
  'collapsible-rigid-box',
  'clamshell-rigid-box',
  'rigid-telescope',
  'rigid-custom-shape',
] as const;

const FOLDING_SLUGS = [
  'straight-tuck-end-box',
  'reverse-tuck-end-box',
  'auto-lock-bottom-box',
  'snap-lock-bottom-box',
  'seal-end-box',
  'four-corner-box',
  'six-corner-box',
  'folding-carton-tray',
  'folding-carton-sleeve',
  'pillow-box',
  'window-box',
  'carrier-box',
  'display-carton',
] as const;

const MAILER_SLUGS = [
  'roll-end-tuck-top',
  'roll-end-front-tuck',
  'self-locking-mailer',
  'mailer-die-cut',
  'corrugated-mailer-box',
  'rigid-mailer',
] as const;

const FOOD_TAKEAWAY_SLUGS = [
  'pizza-box',
  'burger-box',
  'bakery-box',
  'cake-box',
  'cupcake-box',
  'noodle-box',
  'food-gable-box',
  'food-tray',
] as const;

const DISPLAY_SLUGS = [
  'counter-display',
  'floor-display',
  'pop-display',
  'pdq-display',
  'display-tray',
  'shelf-ready',
] as const;

const SPECIALTY_SLUGS = [
  'specialty-pillow',
  'specialty-gable',
  'hexagon-box',
  'round-box',
  'tube-box',
  'pyramid-box',
  'specialty-custom-shape',
] as const;

const CORRUGATED_SLUGS = [
  'regular-slotted-container',
  'half-slotted-container',
  'full-overlap-container',
  'full-flap-box',
  'one-piece-folder',
  'corrugated-mailer',
  'corrugated-telescope',
  'corrugated-tray',
  'corrugated-die-cut',
  'partition-box',
  'corrugated-display-box',
] as const;

export const RIGID_BOX_CATEGORY_IMAGE =
  '/images/products/boxes/rigid-boxes/two-piece-rigid-box/01-primary.jpg';
export const FOLDING_CARTON_CATEGORY_IMAGE =
  '/images/products/boxes/folding-cartons/straight-tuck-end-box/01-primary.jpg';
export const MAILER_BOX_CATEGORY_IMAGE =
  '/images/products/boxes/mailer-boxes/roll-end-tuck-top/01-primary.jpg';
export const CORRUGATED_BOX_CATEGORY_IMAGE =
  '/images/products/boxes/corrugated-boxes/regular-slotted-container/01-primary.jpg';
export const SPECIALTY_BOX_CATEGORY_IMAGE =
  '/images/products/boxes/specialty-boxes/round-box/01-primary.jpg';
export const DISPLAY_BOX_CATEGORY_IMAGE =
  '/images/products/boxes/display-boxes/counter-display/01-primary.jpg';
export const FOOD_TAKEAWAY_BOX_CATEGORY_IMAGE =
  '/images/products/boxes/food-takeaway-boxes/pizza-box/01-primary.jpg';

export const RIGID_BOX_IMAGE_PATHS = slugs('rigid-boxes', RIGID_SLUGS);
export const FOLDING_CARTON_IMAGE_PATHS = slugs('folding-cartons', FOLDING_SLUGS);
export const MAILER_BOX_IMAGE_PATHS = slugs('mailer-boxes', MAILER_SLUGS);
export const CORRUGATED_BOX_IMAGE_PATHS = slugs('corrugated-boxes', CORRUGATED_SLUGS);
export const SPECIALTY_BOX_IMAGE_PATHS = slugs('specialty-boxes', SPECIALTY_SLUGS);
export const DISPLAY_BOX_IMAGE_PATHS = slugs('display-boxes', DISPLAY_SLUGS);
export const FOOD_TAKEAWAY_BOX_IMAGE_PATHS = slugs(
  'food-takeaway-boxes',
  FOOD_TAKEAWAY_SLUGS,
);

export const ALL_ENRICHED_BOX_IMAGE_PATHS: Record<string, string[]> = {
  ...RIGID_BOX_IMAGE_PATHS,
  ...FOLDING_CARTON_IMAGE_PATHS,
  ...MAILER_BOX_IMAGE_PATHS,
  ...CORRUGATED_BOX_IMAGE_PATHS,
  ...SPECIALTY_BOX_IMAGE_PATHS,
  ...DISPLAY_BOX_IMAGE_PATHS,
  ...FOOD_TAKEAWAY_BOX_IMAGE_PATHS,
};