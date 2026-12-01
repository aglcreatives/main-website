/**
 * Remote product imagery (Pexels CDN + Wikimedia). Not stored in the repo.
 * Pexels IDs are title-checked on pexels.com before assignment — no blind ID reuse.
 */
const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1200&fit=crop`;

export const BOX_REMOTE_IMAGE_URLS: Record<string, readonly string[]> = {
  // Rigid box card images: public/images/products/boxes/rigid-boxes/<slug>/01-primary.jpg

  // Folding carton card images are served locally under public/images/products/boxes/folding-cartons/

  // Mailer card images: public/images/products/boxes/mailer-boxes/<slug>/01-primary.jpg

  // Corrugated card images: public/images/products/boxes/corrugated-boxes/<slug>/01-primary.jpg
};

export const boxImageUrlsForSlug = (slug: string): string[] | undefined =>
  BOX_REMOTE_IMAGE_URLS[slug] ? [...BOX_REMOTE_IMAGE_URLS[slug]] : undefined;