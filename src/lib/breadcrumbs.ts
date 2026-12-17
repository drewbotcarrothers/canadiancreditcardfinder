export interface BreadcrumbItem {
    name: string;
    path: string;
}

/**
 * Builds a schema.org BreadcrumbList JSON-LD object using absolute URLs
 * resolved against Astro.site.
 */
export function buildBreadcrumbJsonLd(
    items: readonly BreadcrumbItem[],
    site: URL | undefined,
) {
    const base = site ?? new URL('https://canadiancreditcardfinder.com');
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.name,
            item: new URL(item.path, base).href,
        })),
    };
}
