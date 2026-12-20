/**
 * Normalize image URL lists from mixed sources (plain URL, JSON string array, etc.).
 */
export function flattenImageUrls(...sources: unknown[]): string[] {
  const urls: string[] = [];
  const seen = new Set<string>();

  function add(url: string) {
    const trimmed = url.trim();
    if (!trimmed || seen.has(trimmed)) return;
    seen.add(trimmed);
    urls.push(trimmed);
  }

  function walk(value: unknown) {
    if (value == null) return;

    if (typeof value === "string") {
      const trimmed = value.trim();
      if (!trimmed) return;
      if (trimmed.startsWith("[")) {
        try {
          const parsed = JSON.parse(trimmed) as unknown;
          if (Array.isArray(parsed)) {
            for (const item of parsed) walk(item);
            return;
          }
        } catch {
          /* treat as a single URL */
        }
      }
      add(trimmed);
      return;
    }

    if (Array.isArray(value)) {
      for (const item of value) walk(item);
      return;
    }

    if (typeof value === "object" && "url" in value) {
      walk((value as { url: unknown }).url);
    }
  }

  for (const source of sources) walk(source);
  return urls;
}
