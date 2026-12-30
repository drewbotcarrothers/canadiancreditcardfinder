import type { APIRoute } from 'astro';
import { CURATED_MATCHUPS } from '../lib/comparisons';
import { getCards } from '../lib/data';
import { getGuides, guidePath } from '../lib/guides';
import { HUBS } from '../lib/hubs';
import { ISSUER_HUBS } from '../lib/issuers';
import { ISSUER_CATEGORY_PAGES } from '../lib/issuerCategories';
import { MERCHANT_DIRECTORY, STORE_GUIDES } from '../lib/merchants';
import { LOYALTY_PROGRAMS } from '../lib/programs';
import { getStackPersonas, stackPath } from '../lib/stacks';

/**
 * Dynamic /llms.txt built from the live Canadian credit card catalog, hubs,
 * tools, guides, and curated head-to-head matchups for AI search engines and
 * LLM agents (llmstxt.org convention).
 */
export const GET: APIRoute = async ({ site }) => {
    const [cards, guides] = await Promise.all([getCards(), getGuides()]);
    const personas = getStackPersonas();
    const base = (site?.origin || 'https://canadiancreditcardfinder.com').replace(/\/$/, '');

    const lines: string[] = [
        '# Canadian Credit Card Finder',
        '',
        `> Independent Canadian credit card database, reviews, head-to-head comparisons, and interactive CAD calculators covering ${cards.length} Canadian credit cards across ${ISSUER_HUBS.length} major issuers. No issuer pays for placement; point valuations use transparent conservative floors.`,
        '',
        '## Interactive Tools & Live Data',
        `- [All Tools & Calculators](${base}/tools/): Directory of every Canadian credit card calculator and dataset.`,
        `- [Spend Calculator & Card Finder](${base}/finder/?mode=calculator): Enter monthly Canadian spend across 8 categories to rank 100+ cards by net annual CAD value after annual fees, welcome bonuses, and FX charges.`,
        `- [2-Card Credit Card Combo Builder](${base}/tools/credit-card-combo-builder/): Pair any two Canadian cards with automatic category routing, acceptance checks, and shareable combo links.`,
        `- [Canadian Store & Amex Acceptance Lookup](${base}/tools/merchant-acceptance/): Search ${MERCHANT_DIRECTORY.length} Canadian stores (Costco, Walmart, Loblaws, No Frills, Sobeys, Amazon.ca, Chexy) for Visa/Mastercard/Amex acceptance, grocery MCC coding, and best cards.`,
        `- [Annual Fee Break-Even Calculator](${base}/tools/annual-fee-calculator/): Calculate exact monthly break-even spend for $120–$799 Canadian annual fee cards vs. $0 alternatives across Year 1 and Year 2+.`,
        `- [Canadian Points Value Calculator](${base}/tools/points-value-calculator/): Convert balances to CAD across Aeroplan, CIBC Aventura, WestJet points, Marriott Bonvoy, Amex MR, RBC Avion, Scene+, TD Rewards, BMO Rewards, and PC Optimum, plus a flight/hotel CPP checker.`,
        `- [Balance Transfer Savings Calculator](${base}/tools/balance-transfer-calculator/): Two-phase payoff calculator modeling 0% promo APRs, 1%–3% transfer fees, and revert rates.`,
        `- [Foreign Transaction Fee Calculator](${base}/tools/fx-fee-calculator/): Models 2.5% FX markup cost vs. every 0% FX Canadian credit card.`,
        `- [Active Canadian Credit Card Welcome Bonuses](${base}/credit-card-offers/): Filterable tracker of live Canadian welcome bonuses, First-Year-Free waivers, and apply-by deadlines.`,
        `- [No Foreign Transaction Fee Credit Cards](${base}/no-foreign-transaction-fee-credit-cards/): Complete live list of Canadian cards charging 0% FX fees.`,
        `- [Canadian Credit Card Index & Q1 2027 CSV](${base}/data/credit-card-index/): Median annual fees, median APRs, issuer counts, and downloadable open CSV.`,
        '',
        `## Canadian Loyalty Program Pillar Hubs (${LOYALTY_PROGRAMS.length} Programs)`,
        `- [All Canadian Loyalty Programs & 2027 Valuation Chart](${base}/programs/): Side-by-side cent-per-point floors, sweet spots, transfer partners, and earning cards.`,
        ...LOYALTY_PROGRAMS.map((p) => `- [${p.h1}](${base}/programs/${p.slug}/): ${p.quickFacts.bestUse}`),
        '',
        `## Best Credit Cards by Canadian Store (${STORE_GUIDES.length} Guides)`,
        `- [All Canadian Store Guides](${base}/store/): Acceptance and MCC grocery-coding guides across major Canadian retailers.`,
        ...STORE_GUIDES.map((s) => `- [${s.h1}](${base}/store/${s.slug}/): ${s.mccCoding.summary}`),
        '',
        '## Best Credit Cards by Category',
        ...HUBS.map((hub) => `- [${hub.h1}](${base}/best/${hub.slug}/): ${hub.teaser}`),
        `- [Best Mastercard Credit Cards in Canada](${base}/best/mastercard/): Mastercard picks accepted at Costco Canada warehouses.`,
        `- [Best Visa Credit Cards in Canada](${base}/best/visa/): Visa travel, cash-back, and low-rate picks in Canada.`,
        '',
        '## Browse by Canadian Bank / Issuer',
        ...ISSUER_HUBS.map((hub) => `- [${hub.h1}](${base}/issuer/${hub.slug}/): ${hub.navLabel} credit card lineup and editorial guide.`),
        ...ISSUER_CATEGORY_PAGES.map(
            (entry) => `- [${entry.h1}](${base}/issuer/${entry.issuer}/${entry.category}/): ${entry.issuerShort} ${entry.categoryLabel} card picks.`,
        ),
        '',
        `## Head-to-Head Card Comparisons (${CURATED_MATCHUPS.length} Matchups)`,
        `- [All Comparisons & Interactive Builder](${base}/compare/): Compare up to 3 Canadian credit cards side by side or browse all ${CURATED_MATCHUPS.length} curated matchups.`,
        ...CURATED_MATCHUPS.slice(0, 30).map(
            (m) => `- [${m.shortA} vs ${m.shortB}](${base}/compare/${m.slug}/): ${m.angle}`,
        ),
        '',
        '## Ready-Made Card Stacks',
        ...personas.map((p) => `- [${p.h1}](${base}${stackPath(p.slug)}): ${p.stackSummary}`),
        '',
        `## Editorial Guides (${guides.length} Guides)`,
        ...guides.map((g) => `- [${g.data.title}](${base}${guidePath(g)}): ${g.data.excerpt}`),
        '',
        `## Full Canadian Credit Card Catalog (${cards.length} Cards)`,
        ...cards
            .slice()
            .sort((a, b) => a.creditCardName.localeCompare(b.creditCardName))
            .map(
                (c) =>
                    `- [${c.creditCardName}](${base}/card/${c.slug}/): ${c.issuer} | Fee: ${c.annualFeeDisplay} | Purchase APR: ${c.purchaseInterestRateDisplay || 'N/A'} | Rewards: ${c.rewardsProgram || 'None'}`,
            ),
        '',
        '## Sitemap',
        `- [XML Sitemap](${base}/sitemap.xml)`,
        '',
    ];

    return new Response(lines.join('\n'), {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
        },
    });
};
