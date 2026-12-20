/**
 * Static demo content store for the open-source frontend-only edition.
 * Data is read from src/data/demo-content.json at build time — no database,
 * Worker, API or admin backend is required.
 */
import content from "../data/demo-content.json";
import { parseProductMedia } from "./product-media";
import { collectCategorySubtreeIds } from "./categories";

export type ProductSpec = { label: string; value: string };

function parseSpecs(json: string | null | undefined): ProductSpec[] {
  try {
    const raw = JSON.parse(json || "[]") as unknown;
    if (!Array.isArray(raw)) return [];
    return raw
      .map((item) => {
        if (!item || typeof item !== "object") return null;
        const row = item as { label?: unknown; value?: unknown };
        const label = typeof row.label === "string" ? row.label.trim() : "";
        const value = typeof row.value === "string" ? row.value.trim() : "";
        return label || value ? { label, value } : null;
      })
      .filter((x): x is ProductSpec => Boolean(x));
  } catch {
    return [];
  }
}

function parseStringArray(json: string | null | undefined): string[] {
  try {
    const raw = JSON.parse(json || "[]") as unknown;
    if (!Array.isArray(raw)) return [];
    return raw
      .map((v) => (typeof v === "string" ? v.trim() : ""))
      .filter(Boolean);
  } catch {
    return [];
  }
}

type RawProduct = (typeof content.products)[number];
type RawCollection = (typeof content.collections)[number];

function isFeatured(value: unknown): boolean {
  return value === 1 || value === true || value === "1";
}

export type ProductCategory = { id: string; title: string; slug: string };
export type ProductCollection = { id: string; title: string; slug: string };

export function serializeProductRow(
  row: RawProduct,
  joined?: {
    collection?: ProductCollection | null;
    category?: ProductCategory | null;
  },
) {
  const media = parseProductMedia(row.metadataJson);
  const featured = isFeatured(row.featured);
  return {
    ...row,
    featured: featured ? 1 : 0,
    summary: row.summary ?? "",
    specs: parseSpecs(row.specsJson),
    certifications: parseStringArray(row.certificationsJson),
    origin_country: row.originCountry,
    collection: joined?.collection ?? null,
    category: joined?.category ?? null,
    thumbnail: media.thumbnail,
    images: media.images,
    metadata: {},
  };
}

export type StoreProduct = ReturnType<typeof serializeProductRow>;

function publishedProducts(): StoreProduct[] {
  return content.products
    .filter((p) => p.status === "published")
    .sort(
      (a, b) =>
        Number(isFeatured(b.featured)) - Number(isFeatured(a.featured)) ||
        (b.createdAt ?? 0) - (a.createdAt ?? 0),
    )
    .map((row) =>
      serializeProductRow(row, {
        collection:
          content.collections.find((c) => c.id === row.collectionId) ?? null,
        category: content.categories.find((c) => c.id === row.categoryId) ?? null,
      }),
    );
}

export function listProducts(): StoreProduct[] {
  return publishedProducts();
}

export function retrieveProduct(idOrSlug: string): StoreProduct | undefined {
  return publishedProducts().find(
    (p) => p.id === idOrSlug || p.slug === idOrSlug,
  );
}

export function listCollectionsForStorefront() {
  return content.collections
    .slice()
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map((c) => ({
      ...c,
      productCount: content.products.filter(
        (p) => p.status === "published" && p.collectionId === c.id,
      ).length,
    }));
}

export function getCollectionBySlug(slug: string): RawCollection | undefined {
  return content.collections.find((c) => c.slug === slug);
}

export function listCategoriesForStorefront() {
  return content.categories
    .slice()
    .sort(
      (a, b) =>
        (a.position ?? 0) - (b.position ?? 0) ||
        (a.createdAt ?? 0) - (b.createdAt ?? 0),
    )
    .map((c) => ({ ...c }));
}

export function listRootCategoriesForStorefront() {
  const allCats = listCategoriesForStorefront();
  const published = content.products.filter((p) => p.status === "published");
  return allCats
    .filter((c) => !c.parentId)
    .map((c) => {
      const subtree = new Set(collectCategorySubtreeIds(allCats, c.id));
      const productCount = published.filter(
        (p) => p.categoryId && subtree.has(p.categoryId),
      ).length;
      return {
        id: c.id,
        title: c.title,
        slug: c.slug,
        description: c.description,
        productCount,
      };
    });
}

export function getCategoryBySlug(slug: string) {
  return content.categories.find((c) => c.slug === slug);
}

export function listPublishedProducts(opts?: {
  collectionSlug?: string;
  categorySlug?: string;
  featuredOnly?: boolean;
}) {
  let scoped = publishedProducts();
  if (opts?.collectionSlug) {
    const collection = getCollectionBySlug(opts.collectionSlug);
    if (!collection) return [];
    scoped = scoped.filter((p) => p.collectionId === collection.id);
  }
  if (opts?.categorySlug) {
    const category = getCategoryBySlug(opts.categorySlug);
    if (!category) return [];
    const ids = new Set(
      collectCategorySubtreeIds(listCategoriesForStorefront(), category.id),
    );
    scoped = scoped.filter((p) => p.categoryId && ids.has(p.categoryId));
  }
  if (opts?.featuredOnly) {
    scoped = scoped.filter((p) => p.featured === 1);
  }
  return scoped;
}

export type BlogPostRow = (typeof content.blogPosts)[number] & {
  tags: string[];
};

function parseTags(json: string | null | undefined): string[] {
  try {
    const v = JSON.parse(json || "[]") as unknown;
    return Array.isArray(v)
      ? v.filter((t): t is string => typeof t === "string" && Boolean(t.trim()))
      : [];
  } catch {
    return [];
  }
}

export function listPublishedPosts(opts: { limit?: number } = {}): BlogPostRow[] {
  return content.blogPosts
    .filter((p) => p.status === "published")
    .slice()
    .sort(
      (a, b) =>
        (b.publishedAt ?? 0) - (a.publishedAt ?? 0) ||
        (b.createdAt ?? 0) - (a.createdAt ?? 0),
    )
    .slice(0, opts.limit ?? 50)
    .map((p) => ({ ...p, tags: parseTags(p.tagsJson) }));
}

export function getPublishedBySlug(slug: string): BlogPostRow | null {
  const post = content.blogPosts.find(
    (p) => p.slug === slug && p.status === "published",
  );
  return post ? { ...post, tags: parseTags(post.tagsJson) } : null;
}

export function listPublishedFaqs() {
  return content.faqItems
    .filter((f) => f.active === 1)
    .slice()
    .sort(
      (a, b) =>
        (a.position ?? 0) - (b.position ?? 0) ||
        (a.createdAt ?? 0) - (b.createdAt ?? 0),
    );
}

export function listProductFaqs(productId: string) {
  return listPublishedFaqs().filter((f) => f.productId === productId);
}

export function listContentPages() {
  return content.contentPages;
}

export function getContentPageBySlug(slug: string) {
  return content.contentPages.find((p) => p.slug === slug);
}

export function listActiveTestimonials() {
  return content.testimonials
    .filter((t) => t.active === 1)
    .slice()
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
}
