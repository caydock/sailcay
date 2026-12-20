import { atom, computed } from "nanostores";

/**
 * Client-side inquiry list (replaces the 2C shopping cart).
 * Products are stored in localStorage; the server validates product IDs and
 * snapshots titles from D1 when the inquiry is submitted.
 */
export type InquiryItem = {
  productId: string;
  slug: string;
  title: string;
  thumbnail?: string | null;
  quantity: string;
  note: string;
};

const STORAGE_KEY = "sailcay_inquiry_v1";

export const $inquiryItems = atom<InquiryItem[]>([]);
export const $isInquirySidebarOpen = atom(false);
export const $inquiryCount = computed($inquiryItems, (items) => items.length);

let initialized = false;

function sanitize(raw: unknown): InquiryItem[] {
  if (!Array.isArray(raw)) return [];
  const out: InquiryItem[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const r = item as Record<string, unknown>;
    const productId = typeof r.productId === "string" ? r.productId : "";
    if (!productId || seen.has(productId)) continue;
    seen.add(productId);
    out.push({
      productId,
      slug: typeof r.slug === "string" ? r.slug : productId,
      title: typeof r.title === "string" ? r.title : "Product",
      thumbnail: typeof r.thumbnail === "string" ? r.thumbnail : null,
      quantity: typeof r.quantity === "string" ? r.quantity.slice(0, 60) : "",
      note: typeof r.note === "string" ? r.note.slice(0, 500) : "",
    });
  }
  return out.slice(0, 50);
}

export function initInquiry() {
  if (typeof window === "undefined" || initialized) return;
  initialized = true;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) $inquiryItems.set(sanitize(JSON.parse(saved)));
  } catch {
    /* ignore corrupt storage */
  }
  $inquiryItems.subscribe((items) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore quota errors */
    }
  });
}

export function addToInquiry(product: {
  id: string;
  slug: string;
  title: string;
  thumbnail?: string | null;
}) {
  const items = $inquiryItems.get();
  if (items.some((i) => i.productId === product.id)) {
    $isInquirySidebarOpen.set(true);
    return;
  }
  if (items.length >= 50) return;
  $inquiryItems.set([
    ...items,
    {
      productId: product.id,
      slug: product.slug,
      title: product.title,
      thumbnail: product.thumbnail ?? null,
      quantity: "",
      note: "",
    },
  ]);
  $isInquirySidebarOpen.set(true);
}

export function updateInquiryItem(
  productId: string,
  patch: Partial<Pick<InquiryItem, "quantity" | "note">>,
) {
  $inquiryItems.set(
    $inquiryItems.get().map((item) =>
      item.productId === productId ? { ...item, ...patch } : item,
    ),
  );
}

export function removeInquiryItem(productId: string) {
  $inquiryItems.set(
    $inquiryItems.get().filter((item) => item.productId !== productId),
  );
}

export function clearInquiry() {
  $inquiryItems.set([]);
}

export function toggleInquirySidebar() {
  $isInquirySidebarOpen.set(!$isInquirySidebarOpen.get());
}

export function closeInquirySidebar() {
  $isInquirySidebarOpen.set(false);
}
