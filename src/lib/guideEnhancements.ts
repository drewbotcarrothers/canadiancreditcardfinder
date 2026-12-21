import { CURATED_MATCHUPS, type CuratedMatchup } from './comparisons';

export interface GuideFaqItem {
    question: string;
    answer: string;
}

export type GuideWidgetConfig =
    | { kind: 'balance-transfer'; heading: string; intro: string }
    | { kind: 'fx-fee'; heading: string; intro: string }
    | { kind: 'points-value'; heading: string; intro: string; initialProgramId?: string }
    | {
          kind: 'cta';
          eyebrow: string;
          heading: string;
          body: string;
          primaryHref: string;
          primaryLabel: string;
          secondaryHref?: string;
          secondaryLabel?: string;
      };

function stripMarkdown(text: string): string {
    return text
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1')
        .replace(/`([^`]+)`/g, '$1')
        .replace(/\s+/g, ' ')
        .trim();
}

/**
 * Extracts structured Q&A items from a guide markdown body's `## FAQ` (or
 * `## Frequently Asked Questions`) section so Astro can emit accurate
 * `FAQPage` JSON-LD without duplicating content in frontmatter.
 */
export function extractFaqsFromGuideMarkdown(body: string | undefined): GuideFaqItem[] {
    if (!body) return [];
    const headingMatch = body.match(/^##\s+(?:FAQ|Frequently\s+Asked\s+Questions)\s*$/im);
    if (!headingMatch || headingMatch.index === undefined) return [];

    const start = headingMatch.index + headingMatch[0].length;
    const rest = body.slice(start);
    const nextH2 = rest.search(/\n##\s+/);
    const section = (nextH2 >= 0 ? rest.slice(0, nextH2) : rest).trim();
    if (!section) return [];

    const faqs: GuideFaqItem[] = [];

    // Pattern 1: **Question?**\nAnswer paragraphs...
    const boldRe = /(?:^|\n)\*\*([^\n*]+\?)\*\*\s*\n([\s\S]*?)(?=(?:\n\*\*[^\n*]+\?\*\*)|$)/g;
    for (const match of section.matchAll(boldRe)) {
        const question = stripMarkdown(match[1]);
        const answer = stripMarkdown(match[2]);
        if (question && answer) {
            faqs.push({ question, answer });
        }
    }

    if (faqs.length > 0) return faqs;

    // Pattern 2: ### Question?\nAnswer paragraphs...
    const h3Re = /(?:^|\n)###\s+([^\n]+\?)\s*\n([\s\S]*?)(?=(?:\n###\s+)|$)/g;
    for (const match of section.matchAll(h3Re)) {
        const question = stripMarkdown(match[1]);
        const answer = stripMarkdown(match[2]);
        if (question && answer) {
            faqs.push({ question, answer });
        }
    }

    return faqs;
}

/**
 * Returns curated head-to-head matchups relevant to the cards featured in a guide,
 * prioritizing pairs where both cards are mentioned in the guide.
 */
export function getMatchupsForGuide(relatedCardSlugs: readonly string[], limit = 6): CuratedMatchup[] {
    if (relatedCardSlugs.length === 0) return [];
    const slugSet = new Set(relatedCardSlugs);

    const both: CuratedMatchup[] = [];
    const one: CuratedMatchup[] = [];

    for (const matchup of CURATED_MATCHUPS) {
        const hasA = slugSet.has(matchup.cardA);
        const hasB = slugSet.has(matchup.cardB);
        if (hasA && hasB) {
            both.push(matchup);
        } else if (hasA || hasB) {
            one.push(matchup);
        }
    }

    return [...both, ...one].slice(0, limit);
}

/**
 * Maps each guide ID to a contextual interactive calculator widget or tailored tool CTA.
 */
export function getGuideWidgetConfig(guideId: string): GuideWidgetConfig {
    switch (guideId) {
        case 'balance-transfers-explained-canada':
        case 'low-interest-vs-rewards-credit-cards-canada':
        case 'credit-card-interest-grace-period-minimum-payment-canada':
            return {
                kind: 'balance-transfer',
                heading: 'Try the balance transfer & payoff calculator',
                intro: 'Plug in your carried balance, payoff timeline, and current APR to see how much a 0% promo transfer or low-rate card saves after transfer fees.',
            };

        case 'foreign-transaction-fees-canada':
        case 'best-us-dollar-credit-cards-canada':
            return {
                kind: 'fx-fee',
                heading: 'Calculate your hidden 2.5% foreign transaction fees',
                intro: 'Enter your annual travel abroad and USD online shopping spend to see how much FX fees cost you and when a 0% FX card pays for itself.',
            };

        case 'credit-card-points-value-canada':
            return {
                kind: 'points-value',
                heading: 'Convert your points balance to CAD (or check a booking)',
                intro: 'Test Aeroplan, Amex Membership Rewards, CIBC Aventura, RBC Avion, WestJet points, Marriott Bonvoy, Scene+, TD Rewards, BMO Rewards, and PC Optimum right here.',
            };

        case 'aeroplan-for-beginners-canada':
        case 'aeroplan-vs-scene-plus-canada':
            return {
                kind: 'points-value',
                heading: 'Check what your Aeroplan points are worth in CAD',
                intro: 'Model conservative floors vs. typical flight redemptions, or switch to the "Check a Redemption" tab to grade a real Air Canada or partner flight quote.',
                initialProgramId: 'aeroplan',
            };

        case 'scene-plus-explained':
            return {
                kind: 'points-value',
                heading: 'Calculate your Scene+ points value',
                intro: 'See the exact Canadian-dollar value of any Scene+ balance at the published 100 points = $1 travel and Sobeys/FreshCo grocery rate.',
                initialProgramId: 'scene-plus',
            };

        case 'pc-optimum-explained':
            return {
                kind: 'points-value',
                heading: 'Calculate your PC Optimum points value',
                intro: 'Convert any PC Optimum balance at the 10,000 points = $10 grocery rate or model Shoppers Drug Mart Bonus Redemption events.',
                initialProgramId: 'pc-optimum',
            };

        case 'costco-credit-card-canada':
            return {
                kind: 'cta',
                eyebrow: 'Interactive Costco Math',
                heading: 'See which Mastercard earns the most on your Costco budget',
                body: 'Our Spend Calculator automatically filters for Mastercard acceptance at Costco Canada warehouses and compares Rogers Red World Elite, CIBC Costco Mastercard, and 2-card combos.',
                primaryHref: '/finder/?mode=calculator&gr=costco',
                primaryLabel: 'Run Costco Spend Calculator →',
                secondaryHref: '/tools/credit-card-combo-builder/',
                secondaryLabel: 'Build a 2-Card Costco Combo',
            };

        case 'amex-cobalt-vs-gold-rewards':
        case 'amex-acceptance-canada':
        case 'rbc-vs-td-vs-scotiabank-credit-cards':
        case 'how-to-choose-travel-credit-card-canada':
            return {
                kind: 'cta',
                eyebrow: '2-Card Wallet Math',
                heading: 'Pair two Canadian cards and see the extra $/yr',
                body: 'Test an Amex + Visa/Mastercard backup pairing (like Cobalt + Rogers Red WE or Cobalt + Passport VI) with automatic category routing on your own monthly budget.',
                primaryHref: '/tools/credit-card-combo-builder/',
                primaryLabel: 'Open 2-Card Combo Builder →',
                secondaryHref: '/finder/?mode=calculator',
                secondaryLabel: 'Rank all 100+ cards by spend',
            };

        default:
            return {
                kind: 'cta',
                eyebrow: 'Personalized Canadian Card Math',
                heading: 'Calculate exact annual rewards for your own monthly spend',
                body: 'Enter your groceries, dining, gas, recurring bills, and travel to rank 100+ Canadian credit cards by real net dollars after annual fees and FX charges.',
                primaryHref: '/finder/?mode=calculator',
                primaryLabel: 'Open Spend Calculator →',
                secondaryHref: '/tools/credit-card-combo-builder/',
                secondaryLabel: 'Try 2-Card Combo Builder',
            };
    }
}
