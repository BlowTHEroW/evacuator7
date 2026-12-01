export function matchBySlug(items, slug) {
  if (!slug || !Array.isArray(items)) return null;
  return (
    items.find(
      (item) =>
        item.slug === slug ||
        item.url?.replace(/\/$/, "").endsWith(`/${slug}`) ||
        item.url?.endsWith(slug)
    ) || null
  );
}

export function activeSorted(items) {
  return (Array.isArray(items) ? items : [])
    .filter((item) => item.isActive !== false)
    .sort((a, b) => Number(a.sortOrder || 0) - Number(b.sortOrder || 0));
}
