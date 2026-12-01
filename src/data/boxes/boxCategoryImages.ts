/**
 * Local category card images for /products/boxes only (Pexels + Wikimedia CC).
 * Sources documented in public/images/products/boxes/categories/README.md
 */
export const BOX_CATEGORY_LIST_IMAGES: Record<string, string> = {
  'folding-cartons': '/images/products/boxes/categories/folding-cartons.jpg',
  'rigid-boxes': '/images/products/boxes/categories/rigid-boxes.jpg',
  'corrugated-boxes': '/images/products/boxes/categories/corrugated-boxes.jpg',
  'mailer-boxes': '/images/products/boxes/categories/mailer-boxes.jpg',
  'specialty-boxes': '/images/products/boxes/categories/specialty-boxes.jpg',
  'display-boxes': '/images/products/boxes/categories/display-boxes.jpg',
  'food-takeaway-boxes': '/images/products/boxes/categories/food-takeaway-boxes.jpg',
};

export const boxCategoryListImage = (categoryId: string): string | undefined =>
  BOX_CATEGORY_LIST_IMAGES[categoryId];