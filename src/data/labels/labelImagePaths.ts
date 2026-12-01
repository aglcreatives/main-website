const subcategoryBase = '/images/products/labels-stickers/subcategories';
const productBase = '/images/products/labels-stickers/products';

export const labelSubcategoryPrimary = (categorySlug: string, subcategorySlug: string) =>
  `${subcategoryBase}/${categorySlug}/${subcategorySlug}/01-primary.jpg`;

export const labelProductPrimary = (productSlug: string) =>
  `${productBase}/${productSlug}/01-primary.jpg`;

/** Listing card image for any subcategory/product node under Labels & Stickers. */
export const labelListingCardImage = (
  kind: 'subcategory' | 'product',
  storageKey: string,
): string =>
  kind === 'subcategory'
    ? `${subcategoryBase}/${storageKey}/01-primary.jpg`
    : `${productBase}/${storageKey}/01-primary.jpg`;