/**
 * Storefront breadcrumb helpers — shared by Layout UI + JSON-LD.
 */

export type BreadcrumbCrumb = {
  name: string;
  /** Omit (or leave undefined) on the current page crumb. */
  href?: string;
};

/** Pretty labels for known path segments. */
const SEGMENT_LABELS: Record<string, string> = {
  store: "Products",
  categories: "Categories",
  collections: "Collections",
  blog: "Blog",
  inquiry: "Request a Quote",
  contact: "Contact",
  faq: "FAQ",
  privacy: "Privacy",
  terms: "Terms",
  page: "Company",
};

function humanizeSegment(segment: string): string {
  try {
    segment = decodeURIComponent(segment);
  } catch {
    /* keep raw */
  }
  return segment
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Build crumbs from a pathname. Returns [] for home (caller should hide).
 * When `currentLabel` is set, it replaces the last segment's display name
 * (use the page title for product / blog detail pages).
 */
export function buildBreadcrumbs(
  pathname: string,
  currentLabel?: string,
): BreadcrumbCrumb[] {
  const parts = pathname.replace(/\/+$/, "").split("/").filter(Boolean);
  if (parts.length === 0) return [];

  const crumbs: BreadcrumbCrumb[] = [{ name: "Home", href: "/" }];
  let acc = "";

  parts.forEach((part, index) => {
    acc += `/${part}`;
    const isLast = index === parts.length - 1;
    const mapped = SEGMENT_LABELS[part.toLowerCase()];
    const name =
      isLast && currentLabel?.trim()
        ? currentLabel.trim()
        : (mapped ?? humanizeSegment(part));
    crumbs.push(isLast ? { name } : { name, href: acc });
  });

  return crumbs;
}
