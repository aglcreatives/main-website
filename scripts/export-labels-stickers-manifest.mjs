#!/usr/bin/env node
/** Emit manifest for label/sticker card primary image generation. */
import { writeFileSync } from 'node:fs';
import { LABELS_STICKERS_DEFINITIONS } from '../src/data/catalog.ts';

const entries = [];

for (const category of LABELS_STICKERS_DEFINITIONS) {
  for (const subcategory of category.subcategories) {
    entries.push({
      kind: 'subcategory',
      slug: subcategory.slug,
      storageKey: `${category.slug}/${subcategory.slug}`,
      title: subcategory.title,
      categoryTitle: category.title,
      categorySlug: category.slug,
      subcategoryTitle: subcategory.title,
    });
    for (const product of subcategory.products) {
      entries.push({
        kind: 'product',
        slug: product.slug,
        storageKey: product.slug,
        title: product.title,
        categoryTitle: category.title,
        categorySlug: category.slug,
        subcategoryTitle: subcategory.title,
      });
    }
  }
}

const out = {
  generatedAt: new Date().toISOString(),
  counts: {
    subcategories: entries.filter((e) => e.kind === 'subcategory').length,
    products: entries.filter((e) => e.kind === 'product').length,
  },
  entries,
};

writeFileSync(
  new URL('./labels-stickers-manifest.json', import.meta.url),
  JSON.stringify(out, null, 2),
);
console.log('Wrote', entries.length, 'entries');