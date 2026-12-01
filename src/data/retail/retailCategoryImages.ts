/**
 * Local category card images for /products/retail-ecommerce-supplies only.
 * Sources: public/images/products/retail-ecommerce-supplies/categories/IMAGE_CREDITS.md
 */
const base = '/images/products/retail-ecommerce-supplies/categories';

export const RETAIL_ECOMMERCE_CATEGORY_IMAGE = `${base}/e-commerce-boxes/01-primary.jpg`;

export const RETAIL_CATEGORY_LIST_IMAGES: Record<string, string> = {
  'e-commerce-boxes': `${base}/e-commerce-boxes/01-primary.jpg`,
  'shipping-and-mailing-supplies': `${base}/shipping-and-mailing-supplies/01-primary.jpg`,
  'protective-packaging': `${base}/protective-packaging/01-primary.jpg`,
  'void-fill-and-cushioning': `${base}/void-fill-and-cushioning/01-primary.jpg`,
  'packaging-tapes': `${base}/packaging-tapes/01-primary.jpg`,
  'packaging-labels-and-stickers': `${base}/packaging-labels-and-stickers/01-primary.jpg`,
  'retail-bags': `${base}/retail-bags/01-primary.jpg`,
  'retail-packaging': `${base}/retail-packaging/01-primary.jpg`,
  'retail-display-and-merchandising': `${base}/retail-display-and-merchandising/01-primary.jpg`,
  'retail-tags-and-cards': `${base}/retail-tags-and-cards/01-primary.jpg`,
  'e-commerce-inserts-and-marketing': `${base}/e-commerce-inserts-and-marketing/01-primary.jpg`,
  'poly-bags-and-garment-packaging': `${base}/poly-bags-and-garment-packaging/01-primary.jpg`,
  'wrapping-supplies': `${base}/wrapping-supplies/01-primary.jpg`,
  'fulfillment-and-warehouse-supplies': `${base}/fulfillment-and-warehouse-supplies/01-primary.jpg`,
};

export const retailCategoryListImage = (categoryId: string): string | undefined =>
  RETAIL_CATEGORY_LIST_IMAGES[categoryId];