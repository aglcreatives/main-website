import type { CatalogNode } from '../catalog';
import { labelCategoryListImage } from './labelCategoryImages';
import { labelProductPrimary, labelSubcategoryPrimary } from './labelImagePaths';

/** Resolve listing-card image for nodes under `/products/labels-stickers/*`. */
export const labelCardListImage = (
  child: CatalogNode,
  ancestors: CatalogNode[],
): string | undefined => {
  const labelsIdx = ancestors.findIndex((a) => a.slug === 'labels-stickers');
  if (labelsIdx < 0) return undefined;

  if (child.slug.startsWith('labels-stickers-')) {
    return labelProductPrimary(child.slug);
  }

  const depth = ancestors.length - labelsIdx - 1;
  if (depth === 0) {
    return labelCategoryListImage(child.slug);
  }
  if (depth === 1) {
    const categorySlug = ancestors[ancestors.length - 1]?.slug;
    if (!categorySlug) return undefined;
    return labelSubcategoryPrimary(categorySlug, child.slug);
  }

  return undefined;
};

export const isLabelsStickersBranch = (ancestors: CatalogNode[]) =>
  ancestors.some((a) => a.slug === 'labels-stickers');