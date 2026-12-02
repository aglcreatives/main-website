const subcategoryBase = '/images/products/retail-ecommerce-supplies/subcategories';
const productBase = '/images/products/retail-ecommerce-supplies/products';

export const retailSubcategoryPrimary = (categorySlug: string, subcategorySlug: string) =>
  `${subcategoryBase}/${categorySlug}/${subcategorySlug}/01-primary.jpg`;

export const retailProductPrimary = (productSlug: string) =>
  `${productBase}/${productSlug}/01-primary.jpg`;

export const retailListingCardImage = (
  kind: 'subcategory' | 'product',
  storageKey: string,
): string =>
  kind === 'subcategory'
    ? `${subcategoryBase}/${storageKey}/01-primary.jpg`
    : `${productBase}/${storageKey}/01-primary.jpg`;