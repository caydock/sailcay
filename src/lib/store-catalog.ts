/**
 * Client/SSR helpers for the B2B product listing: filters, search & sort.
 * No price / stock concepts — B2B buyers browse by capability and request a quote.
 */

export type StoreListProduct = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  thumbnail?: string | null;
  imageUrl?: string | null;
  material: string | null;
  type: string | null;
  moq: string | null;
  leadTime: string | null;
  featured: boolean;
};

export type StoreSort = "featured" | "newest" | "title-asc";

export type StoreFilters = {
  sort: StoreSort;
  material: string | null;
  type: string | null;
  q: string;
};

export const STORE_SORT_OPTIONS: { value: StoreSort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "title-asc", label: "Name: A–Z" },
];

/**
 * Map catalog products (D1 shape) to StoreListing items.
 */
export function toStoreListItems(
  products: Array<
    Record<string, unknown> & {
      id: string;
      slug?: string;
      title: string;
      summary?: string | null;
      thumbnail?: string | null;
      images?: Array<{ url?: string } | string> | null;
      material?: string | null;
      type?: string | { value?: string } | null;
      moq?: string | null;
      leadTime?: string | null;
      featured?: number | boolean | null;
    }
  >,
): StoreListProduct[] {
  return products.map((product) => {
    const typeRaw = product.type;
    const type =
      typeof typeRaw === "string"
        ? typeRaw
        : typeRaw &&
            typeof typeRaw === "object" &&
            typeof typeRaw.value === "string"
          ? typeRaw.value
          : null;
    const firstImage = product.images?.[0];
    const imageUrl =
      firstImage == null
        ? null
        : typeof firstImage === "string"
          ? firstImage
          : (firstImage.url ?? null);
    const materialRaw = product.material;
    const material = typeof materialRaw === "string" ? materialRaw : null;

    return {
      id: product.id,
      slug: product.slug ?? product.id,
      title: product.title,
      summary: product.summary ?? "",
      thumbnail: product.thumbnail ?? null,
      imageUrl,
      material,
      type,
      moq: product.moq ?? null,
      leadTime: product.leadTime ?? null,
      featured: product.featured === 1 || product.featured === true,
    };
  });
}

export function parseStoreFilters(
  params: URLSearchParams | Record<string, string | undefined>,
): StoreFilters {
  const get = (key: string) => {
    if (params instanceof URLSearchParams) return params.get(key);
    return params[key] ?? null;
  };

  const sortRaw = get("sort") ?? "newest";
  const sort = STORE_SORT_OPTIONS.some((o) => o.value === sortRaw)
    ? (sortRaw as StoreSort)
    : "newest";

  return {
    sort,
    material: get("material")?.trim() || null,
    type: get("type")?.trim() || null,
    q: get("q")?.trim() || "",
  };
}

export function storeFiltersToSearchParams(filters: StoreFilters): URLSearchParams {
  const sp = new URLSearchParams();
  if (filters.sort !== "newest") sp.set("sort", filters.sort);
  if (filters.material) sp.set("material", filters.material);
  if (filters.type) sp.set("type", filters.type);
  if (filters.q) sp.set("q", filters.q);
  return sp;
}

export function collectFacets(products: StoreListProduct[]): {
  materials: string[];
  types: string[];
} {
  const materials = new Set<string>();
  const types = new Set<string>();
  for (const p of products) {
    if (p.material) materials.add(p.material);
    if (p.type) types.add(p.type);
  }
  return {
    materials: [...materials].sort((a, b) => a.localeCompare(b)),
    types: [...types].sort((a, b) => a.localeCompare(b)),
  };
}

export function filterAndSortProducts(
  products: StoreListProduct[],
  filters: StoreFilters,
): StoreListProduct[] {
  const q = filters.q.toLowerCase();
  let list = products.filter((p) => {
    if (filters.material && p.material !== filters.material) return false;
    if (filters.type && p.type !== filters.type) return false;
    if (q) {
      const hay = `${p.title} ${p.summary} ${p.material ?? ""} ${p.type ?? ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  switch (filters.sort) {
    case "title-asc":
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "featured":
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
    case "newest":
    default:
      list = [...list];
      break;
  }
  return list;
}

export function activeFilterCount(filters: StoreFilters): number {
  let n = 0;
  if (filters.material) n += 1;
  if (filters.type) n += 1;
  if (filters.q) n += 1;
  return n;
}
