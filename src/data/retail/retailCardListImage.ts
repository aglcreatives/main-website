import type { CatalogNode } from '../catalog';
import { retailCategoryListImage } from './retailCategoryImages';
import { retailProductPrimary, retailSubcategoryPrimary } from './retailImagePaths';

/** Resolve listing-card image for nodes under `/products/retail-ecommerce-supplies/*` (not the parent grid). */
export const retailCardListImage = (
  child: CatalogNode,
  ancestors: CatalogNode[],
): string | undefined => {
  const retailIdx = ancestors.findIndex((a) => a.slug === 'retail-ecommerce-supplies');
  if (retailIdx < 0) return undefined;

  if (child.slug.startsWith('retail-ecommerce-supplies-')) {
    return retailProductPrimary(child.slug);
  }

  const depth = ancestors.length - retailIdx - 1;
  if (depth === 0) {
    return retailCategoryListImage(child.slug);
  }
  if (depth === 1) {
    const categorySlug = ancestors[ancestors.length - 1]?.slug;
    if (!categorySlug) return undefined;
    return retailSubcategoryPrimary(categorySlug, child.slug);
  }

  return undefined;
};

export const isRetailEcommerceBranch = (ancestors: CatalogNode[]) =>
  ancestors.some((a) => a.slug === 'retail-ecommerce-supplies');