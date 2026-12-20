/**
 * Category tree helpers (pure functions, no database).
 */
export type CategoryRow = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  parentId: string | null;
  position: number;
  createdAt: number;
  updatedAt: number;
};

/** BFS: root id + every descendant id. */
export function collectCategorySubtreeIds(
  all: { id: string; parentId: string | null }[],
  rootId: string,
): string[] {
  const byParent = new Map<string, string[]>();
  for (const row of all) {
    if (!row.parentId) continue;
    const list = byParent.get(row.parentId) ?? [];
    list.push(row.id);
    byParent.set(row.parentId, list);
  }
  const out: string[] = [];
  const queue = [rootId];
  const seen = new Set<string>();
  while (queue.length) {
    const id = queue.shift()!;
    if (seen.has(id)) continue;
    seen.add(id);
    out.push(id);
    for (const childId of byParent.get(id) ?? []) queue.push(childId);
  }
  return out;
}

/** Ancestors from the root down to (not including) `categoryId`. */
export function categoryAncestorChain(
  all: { id: string; parentId: string | null; title: string; slug: string }[],
  categoryId: string,
): { title: string; slug: string }[] {
  const byId = new Map(all.map((c) => [c.id, c]));
  const cat = byId.get(categoryId);
  const chain: { title: string; slug: string }[] = [];
  let cur = cat?.parentId ? byId.get(cat.parentId) : undefined;
  const seen = new Set<string>();
  while (cur && !seen.has(cur.id)) {
    seen.add(cur.id);
    chain.unshift({ title: cur.title, slug: cur.slug });
    cur = cur.parentId ? byId.get(cur.parentId) : undefined;
  }
  return chain;
}
