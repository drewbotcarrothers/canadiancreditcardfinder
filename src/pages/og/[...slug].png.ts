import type { APIRoute, GetStaticPaths } from 'astro';
import { CURATED_MATCHUPS } from '../../lib/comparisons';
import { getCards } from '../../lib/data';
import { HUBS } from '../../lib/hubs';
import { ISSUER_CATEGORY_PAGES } from '../../lib/issuerCategories';
import { ISSUER_HUBS } from '../../lib/issuers';
import { MERCHANT_DIRECTORY, STORE_GUIDES, type AcceptanceStatus } from '../../lib/merchants';
import { renderOgPng, type OgPayload } from '../../lib/ogImage';
import { getCalculatorProgramForPillar, LOYALTY_PROGRAMS } from '../../lib/programs';
import type { CreditCard } from '../../lib/types';

function accLabel(status: AcceptanceStatus): { value: string; tone: 'green' | 'amber' | 'red' } {
    if (status === 'yes') return { value: 'Accepted', tone: 'green' };
    if (status === 'online-only') return { value: 'Online Only', tone: 'amber' };
    return { value: 'Not Accepted', tone: 'red' };
}

export const getStaticPaths: GetStaticPaths = async () => {
    const cards = await getCards();
    const cardBySlug = new Map<string, CreditCard>(cards.map((c) => [c.slug, c]));
    const paths: { params: { slug: string }; props: { payload: OgPayload } }[] = [];

    // 1. All live card review pages
    for (const card of cards) {
        paths.push({
            params: { slug: `card/${card.slug}` },
            props: {
                payload: {
                    layout: 'standard',
                    eyebrow: `${card.issuer} · 2027 Canadian Review`,
                    title: card.creditCardName,
                    subtitle: card.welcomeBonus || `${card.category} credit card in Canada — live fees, earn rates & break-even calculator.`,
                    cardImageFile: card.imageFile,
                    chips: [
                        { label: 'Annual Fee', value: card.annualFeeDisplay || '$0' },
                        { label: 'Purchase APR', value: card.purchaseInterestRateDisplay || 'See review' },
                        { label: 'Rewards', value: card.rewardsProgram || card.category || 'Canadian Card' },
                    ],
                },
            },
        });
    }

    // 2. All curated /compare/[slug]/ matchups
    for (const matchup of CURATED_MATCHUPS) {
        const a = cardBySlug.get(matchup.cardA);
        const b = cardBySlug.get(matchup.cardB);
        if (!a || !b) continue;
        paths.push({
            params: { slug: `compare/${matchup.slug}` },
            props: {
                payload: {
                    layout: 'compare',
                    eyebrow: `${matchup.category} · 2027 Head-to-Head`,
                    cardAName: matchup.shortA,
                    cardAIssuer: a.issuer,
                    cardAFee: a.annualFeeDisplay || '$0',
                    cardAImageFile: a.imageFile,
                    cardBName: matchup.shortB,
                    cardBIssuer: b.issuer,
                    cardBFee: b.annualFeeDisplay || '$0',
                    cardBImageFile: b.imageFile,
                    angle: matchup.angle,
                },
            },
        });
    }

    // 3. All /best/[useCase]/ hubs
    for (const hub of HUBS) {
        paths.push({
            params: { slug: `best/${hub.slug}` },
            props: {
                payload: {
                    layout: 'standard',
                    eyebrow: '2027 Canadian Rankings',
                    title: hub.h1,
                    subtitle: hub.teaser,
                    chips: [
                        { label: 'Catalog', value: `${cards.length} Live Cards` },
                        { label: 'Pricing', value: 'CAD · Independent' },
                        { label: 'Updated', value: '2027 Live Rates' },
                    ],
                },
            },
        });
    }

    // 4. All 13 /issuer/[issuer]/ hubs
    for (const issuer of ISSUER_HUBS) {
        paths.push({
            params: { slug: `issuer/${issuer.slug}` },
            props: {
                payload: {
                    layout: 'standard',
                    eyebrow: 'Canadian Bank Lineup · 2027',
                    title: issuer.h1,
                    subtitle: issuer.intro,
                    chips: [
                        { label: 'Issuer', value: issuer.navLabel },
                        { label: 'Comparison', value: 'Fees, APRs & Offers' },
                    ],
                },
            },
        });
    }

    // 5. All Issuer x Category matrix pages
    for (const entry of ISSUER_CATEGORY_PAGES) {
        paths.push({
            params: { slug: `issuer-cat/${entry.issuer}--${entry.category}` },
            props: {
                payload: {
                    layout: 'standard',
                    eyebrow: `${entry.issuerShort} · ${entry.categoryLabel} Cards`,
                    title: entry.h1,
                    subtitle: entry.intro,
                    chips: [
                        { label: 'Bank', value: entry.issuerShort },
                        { label: 'Category', value: entry.categoryLabel },
                        { label: 'Edition', value: '2027 Live Data' },
                    ],
                },
            },
        });
    }

    // 6. All 21 /store/[slug]/ guides
    for (const store of STORE_GUIDES) {
        const v = accLabel(store.acceptance.visa);
        const m = accLabel(store.acceptance.mastercard);
        const a = accLabel(store.acceptance.amex);
        paths.push({
            params: { slug: `store/${store.slug}` },
            props: {
                payload: {
                    layout: 'standard',
                    eyebrow: `${store.category} · Canadian Store Guide`,
                    title: store.h1,
                    subtitle: store.mccCoding.summary,
                    chips: [
                        { label: 'Visa', value: v.value, tone: v.tone },
                        { label: 'Mastercard', value: m.value, tone: m.tone },
                        { label: 'American Express', value: a.value, tone: a.tone },
                    ],
                },
            },
        });
    }

    // 7. All 10 /programs/[slug]/ loyalty pillars
    for (const prog of LOYALTY_PROGRAMS) {
        const calc = getCalculatorProgramForPillar(prog);
        paths.push({
            params: { slug: `programs/${prog.slug}` },
            props: {
                payload: {
                    layout: 'standard',
                    eyebrow: `${prog.category} · Loyalty Program Pillar`,
                    title: prog.h1,
                    subtitle: prog.quickFacts.bestUse,
                    chips: [
                        { label: 'CAD Valuation', value: calc?.rangeDisplay ?? 'Variable', tone: 'green' },
                        { label: 'Interactive', value: 'Live Points Calculator' },
                    ],
                },
            },
        });
    }

    // 8. Interactive Tools
    const toolCards: { slug: string; eyebrow: string; title: string; subtitle: string; chips: { label: string; value: string }[] }[] = [
        {
            slug: 'annual-fee-calculator',
            eyebrow: 'Free Canadian Calculator',
            title: 'Credit Card Annual Fee Break-Even Calculator',
            subtitle: 'Find the exact monthly spend needed for a $120–$799 fee card to beat a $0 alternative.',
            chips: [
                { label: 'Models', value: 'Year 1 + Year 2+' },
                { label: 'Presets', value: '6 Top Canadian Cards' },
            ],
        },
        {
            slug: 'merchant-acceptance',
            eyebrow: 'Free Canadian Lookup Tool',
            title: 'Canadian Store & Amex Acceptance Lookup',
            subtitle: `Search ${MERCHANT_DIRECTORY.length} Canadian stores for Visa, Mastercard & Amex acceptance plus grocery MCC coding.`,
            chips: [
                { label: 'Coverage', value: `${MERCHANT_DIRECTORY.length} Merchants` },
                { label: 'Highlights', value: 'Costco · Walmart · Loblaws' },
            ],
        },
        {
            slug: 'credit-card-combo-builder',
            eyebrow: 'Free Canadian Wallet Tool',
            title: '2-Card Credit Card Combo Builder (Canada)',
            subtitle: 'Pair any two Canadian credit cards with automatic category routing and acceptance checks.',
            chips: [
                { label: 'Catalog', value: `${cards.length} Live Cards` },
                { label: 'Shareable', value: 'Custom Combo Links' },
            ],
        },
        {
            slug: 'points-value-calculator',
            eyebrow: 'Free Canadian Calculator',
            title: 'Canadian Credit Card Points Value Calculator',
            subtitle: 'Convert balances to CAD across 10 programs + grade any flight or hotel redemption CPP.',
            chips: [
                { label: 'Programs', value: 'Aeroplan · Avion · Scene+' },
                { label: 'Bonus Tool', value: 'CPP Redemption Checker' },
            ],
        },
        {
            slug: 'balance-transfer-calculator',
            eyebrow: 'Free Canadian Debt Tool',
            title: 'Balance Transfer Savings Calculator (Canada)',
            subtitle: 'Model 0% promo APRs, 1%–3% transfer fees, and payoff schedules against 20.99% APR.',
            chips: [
                { label: 'Two-Phase Math', value: 'Promo + Revert APR' },
                { label: 'Currency', value: 'CAD' },
            ],
        },
        {
            slug: 'fx-fee-calculator',
            eyebrow: 'Free Canadian Travel Tool',
            title: 'Foreign Transaction Fee Calculator (Canada)',
            subtitle: 'Calculate what 2.5% foreign currency markups cost vs. Canada’s 0% FX credit cards.',
            chips: [
                { label: 'Markup Modeled', value: '2.5% vs 0% FX' },
                { label: 'Travel + USD', value: 'Live Card Comparison' },
            ],
        },
    ];

    for (const tool of toolCards) {
        paths.push({
            params: { slug: `tool/${tool.slug}` },
            props: {
                payload: {
                    layout: 'standard',
                    eyebrow: tool.eyebrow,
                    title: tool.title,
                    subtitle: tool.subtitle,
                    chips: tool.chips,
                },
            },
        });
    }

    return paths;
};

export const GET: APIRoute = async ({ props }) => {
    const payload = (props as { payload: OgPayload }).payload;
    const png = await renderOgPng(payload);
    return new Response(new Uint8Array(png), {
        headers: {
            'Content-Type': 'image/png',
            'Cache-Control': 'public, max-age=31536000, immutable',
        },
    });
};
