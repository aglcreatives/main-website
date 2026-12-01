/**
 * Local category card images for /products/labels-stickers only.
 * Sources: public/images/products/labels-stickers/categories/IMAGE_CREDITS.md
 */
const base = '/images/products/labels-stickers/categories';

export const LABELS_STICKERS_CATEGORY_IMAGE = `${base}/adhesive-labels-pressure-sensitive-labels/01-primary.jpg`;

export const LABEL_CATEGORY_LIST_IMAGES: Record<string, string> = {
  'adhesive-labels-pressure-sensitive-labels': `${base}/adhesive-labels-pressure-sensitive-labels/01-primary.jpg`,
  'sticker-labels': `${base}/sticker-labels/01-primary.jpg`,
  'sleeve-labels': `${base}/sleeve-labels/01-primary.jpg`,
  'in-mold-labels': `${base}/in-mold-labels/01-primary.jpg`,
  'glue-applied-labels': `${base}/glue-applied-labels/01-primary.jpg`,
  'functional-labels': `${base}/functional-labels/01-primary.jpg`,
  'safety-and-warning-labels': `${base}/safety-and-warning-labels/01-primary.jpg`,
  'security-and-authentication-labels': `${base}/security-and-authentication-labels/01-primary.jpg`,
  'variable-and-smart-labels': `${base}/variable-and-smart-labels/01-primary.jpg`,
  'specialty-decorative-labels': `${base}/specialty-decorative-labels/01-primary.jpg`,
  tags: `${base}/tags/01-primary.jpg`,
  'application-based-labels': `${base}/application-based-labels/01-primary.jpg`,
};

export const labelCategoryListImage = (categoryId: string): string | undefined =>
  LABEL_CATEGORY_LIST_IMAGES[categoryId];