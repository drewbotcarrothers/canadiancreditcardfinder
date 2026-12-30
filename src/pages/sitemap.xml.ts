import type { APIRoute } from 'astro';
import { getCards } from '../lib/data';
import { getGuides, guidePath } from '../lib/guides';
import { getStackPersonas, stackPath } from '../lib/stacks';
import { HUBS } from '../lib/hubs';
import { getIssuerHubSlugs } from '../lib/issuers';
import { ISSUER_CATEGORY_PAGES } from '../lib/issuerCategories';
import { isIndexableIssuer } from '../lib/issuerGuides';
import { CURATED_MATCHUPS } from '../lib/comparisons';
import { STORE_GUIDES } from '../lib/merchants';
import { LOYALTY_PROGRAMS } from '../lib/programs';
import { lastModified, latestDate, reviewSourceFile } from '../lib/contentDates';

// Per-page <lastmod> from the git history of each page's own source files. Falls back to the
// build time only when git history is unavailable (e.g. a shallow deploy clone).
const buildTime = new Date();
const dateOf = (...files: (string | null)[]) =>
    (latestDate(...files.map((file) => (file ? lastModified(file) : null))) ?? buildTime).toISOString();

export const GET: APIRoute = async ({ site }) => {
    const [cards, guides, personas] = await Promise.all([getCards(), getGuides(), Promise.resolve(getStackPersonas())]);
    const baseUrl = (site?.origin || 'https://canadiancreditcardfinder.com').replace(/\/$/, '');

    const urls = [
        { loc: `${baseUrl}/`, lastmod: buildTime.toISOString(), changefreq: 'daily', priority: '1.0' },
        { loc: `${baseUrl}/finder/`, lastmod: dateOf('src/pages/finder.astro', 'src/components/FinderContent.tsx', 'src/lib/spendCalculator.ts'), changefreq: 'weekly', priority: '0.9' },
        { loc: `${baseUrl}/compare/`, lastmod: dateOf('src/pages/compare/index.astro', 'src/lib/comparisons.ts'), changefreq: 'weekly', priority: '0.9' },
        ...CURATED_MATCHUPS.map((matchup) => ({
            loc: `${baseUrl}/compare/${matchup.slug}/`,
            lastmod: dateOf('src/lib/comparisons.ts', 'src/pages/compare/[slug].astro', 'src/lib/publishedCardFacts.ts'),
            changefreq: 'weekly',
            priority: '0.8',
        })),
        { loc: `${baseUrl}/guides/`, lastmod: dateOf('src/pages/guides/index.astro', ...guides.map((g) => `src/content/guides/${g.id}.md`)), changefreq: 'weekly', priority: '0.9' },
        { loc: `${baseUrl}/stacks/`, lastmod: dateOf('src/pages/stacks/index.astro', 'src/lib/stacks.ts'), changefreq: 'weekly', priority: '0.9' },
        ...personas.map((persona) => ({
            loc: `${baseUrl}${stackPath(persona.slug)}`,
            lastmod: dateOf('src/lib/stacks.ts'),
            changefreq: 'weekly',
            priority: '0.8',
        })),
        ...HUBS.map((hub) => ({
            loc: `${baseUrl}/best/${hub.slug}/`,
            lastmod: dateOf('src/lib/hubs.ts', 'src/pages/best/[useCase].astro'),
            changefreq: 'weekly',
            priority: '0.9',
        })),
        ...['mastercard', 'visa'].map((slug) => ({
            loc: `${baseUrl}/best/${slug}/`,
            lastmod: dateOf('src/lib/networkPages.ts', 'src/lib/networkAndOffers.ts', 'src/components/NetworkBestPage.astro'),
            changefreq: 'weekly',
            priority: '0.9',
        })),
        { loc: `${baseUrl}/playbook/`, lastmod: dateOf('src/pages/playbook/index.astro', 'src/lib/playbook.ts'), changefreq: 'monthly', priority: '0.8' },
        { loc: `${baseUrl}/card-fit-checklist/`, lastmod: dateOf('src/pages/card-fit-checklist/index.astro'), changefreq: 'monthly', priority: '0.6' },
        // Rebuilt from current welcome offers on every build, so its lastmod is the build time.
        { loc: `${baseUrl}/credit-card-offers/`, lastmod: buildTime.toISOString(), changefreq: 'daily', priority: '0.9' },
        // Index and no-FX list are rebuilt from the card catalog on every build.
        { loc: `${baseUrl}/data/credit-card-index/`, lastmod: buildTime.toISOString(), changefreq: 'weekly', priority: '0.8' },
        { loc: `${baseUrl}/no-foreign-transaction-fee-credit-cards/`, lastmod: buildTime.toISOString(), changefreq: 'weekly', priority: '0.8' },
        { loc: `${baseUrl}/tools/`, lastmod: dateOf('src/pages/tools/index.astro'), changefreq: 'monthly', priority: '0.8' },
        { loc: `${baseUrl}/tools/credit-card-combo-builder/`, lastmod: dateOf('src/pages/tools/credit-card-combo-builder/index.astro', 'src/components/ComboBuilder.tsx', 'src/lib/spendCalculator.ts'), changefreq: 'monthly', priority: '0.9' },
        { loc: `${baseUrl}/tools/points-value-calculator/`, lastmod: dateOf('src/pages/tools/points-value-calculator/index.astro', 'src/lib/pointValues.ts', 'src/content/guides/credit-card-points-value-canada.md'), changefreq: 'monthly', priority: '0.8' },
        { loc: `${baseUrl}/tools/balance-transfer-calculator/`, lastmod: dateOf('src/pages/tools/balance-transfer-calculator/index.astro', 'src/components/BalanceTransferCalculator.tsx'), changefreq: 'monthly', priority: '0.8' },
        { loc: `${baseUrl}/tools/fx-fee-calculator/`, lastmod: dateOf('src/pages/tools/fx-fee-calculator/index.astro', 'src/components/FxFeeCalculator.tsx'), changefreq: 'monthly', priority: '0.8' },
        { loc: `${baseUrl}/tools/annual-fee-calculator/`, lastmod: dateOf('src/pages/tools/annual-fee-calculator/index.astro', 'src/components/AnnualFeeCalculator.tsx'), changefreq: 'monthly', priority: '0.8' },
        { loc: `${baseUrl}/tools/merchant-acceptance/`, lastmod: dateOf('src/pages/tools/merchant-acceptance/index.astro', 'src/components/MerchantLookup.tsx', 'src/lib/merchants.ts'), changefreq: 'weekly', priority: '0.9' },
        { loc: `${baseUrl}/store/`, lastmod: dateOf('src/pages/store/index.astro', 'src/lib/merchants.ts'), changefreq: 'weekly', priority: '0.9' },
        ...STORE_GUIDES.map((store) => ({
            loc: `${baseUrl}/store/${store.slug}/`,
            lastmod: dateOf('src/lib/merchants.ts', 'src/pages/store/[slug].astro'),
            changefreq: 'weekly',
            priority: '0.8',
        })),
        { loc: `${baseUrl}/programs/`, lastmod: dateOf('src/pages/programs/index.astro', 'src/lib/programs.ts'), changefreq: 'weekly', priority: '0.9' },
        ...LOYALTY_PROGRAMS.map((program) => ({
            loc: `${baseUrl}/programs/${program.slug}/`,
            lastmod: dateOf('src/lib/programs.ts', 'src/pages/programs/[slug].astro', 'src/lib/pointValues.ts'),
            changefreq: 'weekly',
            priority: '0.9',
        })),
        // Bank pages with editorial content are indexable.
        ...getIssuerHubSlugs()
            .filter(isIndexableIssuer)
            .map((slug) => ({
                loc: `${baseUrl}/issuer/${slug}/`,
                lastmod: dateOf('src/lib/issuers.ts', 'src/lib/issuerGuides.ts', 'src/pages/issuer/[issuer].astro'),
                changefreq: 'weekly',
                priority: '0.8',
            })),
        ...ISSUER_CATEGORY_PAGES.map((entry) => ({
            loc: `${baseUrl}/issuer/${entry.issuer}/${entry.category}/`,
            lastmod: dateOf('src/lib/issuerCategories.ts', 'src/pages/issuer/[issuer]/[category].astro'),
            changefreq: 'weekly',
            priority: '0.8',
        })),
        ...guides.map((guide) => ({
            loc: `${baseUrl}${guidePath(guide)}`,
            lastmod: (latestDate(lastModified(`src/content/guides/${guide.id}.md`), guide.data.updatedAt) ?? guide.data.publishedAt ?? buildTime).toISOString(),
            changefreq: 'weekly',
            priority: '0.8',
        })),
        ...cards.map((card) => ({
            loc: `${baseUrl}/card/${card.slug}/`,
            lastmod: dateOf(reviewSourceFile(card.slug), 'src/lib/publishedCardFacts.ts'),
            changefreq: 'weekly',
            priority: '0.8',
        })),
        { loc: `${baseUrl}/about/`, lastmod: dateOf('src/pages/about/index.astro'), changefreq: 'monthly', priority: '0.5' },
        { loc: `${baseUrl}/contact/`, lastmod: dateOf('src/pages/contact/index.astro'), changefreq: 'yearly', priority: '0.3' },
        { loc: `${baseUrl}/editorial-policy/`, lastmod: dateOf('src/pages/editorial-policy/index.astro'), changefreq: 'monthly', priority: '0.5' },
        { loc: `${baseUrl}/advertising-disclosure/`, lastmod: dateOf('src/pages/advertising-disclosure/index.astro'), changefreq: 'yearly', priority: '0.3' },
        { loc: `${baseUrl}/privacy/`, lastmod: dateOf('src/pages/privacy/index.astro'), changefreq: 'yearly', priority: '0.3' },
        { loc: `${baseUrl}/terms/`, lastmod: dateOf('src/pages/terms/index.astro'), changefreq: 'yearly', priority: '0.3' },
    ];

    const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
    .map(
        (url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
    )
    .join('\n')}
</urlset>
`;

    return new Response(body, {
        headers: {
            'Content-Type': 'application/xml; charset=utf-8',
        },
    });
};
