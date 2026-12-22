export interface SearchEntry {
  label: string;
  href: string;
  keywords: string;
}

const LEGACY_SECTIONS = new Map<string, string>([
  ["projects", "/work"],
  ["experience", "/experience"],
  ["skills", "/stack"],
  ["about", "/about"],
  ["contact", "/contact"],
]);

/** Earlier versions of the site used hashes for every view. Keeps those links working. */
export function resolveLegacyHash(hash: string, projectSlugs: readonly string[]): string | null {
  const id = hash.replace(/^#/, "");
  if (projectSlugs.includes(id)) return `/work/${id}`;
  return LEGACY_SECTIONS.get(id) ?? null;
}

export function searchEntries<T extends SearchEntry>(entries: readonly T[], query: string): T[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return entries.filter(({ label, keywords }) => {
    const text = `${label} ${keywords}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

export function getAdjacent<T extends { slug: string }>(
  items: readonly T[],
  slug: string,
): { previous: T | undefined; next: T | undefined } {
  const index = items.findIndex((item) => item.slug === slug);
  if (index < 0) return { previous: undefined, next: undefined };
  return { previous: items[index - 1], next: items[index + 1] };
}
