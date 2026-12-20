/**
 * Product images live in `products.metadata_json`:
 *   { "thumbnail": "/media/products/….jpg", "images": ["...", "..."] }
 * Uploads go to R2 via POST /api/upload and are served at GET /media/*.
 */
import { flattenImageUrls } from "./image-urls";

export type ProductMedia = {
  thumbnail: string | null;
  images: Array<{ url: string }>;
};

export function parseProductMedia(metadataJson: string | null | undefined): ProductMedia {
  try {
    const meta = JSON.parse(metadataJson || "{}") as {
      thumbnail?: string;
      images?: string[] | Array<{ url: string }>;
    };
    const flat = flattenImageUrls(meta.thumbnail, meta.images);
    const images = flat.map((url) => ({ url }));
    const thumbnail = flat[0] ?? null;
    return { thumbnail, images };
  } catch {
    return { thumbnail: null, images: [] };
  }
}
