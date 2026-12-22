import type { CreditCard } from './types';
import { statedForeignTransactionFee } from './cardIndex';
import { isStudentCard, isUsDollarCard } from './hubs';
import { cardNetwork, offerDeadline, offerDollarValue } from './networkAndOffers';
import { centsForCatalogProgram } from './pointValues';
import { estimateWelcomeFeeMath } from './reviewMath';

/**
 * Advanced Spend Calculator engine for /finder/?mode=calculator.
 *
 * Computes estimated annual CAD rewards, FX fee cost, annual fee, welcome bonus,
 * and net dollar return across the live Canadian card catalog, plus an optional
 * 2-card wallet combo optimizer.
 *
 * Design principles:
 * - Fees, welcome bonuses, and FX waivers read directly from the live CreditCard
 *   records so they stay in sync with Google Sheet catalog updates.
 * - Points default to conservative base floors (matching pointValues.ts for the
 *   six fixed-floor programs, plus conservative defaults for variable programs).
 *   Every program valuation is transparent and editable by the user.
 */

export const SPEND_CATEGORIES = [
    {
        id: 'groceries',
        label: 'Groceries',
        shortLabel: 'Groceries',
        hint: 'Supermarkets and grocery delivery',
        defaultMonthly: 600,
        maxMonthly: 2500,
        step: 25,
    },
    {
        id: 'dining',
        label: 'Dining & delivery',
        shortLabel: 'Dining',
        hint: 'Restaurants, cafés, bars, Uber Eats / DoorDash',
        defaultMonthly: 250,
        maxMonthly: 1500,
        step: 25,
    },
    {
        id: 'gasTransit',
        label: 'Gas, EV & transit',
        shortLabel: 'Gas & transit',
        hint: 'Fuel, EV charging, public transit, rideshare',
        defaultMonthly: 200,
        maxMonthly: 1000,
        step: 25,
    },
    {
        id: 'recurring',
        label: 'Recurring bills & streaming',
        shortLabel: 'Recurring bills',
        hint: 'Pre-authorized bills, phone/internet, streaming',
        defaultMonthly: 250,
        maxMonthly: 1500,
        step: 25,
    },
    {
        id: 'travel',
        label: 'Travel (CAD)',
        shortLabel: 'Travel',
        hint: 'Flights, hotels, car rentals billed in CAD',
        defaultMonthly: 150,
        maxMonthly: 2000,
        step: 25,
    },
    {
        id: 'drugstore',
        label: 'Drugstores & pharmacy',
        shortLabel: 'Drugstores',
        hint: 'Pharmacies and Shoppers Drug Mart / Rexall',
        defaultMonthly: 50,
        maxMonthly: 500,
        step: 10,
    },
    {
        id: 'foreign',
        label: 'Foreign currency spend',
        shortLabel: 'Foreign spend',
        hint: 'Travel abroad or non-CAD online purchases (in CAD)',
        defaultMonthly: 100,
        maxMonthly: 2000,
        step: 25,
    },
    {
        id: 'other',
        label: 'Everything else',
        shortLabel: 'Other spend',
        hint: 'General retail, Amazon, big-box, uncategorized',
        defaultMonthly: 500,
        maxMonthly: 4000,
        step: 50,
    },
] as const;

export type SpendCategoryId = (typeof SPEND_CATEGORIES)[number]['id'];

export type MonthlySpend = Record<SpendCategoryId, number>;

export type CalcHorizon = 'ongoing' | 'year1';
export type CalcMaxFee = 'any' | '0' | '150';
export type CalcIncomeTier = 'any' | 'under60k' | '60k' | '80k' | '150k';
export type CalcNetworkFilter = 'all' | 'no-amex' | 'mastercard';
export type CalcRewardsFilter = 'all' | 'cash-back' | 'points';
export type PrimaryGrocer = 'mixed' | 'sobeys' | 'loblaws' | 'costco';

export interface SpendCalcInputs {
    spend: MonthlySpend;
    horizon: CalcHorizon;
    maxFee: CalcMaxFee;
    incomeTier: CalcIncomeTier;
    networkFilter: CalcNetworkFilter;
    rewardsFilter: CalcRewardsFilter;
    primaryGrocer: PrimaryGrocer;
    isRogersCustomer: boolean;
    hasTangerineSavings: boolean;
    includeStudentCards: boolean;
    customPointValues: Record<string, number>;
}

export interface SpendPreset {
    id: string;
    label: string;
    description: string;
    spend: MonthlySpend;
    primaryGrocer?: PrimaryGrocer;
    networkFilter?: CalcNetworkFilter;
}

export const SPEND_PRESETS: readonly SpendPreset[] = [
    {
        id: 'balanced',
        label: 'Everyday Canadian',
        description: '$2,100/mo mixed household spend',
        spend: {
            groceries: 600,
            dining: 250,
            gasTransit: 200,
            recurring: 250,
            travel: 150,
            drugstore: 50,
            foreign: 100,
            other: 500,
        },
        primaryGrocer: 'mixed',
    },
    {
        id: 'family-costco',
        label: 'Costco Family',
        description: '$3,600/mo family budget, shops at Costco',
        spend: {
            groceries: 1100,
            dining: 300,
            gasTransit: 350,
            recurring: 450,
            travel: 200,
            drugstore: 100,
            foreign: 100,
            other: 1000,
        },
        primaryGrocer: 'costco',
    },
    {
        id: 'urban-foodie',
        label: 'Urban Foodie',
        description: '$2,300/mo heavy dining, groceries & transit',
        spend: {
            groceries: 550,
            dining: 550,
            gasTransit: 150,
            recurring: 250,
            travel: 200,
            drugstore: 50,
            foreign: 150,
            other: 400,
        },
        primaryGrocer: 'mixed',
    },
    {
        id: 'frequent-traveller',
        label: 'Frequent Traveller',
        description: '$3,500/mo with heavy flights & foreign spend',
        spend: {
            groceries: 500,
            dining: 450,
            gasTransit: 200,
            recurring: 300,
            travel: 700,
            drugstore: 50,
            foreign: 600,
            other: 700,
        },
        primaryGrocer: 'mixed',
    },
    {
        id: 'light-spender',
        label: 'Light Spender',
        description: '$950/mo modest monthly budget',
        spend: {
            groceries: 300,
            dining: 100,
            gasTransit: 100,
            recurring: 150,
            travel: 50,
            drugstore: 30,
            foreign: 20,
            other: 200,
        },
        primaryGrocer: 'mixed',
    },
];

export const DEFAULT_MONTHLY_SPEND: MonthlySpend = { ...SPEND_PRESETS[0].spend };

export function defaultSpendCalcInputs(): SpendCalcInputs {
    return {
        spend: { ...DEFAULT_MONTHLY_SPEND },
        horizon: 'ongoing',
        maxFee: 'any',
        incomeTier: 'any',
        networkFilter: 'all',
        rewardsFilter: 'all',
        primaryGrocer: 'mixed',
        isRogersCustomer: false,
        hasTangerineSavings: false,
        includeStudentCards: false,
        customPointValues: {},
    };
}

// ---------------------------------------------------------------------------
// Point program valuations (conservative base floors, all user-editable)
// ---------------------------------------------------------------------------

export interface CalcProgramConfig {
    /** Normalized lowercase rewardsProgram key from catalog. */
    key: string;
    label: string;
    /** Conservative base floor in cents per point. */
    defaultCents: number;
    /** Typical travel-optimized estimate for the optional preset. */
    travelCents: number;
    minCents: number;
    maxCents: number;
    stepCents: number;
    isCashBack?: boolean;
    /** Plain-English explanation of the conservative floor. */
    floorNote: string;
}

export const CALC_PROGRAMS: readonly CalcProgramConfig[] = [
    {
        key: 'cash back',
        label: 'Cash Back',
        defaultCents: 1.0,
        travelCents: 1.0,
        minCents: 1.0,
        maxCents: 1.0,
        stepCents: 0.1,
        isCashBack: true,
        floorNote: 'Direct cash / statement credit (1% = 1¢ per $1)',
    },
    {
        key: 'amex membership rewards',
        label: 'Amex Membership Rewards',
        defaultCents: 1.0,
        travelCents: 1.8,
        minCents: 0.5,
        maxCents: 3.0,
        stepCents: 0.1,
        floorNote: '1¢ statement credit floor (transfers to Aeroplan can reach 1.5–2¢+)',
    },
    {
        key: 'aeroplan points',
        label: 'Aeroplan',
        defaultCents: 1.0,
        travelCents: 1.8,
        minCents: 0.5,
        maxCents: 3.0,
        stepCents: 0.1,
        floorNote: '1¢ conservative floor (Air Canada flights often reach 1.5–2¢+)',
    },
    {
        key: 'scene+ points',
        label: 'Scene+',
        defaultCents: 1.0,
        travelCents: 1.0,
        minCents: 0.5,
        maxCents: 1.5,
        stepCents: 0.1,
        floorNote: '1¢ on travel, groceries at Sobeys/FreshCo, or Cineplex',
    },
    {
        key: 'avion',
        label: 'RBC Avion',
        defaultCents: 1.0,
        travelCents: 1.5,
        minCents: 0.5,
        maxCents: 2.5,
        stepCents: 0.1,
        floorNote: '1¢ on Avion Travel (fixed flight chart / partner transfers can reach 1.5–2¢)',
    },
    {
        key: 'aventura points',
        label: 'CIBC Aventura',
        defaultCents: 1.0,
        travelCents: 1.3,
        minCents: 0.5,
        maxCents: 2.5,
        stepCents: 0.1,
        floorNote: '1¢ conservative travel floor (flight chart can stretch higher)',
    },
    {
        key: 'td rewards',
        label: 'TD Rewards',
        defaultCents: 0.5,
        travelCents: 0.5,
        minCents: 0.25,
        maxCents: 1.0,
        stepCents: 0.05,
        floorNote: '0.5¢ on Expedia For TD (200 pts = $1)',
    },
    {
        key: 'bmo rewards points',
        label: 'BMO Rewards',
        defaultCents: 0.67,
        travelCents: 0.67,
        minCents: 0.3,
        maxCents: 1.0,
        stepCents: 0.01,
        floorNote: '0.67¢ on travel (150 pts = $1)',
    },
    {
        key: 'mbna rewards',
        label: 'MBNA Rewards',
        defaultCents: 0.83,
        travelCents: 1.0,
        minCents: 0.5,
        maxCents: 1.5,
        stepCents: 0.01,
        floorNote: '0.83¢ statement credit floor (1¢ on travel & select e-gift cards)',
    },
    {
        key: 'pc optimum',
        label: 'PC Optimum',
        defaultCents: 0.1,
        travelCents: 0.1,
        minCents: 0.05,
        maxCents: 0.2,
        stepCents: 0.01,
        floorNote: '0.1¢ per point (10,000 pts = $10 at Loblaws/Shoppers)',
    },
    {
        key: 'bonusdollars',
        label: 'Desjardins BONUSDOLLARS',
        defaultCents: 1.0,
        travelCents: 1.0,
        minCents: 0.5,
        maxCents: 1.2,
        stepCents: 0.1,
        floorNote: '1 BONUSDOLLAR = $1 CAD',
    },
    {
        key: 'à la carte rewards',
        label: 'National Bank À la carte',
        defaultCents: 0.83,
        travelCents: 1.0,
        minCents: 0.5,
        maxCents: 1.2,
        stepCents: 0.01,
        floorNote: '0.83¢ base floor (1¢ on À la carte Travel)',
    },
    {
        key: 'westjet points',
        label: 'WestJet points',
        defaultCents: 1.0,
        travelCents: 1.0,
        minCents: 0.5,
        maxCents: 1.5,
        stepCents: 0.1,
        floorNote: '1¢ toward WestJet flights & vacations (100 pts = $1)',
    },
    {
        key: 'marriott bonvoy points',
        label: 'Marriott Bonvoy',
        defaultCents: 0.8,
        travelCents: 0.9,
        minCents: 0.4,
        maxCents: 1.5,
        stepCents: 0.1,
        floorNote: '0.8¢ conservative hotel estimate',
    },
    {
        key: 'blue rewards points',
        label: 'BMO Blue Rewards',
        defaultCents: 0.67,
        travelCents: 0.67,
        minCents: 0.3,
        maxCents: 1.0,
        stepCents: 0.01,
        floorNote: '0.67¢ at BMO in-store/eGift rate (1,500 pts = $10)',
    },
    {
        key: 'canadian tire money / triangle rewards',
        label: 'Triangle / CT Money',
        defaultCents: 1.0,
        travelCents: 1.0,
        minCents: 0.5,
        maxCents: 1.2,
        stepCents: 0.1,
        floorNote: '1% CT Money = 1¢ redeemable at Canadian Tire family stores',
    },
    {
        key: 'viporter',
        label: 'VIPorter',
        defaultCents: 1.0,
        travelCents: 1.4,
        minCents: 0.5,
        maxCents: 2.5,
        stepCents: 0.1,
        floorNote: '1¢ conservative floor on Porter flights',
    },
    {
        key: 'avios',
        label: 'British Airways Avios',
        defaultCents: 1.0,
        travelCents: 1.6,
        minCents: 0.5,
        maxCents: 2.5,
        stepCents: 0.1,
        floorNote: '1¢ conservative floor (partner flights can reach 1.5–2¢)',
    },
    {
        key: 'brim rewards',
        label: 'Brim Points',
        defaultCents: 1.0,
        travelCents: 1.0,
        minCents: 0.5,
        maxCents: 1.5,
        stepCents: 0.1,
        floorNote: '1¢ statement credit (100 pts = $1)',
    },
    {
        key: 'brim points',
        label: 'Brim Points',
        defaultCents: 1.0,
        travelCents: 1.0,
        minCents: 0.5,
        maxCents: 1.5,
        stepCents: 0.1,
        floorNote: '1¢ statement credit (100 pts = $1)',
    },
    {
        key: 'walmart rewards',
        label: 'Walmart Rewards',
        defaultCents: 1.0,
        travelCents: 1.0,
        minCents: 0.5,
        maxCents: 1.0,
        stepCents: 0.1,
        floorNote: '1% = 1¢ in Walmart Reward Dollars',
    },
    {
        key: 'amazon.ca rewards',
        label: 'Amazon.ca Rewards',
        defaultCents: 1.0,
        travelCents: 1.0,
        minCents: 0.5,
        maxCents: 1.0,
        stepCents: 0.1,
        floorNote: '1% = 1¢ toward Amazon.ca gift cards',
    },
];

const PROGRAM_BY_KEY = new Map<string, CalcProgramConfig>(
    CALC_PROGRAMS.map((p) => [p.key, p]),
);

/** Programs displayed in the user-editable point values drawer (excludes Cash Back and alias dupes). */
export const EDITABLE_POINT_PROGRAMS: readonly CalcProgramConfig[] = CALC_PROGRAMS.filter(
    (p) => !p.isCashBack && p.key !== 'brim points',
);

export function getProgramConfig(rewardsProgram: string): CalcProgramConfig | null {
    const key = (rewardsProgram || '').trim().toLowerCase();
    if (!key || key === 'n/a' || key === 'none') return null;
    if (key === 'brim points') return PROGRAM_BY_KEY.get('brim rewards') ?? null;
    return PROGRAM_BY_KEY.get(key) ?? null;
}

export function getEffectiveCentsPerPoint(
    rewardsProgram: string,
    customPointValues: Record<string, number>,
): number | null {
    const key = (rewardsProgram || '').trim().toLowerCase();
    if (!key || key === 'n/a' || key === 'none') return null;
    if (key === 'cash back') return 1.0;

    const normalizedKey = key === 'brim points' ? 'brim rewards' : key;
    if (typeof customPointValues[normalizedKey] === 'number' && customPointValues[normalizedKey] > 0) {
        return customPointValues[normalizedKey];
    }

    // Prefer exact catalog floor from pointValues.ts when defined
    const guideFloor = centsForCatalogProgram(key);
    if (guideFloor !== null) return guideFloor;

    const cfg = PROGRAM_BY_KEY.get(normalizedKey);
    return cfg ? cfg.defaultCents : null;
}

// ---------------------------------------------------------------------------
// Verified Canadian card earn-rate profiles
// ---------------------------------------------------------------------------

interface CapGroup {
    categories: SpendCategoryId[];
    /** Annual spend cap in CAD across all categories in this group. */
    annualCap: number;
}

interface CardEarnProfile {
    /** Points per $1 (or % for cash back) on uncategorized / base spend. */
    base: number;
    /** Category-specific earn rates (points per $1 or % for cash back). */
    rates?: Partial<Record<SpendCategoryId, number>>;
    /** Grocery rate if user's primary grocer is Sobeys / Safeway / FreshCo. */
    sobeysGroceriesRate?: number;
    /** Grocery rate if user's primary grocer is Loblaws / No Frills / Superstore. */
    loblawsGroceriesRate?: number;
    /** True if the card's grocery bonus explicitly excludes Costco/wholesale clubs. */
    groceryExcludesCostco?: boolean;
    /** Annual spend caps (either single-category or combined-category). */
    caps?: CapGroup[];
    /** Tangerine-style dynamic pick-your-top-N categories at a fixed rate. */
    dynamicTopCategories?: {
        count: number;
        countWithSavings?: number;
        rate: number;
        eligible: SpendCategoryId[];
    };
    /** Rogers-style multiplier boost when user has Rogers/Fido/Shaw service. */
    rogersRates?: {
        base: number;
        foreign?: number;
    };
    /** Optional note shown in the card's math breakdown (e.g., store restrictions, credits). */
    note?: string;
}

/**
 * Verified earn-rate profiles derived from published issuer terms & src/lib/publishedCardFacts.ts.
 * Cards not listed here fall back to a conservative feature-text parser so newly added cards
 * in the Google Sheet are automatically included.
 */
const CARD_EARN_PROFILES: Record<string, CardEarnProfile> = {
    // --- American Express ---
    'american-express-cobalt-card': {
        base: 1,
        rates: { groceries: 5, dining: 5, gasTransit: 2, recurring: 1.5 }, // 3x streaming is a subset of recurring bills
        groceryExcludesCostco: true,
        caps: [{ categories: ['groceries', 'dining'], annualCap: 30000 }],
        note: '5x on dining & stand-alone groceries up to $2,500/mo combined; 3x streaming (modeled conservatively in recurring). Amex not accepted at Loblaws/No Frills or Costco.',
    },
    'american-express-gold-rewards-card': {
        base: 1,
        rates: { groceries: 2, gasTransit: 2, drugstore: 2, travel: 2 },
        groceryExcludesCostco: true,
        note: 'Includes a $100 annual Amex Travel credit (not added to base spend math unless you book via Amex Travel).',
    },
    'american-express-green-card': {
        base: 1,
        note: '1x MR everywhere ($0 annual fee).',
    },
    'the-platinum-card': {
        base: 1,
        rates: { dining: 2, travel: 2 },
        note: 'Annual dining & travel credits can offset part of the $799 fee if used.',
    },
    'american-express-aeroplan-card': {
        base: 1,
        rates: { dining: 1.5, travel: 1.5 }, // 2x Air Canada, 1x other travel -> 1.5x blended
        note: '2x direct with Air Canada, 1.5x dining in Canada, 1x elsewhere.',
    },
    'american-express-aeroplan-reserve-card': {
        base: 1.25,
        rates: { dining: 2, travel: 2.25 }, // 3x Air Canada, 1.25x other travel
        note: '3x direct with Air Canada, 2x dining, 1.25x everywhere else.',
    },
    'marriott-bonvoy-american-express-card': {
        base: 2,
        rates: { travel: 3 }, // 5x at Marriott properties
        note: '5x at Marriott properties, 2x everywhere else. Annual Free Night Award after year 1 not priced in.',
    },
    'simplycash-card-from-american-express': {
        base: 1.25,
        rates: { groceries: 2, gasTransit: 2 },
        groceryExcludesCostco: true,
        caps: [{ categories: ['groceries', 'gasTransit'], annualCap: 15000 }],
        note: '2% on stand-alone groceries & gas up to $15,000/yr combined, then 1.25% everywhere.',
    },
    'simplycash-preferred-card-from-american-express': {
        base: 2,
        rates: { groceries: 4, gasTransit: 4 },
        groceryExcludesCostco: true,
        caps: [{ categories: ['groceries', 'gasTransit'], annualCap: 30000 }],
        note: '4% on stand-alone groceries & gas up to $30,000/yr combined, then 2% flat everywhere.',
    },

    // --- Scotiabank ---
    'scotiabank-gold-american-express-card': {
        base: 1,
        rates: { groceries: 5, dining: 5, gasTransit: 3, recurring: 1.5 },
        sobeysGroceriesRate: 6,
        groceryExcludesCostco: true,
        caps: [{ categories: ['groceries', 'dining', 'gasTransit'], annualCap: 50000 }],
        note: '6x at Sobeys/Safeway/FreshCo, 5x other groceries & dining, 3x gas/transit/streaming (up to $50k/yr), plus 0% FX fee.',
    },
    'scotiabank-passport-visa-infinite-plus-card': {
        base: 1,
        rates: { groceries: 2, dining: 2, gasTransit: 2 },
        sobeysGroceriesRate: 3,
        groceryExcludesCostco: true,
        note: '3x Sobeys-family grocers, 2x other groceries/dining/transit, 6 lounge passes/yr, 0% FX fee.',
    },
    'scotiabank-passport-visa-infinite-privilege-card': {
        base: 1.25,
        rates: { groceries: 2, dining: 2, travel: 3 },
        sobeysGroceriesRate: 3,
        note: '0% FX fee + $250 annual Scene+ Travel credit & 10 lounge passes (travel credit not auto-added).',
    },
    'scotiabank-platinum-american-express-card': {
        base: 2,
        rates: { travel: 2 },
        note: '2x Scene+ on every purchase + 0% FX fee + 10 airport lounge passes.',
    },
    'scotiabank-american-express-card': {
        base: 1,
        rates: { groceries: 2, dining: 2, gasTransit: 2 },
        sobeysGroceriesRate: 3,
        groceryExcludesCostco: true,
    },
    'scotiabank-american-express-card-for-students': {
        base: 1,
        rates: { groceries: 2, dining: 2, gasTransit: 2 },
        sobeysGroceriesRate: 3,
        groceryExcludesCostco: true,
    },
    'scotiabank-scene-visa-card': {
        base: 1,
        sobeysGroceriesRate: 2,
    },
    'scotiabank-scene-plus-visa-card-for-students': {
        base: 1,
        sobeysGroceriesRate: 2,
    },
    'scotia-momentum-visa-infinite-plus-card': {
        base: 1,
        rates: { groceries: 4, recurring: 4, gasTransit: 2, dining: 1.5 }, // 2% on food delivery subset of dining
        groceryExcludesCostco: true,
        caps: [
            { categories: ['groceries', 'recurring'], annualCap: 25000 },
            { categories: ['gasTransit'], annualCap: 25000 },
        ],
        note: '4% on groceries & recurring bills (up to $25k/yr combined), 2% on gas/transit/food delivery (up to $25k/yr).',
    },
    'scotia-momentum-visa-card': {
        base: 1,
        rates: { groceries: 2, gasTransit: 2, recurring: 2, drugstore: 2 },
        groceryExcludesCostco: true,
    },
    'scotia-momentum-visa-card-for-students': {
        base: 1,
        rates: { groceries: 2, gasTransit: 2, recurring: 2, drugstore: 2 },
        groceryExcludesCostco: true,
    },
    'scotia-momentum-no-fee-visa-card': {
        base: 0.5,
        rates: { groceries: 1, gasTransit: 1, recurring: 1, drugstore: 1 },
        caps: [{ categories: ['groceries', 'gasTransit', 'recurring', 'drugstore'], annualCap: 15000 }],
    },
    'scotia-momentum-no-fee-visa-card-for-students': {
        base: 0.5,
        rates: { groceries: 1, gasTransit: 1, recurring: 1, drugstore: 1 },
        caps: [{ categories: ['groceries', 'gasTransit', 'recurring', 'drugstore'], annualCap: 15000 }],
    },
    'scotia-momentum-mastercard-credit-card': {
        base: 0.5,
        rates: { groceries: 1, gasTransit: 1, recurring: 1, drugstore: 1 },
    },

    // --- Rogers Bank ---
    'rogers-red-world-elite-mastercard': {
        base: 1.5,
        rates: { foreign: 3 }, // 3% on USD purchases (note shown)
        rogersRates: { base: 2, foreign: 3 },
        note: '2% flat with Rogers/Fido/Shaw (1.5% without), 3% on USD purchases. Redeeming toward Rogers/Fido/Shaw bills adds a 1.5x redemption bonus (effective 3%).',
    },
    'rogers-red-mastercard': {
        base: 1,
        rates: { foreign: 2 },
        rogersRates: { base: 2, foreign: 2 },
        note: '2% flat with Rogers/Fido/Shaw (1% CAD / 2% USD without). Accepted at Costco.',
    },
    'rogers-red-world-mastercard': {
        base: 1,
        rates: { foreign: 2 },
        rogersRates: { base: 2, foreign: 2 },
        note: '2% flat with Rogers/Fido/Shaw (1% CAD / 2% USD without).',
    },
    'rogers-red-world-legend-mastercard': {
        base: 1.5,
        rogersRates: { base: 2 },
        note: '2% globally with Rogers/Fido/Shaw (1.5% without), no annual cap.',
    },

    // --- Tangerine ---
    'tangerine-money-back-credit-card': {
        base: 0.5,
        dynamicTopCategories: {
            count: 2,
            countWithSavings: 3,
            rate: 2,
            eligible: ['groceries', 'dining', 'gasTransit', 'recurring', 'drugstore'],
        },
        note: 'Automatically picks your top 2 categories at 2% (3 with a Tangerine Savings account); 0.5% elsewhere.',
    },
    'tangerine-money-back-world-mastercard': {
        base: 0.5,
        dynamicTopCategories: {
            count: 2,
            countWithSavings: 3,
            rate: 2,
            eligible: ['groceries', 'dining', 'gasTransit', 'recurring', 'drugstore'],
        },
        note: 'Automatically picks your top 2 categories at 2% (3 with a Tangerine Savings account); 0.5% elsewhere.',
    },

    // --- CIBC ---
    'cibc-dividend-visa-infinite-card': {
        base: 1,
        rates: { groceries: 4, gasTransit: 3, dining: 2, recurring: 2 }, // 4% gas/EV, 2% transit -> 3% blended
        groceryExcludesCostco: true,
        caps: [{ categories: ['groceries', 'gasTransit', 'dining', 'recurring'], annualCap: 20000 }],
        note: '4% groceries & gas/EV, 2% dining, transit & recurring bills (up to $20k/yr bonus spend), then 1%.',
    },
    'cibc-dividend-platinum-visa-card': {
        base: 1,
        rates: { groceries: 3, gasTransit: 2.5, dining: 2, recurring: 2 },
        groceryExcludesCostco: true,
        caps: [{ categories: ['groceries', 'gasTransit', 'dining', 'recurring'], annualCap: 20000 }],
    },
    'cibc-dividend-visa-card': {
        base: 0.5,
        rates: { groceries: 2, gasTransit: 1, dining: 1, recurring: 1 },
        groceryExcludesCostco: true,
    },
    'cibc-dividend-visa-card-for-students': {
        base: 0.5,
        rates: { groceries: 2, gasTransit: 1, dining: 1, recurring: 1 },
        groceryExcludesCostco: true,
    },
    'cibc-costco-mastercard': {
        base: 1,
        rates: { dining: 3, gasTransit: 2.5 }, // 3% Costco gas, 2% other gas
        note: '3% restaurants & Costco gas, 2% other gas & Costco.ca, 1% at Costco warehouse & everywhere else.',
    },
    'cibc-aeroplan-visa-infinite-card': {
        base: 1,
        rates: { groceries: 1.5, gasTransit: 1.5, travel: 1.25 },
        groceryExcludesCostco: true,
        note: '1.5x groceries, gas/EV & direct Air Canada; free first checked bag on Air Canada.',
    },
    'cibc-aeroplan-visa-infinite-privilege-card': {
        base: 1.25,
        rates: { groceries: 1.5, gasTransit: 1.5, dining: 1.5, travel: 1.75 },
        note: '2x Air Canada, 1.5x groceries/gas/dining/travel, 1.25x everywhere else.',
    },
    'cibc-aeroplan-visa-card': {
        base: 0.67,
        rates: { groceries: 1, gasTransit: 1, travel: 1 },
    },
    'cibc-aeroplan-visa-card-for-students': {
        base: 0.67,
        rates: { groceries: 1, gasTransit: 1, travel: 1 },
    },
    'cibc-aventura-visa-infinite-card': {
        base: 1,
        rates: { groceries: 1.5, gasTransit: 1.5, drugstore: 1.5, travel: 1.5 },
        groceryExcludesCostco: true,
    },
    'cibc-aventura-gold-visa-card': {
        base: 1,
        rates: { groceries: 1.5, gasTransit: 1.5, drugstore: 1.5, travel: 1.5 },
        groceryExcludesCostco: true,
    },
    'cibc-aventura-visa-infinite-privilege-card': {
        base: 1.25,
        rates: { groceries: 2, gasTransit: 2, dining: 2, travel: 2.5 },
    },
    'cibc-aventura-visa-card': {
        base: 0.5,
        rates: { groceries: 1, gasTransit: 1, drugstore: 1, travel: 1 },
    },
    'cibc-aventura-visa-card-for-students': {
        base: 0.5,
        rates: { groceries: 1, gasTransit: 1, drugstore: 1, travel: 1 },
    },

    // --- TD ---
    'td-cash-back-visa-infinite-card': {
        base: 1,
        rates: { groceries: 3, gasTransit: 3, recurring: 3 },
        groceryExcludesCostco: true,
        caps: [
            { categories: ['groceries'], annualCap: 15000 },
            { categories: ['gasTransit'], annualCap: 15000 },
            { categories: ['recurring'], annualCap: 15000 },
        ],
        note: '3% on groceries, gas/EV/transit, and recurring bills (up to $15k/yr each), 1% elsewhere.',
    },
    'td-cash-back-visa-card': {
        base: 0.5,
        rates: { groceries: 1, gasTransit: 1, recurring: 1 },
    },
    'td-first-class-travel-visa-infinite-card': {
        base: 2,
        rates: { groceries: 6, dining: 6, gasTransit: 4, recurring: 4, travel: 5 }, // 8x Expedia For TD, 2x other travel -> 5x blended
        groceryExcludesCostco: true,
        caps: [{ categories: ['groceries', 'dining', 'gasTransit', 'recurring'], annualCap: 25000 }],
        note: '8x Expedia For TD, 6x groceries & dining, 4x recurring bills & public transit, 2x elsewhere (worth 0.5¢/pt on Expedia For TD).',
    },
    'td-platinum-travel-visa-card': {
        base: 1.5,
        rates: { groceries: 4.5, dining: 4.5, gasTransit: 3, recurring: 3, travel: 4 },
        groceryExcludesCostco: true,
    },
    'td-rewards-visa-card': {
        base: 1,
        rates: { groceries: 3, dining: 3, gasTransit: 2, recurring: 2, travel: 2.5 },
        groceryExcludesCostco: true,
    },
    'td-aeroplan-visa-infinite-card': {
        base: 1,
        rates: { groceries: 1.5, gasTransit: 1.5, travel: 1.25 },
        groceryExcludesCostco: true,
        caps: [{ categories: ['groceries', 'gasTransit', 'travel'], annualCap: 80000 }],
        note: '1.5x groceries, gas/EV & direct Air Canada; free first checked bag on Air Canada.',
    },
    'td-aeroplan-visa-infinite-privilege-credit-card': {
        base: 1.25,
        rates: { groceries: 1.5, gasTransit: 1.5, dining: 1.5, travel: 1.75 },
    },
    'td-aeroplan-visa-platinum-credit-card': {
        base: 0.67,
        rates: { groceries: 1, gasTransit: 1, travel: 1 },
    },

    // --- RBC ---
    'rbc-cash-back-preferred-world-elite-mastercard': {
        base: 1,
        rates: { groceries: 3, dining: 3, gasTransit: 3, recurring: 1.5 }, // 3% streaming subset
        groceryExcludesCostco: true,
        note: '3% groceries, dining, gas/EV/transit & streaming, 1% everywhere else. Accepted at Costco (1%).',
    },
    'rbc-cash-back-mastercard': {
        base: 0.5,
        rates: { groceries: 2, gasTransit: 1 },
        groceryExcludesCostco: true,
        caps: [{ categories: ['groceries'], annualCap: 6000 }],
    },
    'rbc-ion-plus-visa': {
        base: 1,
        rates: { groceries: 3, dining: 3, gasTransit: 3, recurring: 1.5 },
        groceryExcludesCostco: true,
        note: '3x Avion points on groceries, dining, gas/rides & streaming for $48/yr (redemption value improves if paired with an Avion Infinite card).',
    },
    'rbc-ion-visa': {
        base: 1,
        rates: { groceries: 1.5, gasTransit: 1.5, recurring: 1.25 },
        groceryExcludesCostco: true,
    },
    'rbc-avion-visa-infinite': {
        base: 1,
        rates: { travel: 1.25 },
    },
    'rbc-avion-visa-infinite-privilege': {
        base: 1.25,
        rates: { travel: 1.25 },
    },
    'rbc-avion-visa-platinum': {
        base: 1,
        rates: { travel: 1 },
    },
    'rbc-british-airways-visa-infinite': {
        base: 1,
        rates: { dining: 2, travel: 2 },
    },
    'westjet-rbc-world-elite-mastercard': {
        base: 1.5,
        rates: { groceries: 2, gasTransit: 2, travel: 2 },
        groceryExcludesCostco: true,
        note: '2x groceries, gas/transit & WestJet, 1.5x everywhere else. Annual companion voucher not priced in.',
    },
    'westjet-rbc-mastercard': {
        base: 1,
        rates: { dining: 1.5, travel: 1.5 },
    },

    // --- BMO ---
    'bmo-cashback-world-elite-mastercard': {
        base: 1,
        rates: { groceries: 5, gasTransit: 3.5, recurring: 2 }, // 4% transit ($300/mo), 3% gas ($300/mo)
        groceryExcludesCostco: true,
        caps: [
            { categories: ['groceries'], annualCap: 6000 }, // $500/mo
            { categories: ['gasTransit'], annualCap: 7200 }, // $300/mo gas + $300/mo transit
            { categories: ['recurring'], annualCap: 6000 }, // $500/mo
        ],
        note: '5% groceries (up to $500/mo), 4% transit ($300/mo), 3% gas ($300/mo), 2% recurring ($500/mo), 1% elsewhere.',
    },
    'bmo-cashback-mastercard': {
        base: 0.5,
        rates: { groceries: 3, recurring: 1 },
        groceryExcludesCostco: true,
        caps: [
            { categories: ['groceries'], annualCap: 6000 },
            { categories: ['recurring'], annualCap: 6000 },
        ],
        note: '3% groceries (up to $500/mo), 1% recurring ($500/mo), 0.5% elsewhere ($0 annual fee).',
    },
    'student-bmo-cashback-mastercard': {
        base: 0.5,
        rates: { groceries: 3, recurring: 1 },
        groceryExcludesCostco: true,
        caps: [
            { categories: ['groceries'], annualCap: 6000 },
            { categories: ['recurring'], annualCap: 6000 },
        ],
    },
    'bmo-eclipse-visa-infinite-card': {
        base: 1,
        rates: { groceries: 5, dining: 5, gasTransit: 5 },
        groceryExcludesCostco: true,
        caps: [
            { categories: ['groceries'], annualCap: 6000 },
            { categories: ['dining'], annualCap: 6000 },
            { categories: ['gasTransit'], annualCap: 6000 },
        ],
        note: '5x BMO Rewards on groceries, dining & gas/transit (up to $6k/yr per category). $50 annual lifestyle credit not auto-added.',
    },
    'bmo-eclipse-visa-infinite-privilege-card': {
        base: 1,
        rates: { groceries: 5, dining: 5, gasTransit: 5, drugstore: 5, travel: 5 },
        groceryExcludesCostco: true,
        note: '$200 annual lifestyle credit not auto-added to base spend math.',
    },
    'bmo-eclipse-rise-visa-card': {
        base: 0.5,
        rates: { groceries: 2.5, dining: 2.5, recurring: 2.5 },
        groceryExcludesCostco: true,
        caps: [
            { categories: ['groceries'], annualCap: 5000 },
            { categories: ['dining'], annualCap: 5000 },
            { categories: ['recurring'], annualCap: 5000 },
        ],
    },
    'bmo-ascend-world-elite-mastercard': {
        base: 1,
        rates: { travel: 5, dining: 3, recurring: 3 },
        caps: [
            { categories: ['travel'], annualCap: 15000 },
            { categories: ['dining'], annualCap: 10000 },
            { categories: ['recurring'], annualCap: 10000 },
        ],
    },
    'bmo-viporter-world-elite-mastercard': {
        base: 1,
        rates: { groceries: 2, dining: 2, gasTransit: 2, travel: 2.5 },
        groceryExcludesCostco: true,
    },
    'bmo-blue-rewards-world-elite-mastercard': {
        base: 1,
        rates: { groceries: 2, gasTransit: 2 },
    },
    'bmo-blue-rewards-mastercard': {
        base: 0.5,
        rates: { groceries: 1, gasTransit: 1 },
    },

    // --- MBNA ---
    'mbna-rewards-world-elite-mastercard': {
        base: 1,
        rates: { groceries: 5, dining: 5, recurring: 5 },
        groceryExcludesCostco: true,
        caps: [
            { categories: ['groceries'], annualCap: 50000 },
            { categories: ['dining'], annualCap: 50000 },
            { categories: ['recurring'], annualCap: 50000 },
        ],
        note: '5x groceries, dining, household utilities & memberships (up to $50k/yr each) + 10% birthday bonus (not added to base floor). Accepted at Costco (1x).',
    },
    'mbna-rewards-platinum-plus-mastercard': {
        base: 1,
        rates: { groceries: 2, dining: 2, recurring: 2 },
        groceryExcludesCostco: true,
        caps: [
            { categories: ['groceries'], annualCap: 10000 },
            { categories: ['dining'], annualCap: 10000 },
            { categories: ['recurring'], annualCap: 10000 },
        ],
    },
    'mbna-smart-cash-world-mastercard': {
        base: 1,
        rates: { groceries: 2, gasTransit: 2 },
        groceryExcludesCostco: true,
        caps: [{ categories: ['groceries', 'gasTransit'], annualCap: 6000 }],
    },
    'mbna-smart-cash-platinum-plus-mastercard': {
        base: 0.5,
        rates: { groceries: 2, gasTransit: 2 },
        groceryExcludesCostco: true,
        caps: [{ categories: ['groceries', 'gasTransit'], annualCap: 6000 }],
    },

    // --- National Bank ---
    'national-bank-world-elite-mastercard': {
        base: 1,
        rates: { groceries: 5, dining: 5, gasTransit: 2, recurring: 2 },
        groceryExcludesCostco: true,
        caps: [{ categories: ['groceries', 'dining'], annualCap: 30000 }], // $2,500/mo total spend cap
        note: '5x groceries & dining up to $2,500/mo total spend, 2x gas/EV & recurring. Up to $150/yr travel fee refunds not auto-added.',
    },
    'national-bank-platinum-mastercard': {
        base: 1,
        rates: { groceries: 2, dining: 2, gasTransit: 1.5, recurring: 1.5 },
        groceryExcludesCostco: true,
        caps: [{ categories: ['groceries', 'dining'], annualCap: 12000 }],
    },
    'national-bank-world-mastercard': {
        base: 1.25,
    },
    'national-bank-echo-cashback-mastercard': {
        base: 1,
        rates: { groceries: 1.5, gasTransit: 1.5 },
        caps: [{ categories: ['groceries', 'gasTransit'], annualCap: 25000 }],
    },
    'national-bank-mycredit-mastercard': {
        base: 0.5,
        rates: { dining: 1, recurring: 1 },
    },
    'national-bank-allure-mastercard': {
        base: 0.5,
    },

    // --- Desjardins ---
    'desjardins-cash-back-world-elite-mastercard': {
        base: 1,
        rates: { groceries: 4, dining: 3, gasTransit: 2 },
        groceryExcludesCostco: true,
        caps: [
            { categories: ['groceries'], annualCap: 10000 },
            { categories: ['dining'], annualCap: 6000 },
        ],
    },
    'desjardins-odyssey-world-elite-mastercard': {
        base: 1,
        rates: { groceries: 3, dining: 3, travel: 2, gasTransit: 2 },
        groceryExcludesCostco: true,
        caps: [
            { categories: ['groceries'], annualCap: 10000 },
            { categories: ['dining'], annualCap: 6000 },
            { categories: ['travel'], annualCap: 20000 },
        ],
    },
    'desjardins-odyssey-visa-infinite-privilege': {
        base: 1.5,
        rates: { dining: 4, groceries: 3, travel: 3, gasTransit: 3 },
        caps: [{ categories: ['travel'], annualCap: 25000 }],
    },
    'desjardins-odyssey-gold-visa': {
        base: 1,
        rates: { dining: 2, recurring: 2, travel: 2 },
        caps: [
            { categories: ['dining'], annualCap: 6000 },
            { categories: ['recurring'], annualCap: 6000 },
            { categories: ['travel'], annualCap: 15000 },
        ],
    },
    'desjardins-cash-back-mastercard': {
        base: 0.5,
        rates: { dining: 2, recurring: 2 },
        caps: [
            { categories: ['dining'], annualCap: 3600 },
            { categories: ['recurring'], annualCap: 3600 },
        ],
    },
    'desjardins-cash-back-visa': {
        base: 0.5,
        rates: { dining: 2, recurring: 2 },
        caps: [
            { categories: ['dining'], annualCap: 3600 },
            { categories: ['recurring'], annualCap: 3600 },
        ],
    },
    'desjardins-bonus-visa': {
        base: 0.5,
        rates: { dining: 2, recurring: 2 },
        caps: [
            { categories: ['dining'], annualCap: 3600 },
            { categories: ['recurring'], annualCap: 3600 },
        ],
    },

    // --- Simplii, PC Financial, Triangle, Home Trust, Brim, Store cards ---
    'simplii-financial-cash-back-visa': {
        base: 0.5,
        rates: { dining: 4, groceries: 1.5, gasTransit: 1.5, drugstore: 1.5, recurring: 1.5 },
        groceryExcludesCostco: true,
        caps: [
            { categories: ['dining'], annualCap: 5000 },
            { categories: ['groceries', 'gasTransit', 'drugstore', 'recurring'], annualCap: 15000 },
        ],
        note: '4% restaurants/bars/coffee up to $5k/yr, 1.5% groceries/gas/drugstores/bills up to $15k/yr ($0 fee; requires Simplii bank account; not in Quebec).',
    },
    'pc-world-elite-mastercard': {
        base: 10, // 10 pts/$1 = 1%
        rates: { drugstore: 30 }, // 45 pts at Shoppers, 10 elsewhere -> 30 conservative blended
        loblawsGroceriesRate: 30, // 30 pts/$1 = 3% at PC / Loblaws / No Frills
        groceryExcludesCostco: true,
        note: '30 pts/$1 (3%) at Loblaws/No Frills/Superstore, 45 pts/$1 (4.5%) at Shoppers Drug Mart, 10 pts/$1 (1%) elsewhere.',
    },
    'pc-world-mastercard': {
        base: 10,
        rates: { drugstore: 25 },
        loblawsGroceriesRate: 20,
        groceryExcludesCostco: true,
    },
    'pc-mastercard': {
        base: 10,
        rates: { drugstore: 18 },
        loblawsGroceriesRate: 10,
        groceryExcludesCostco: true,
    },
    'triangle-world-elite-mastercard': {
        base: 1,
        rates: { groceries: 3 },
        groceryExcludesCostco: true,
        caps: [{ categories: ['groceries'], annualCap: 12000 }],
        note: '3% CT Money on groceries up to $12k/yr (excludes Costco & Walmart), 4% at Canadian Tire family stores, plus free roadside assistance.',
    },
    'triangle-mastercard': {
        base: 0.5,
        rates: { groceries: 1.5 },
        groceryExcludesCostco: true,
        caps: [{ categories: ['groceries'], annualCap: 12000 }],
    },
    'home-trust-preferred-visa': {
        base: 1,
        rates: { foreign: 0 }, // No cash back on foreign currency purchases, 0% FX fee
        note: '1% CAD cash back + 0% FX fee for $0 annual fee (foreign purchases earn 0% cash back; not available in Quebec).',
    },
    'brim-world-elite-mastercard': {
        base: 1,
        note: '1% base earn, 1.5% FX fee (saves 1% vs typical 2.5% FX cards).',
    },
    'brim-mastercard': {
        base: 0.5,
        note: '0.5% base earn, 1.5% FX fee ($0 annual fee).',
    },
    'walmart-rewards-mastercard': {
        base: 1,
        note: '3% in Walmart Reward Dollars at Walmart/Walmart.ca, 1% everywhere else.',
    },
    'amazon-ca-rewards-mastercard': {
        base: 1,
        rates: { foreign: 2.5 }, // Prime rate; non-Prime is 1%
        note: '2.5% at Amazon.ca & on foreign currency with Prime (1.5% / 1% without Prime), 1% elsewhere.',
    },

    // --- Cards added December 2026 ---
    'marriott-bonvoy-bright-american-express-card': {
        base: 1.25,
        rates: { dining: 2, travel: 3 },
        note: 'Upcoming Bonvoy card: 3x Marriott hotels, 2x dining, 1.25x elsewhere. Launch scheduled February 9, 2027.',
    },
    'hilton-honors-american-express-card': {
        base: 2,
        rates: { groceries: 4, dining: 4, gasTransit: 4, travel: 6 },
        note: '6x Hilton stays, 4x gas/grocery/dining in Canada, 2x elsewhere.',
    },
    'capital-one-quicksilver-world-elite-mastercard': {
        base: 1,
        rates: { groceries: 3, gasTransit: 3, foreign: 1 },
        note: '3% groceries, gas and EV charging, 1% elsewhere, 0% FX fee.',
    },
    'capital-one-quicksilver-world-mastercard': {
        base: 1,
        rates: { groceries: 3, gasTransit: 3, foreign: 1 },
        note: '3% groceries, gas and EV charging, 1% elsewhere, 0% FX fee.',
    },
    'wealthsimple-visa-infinite-1-credit-card-beta': {
        base: 1,
        note: 'Invite-only beta: 1% cash back on CAD purchases, $0 annual fee.',
    },
    'united-mileageplus-neo-world-elite-mastercard': {
        base: 0.75,
        rates: { dining: 1, groceries: 1, travel: 1.25 },
        note: '1.25x United/Star Alliance, 1x dining and groceries, 0.75x elsewhere.',
    },
    'tangerine-rewards-world-elite-mastercard': {
        base: 1,
        rates: { groceries: 1.5, dining: 1.5, gasTransit: 1.5, recurring: 1.5, drugstore: 1.5, travel: 1.5, foreign: 1.5 },
        note: '1.5x Scene+ in 3 chosen Accelerator Categories, 1x elsewhere.',
    },
    'wealthsimple-visa-infinite-plus-credit-card': {
        base: 2,
        rates: { foreign: 2 },
        note: '2% cash back on CAD purchases, 0% FX fee. Waitlist applies.',
    },
    'wealthsimple-visa-infinite-privilege-credit-card': {
        base: 2,
        rates: { foreign: 2 },
        note: '2% cash back on CAD purchases, 0% FX fee, lounge passes. Waitlist applies.',
    },
    'cibc-adapta-mastercard': {
        base: 1,
        rates: { groceries: 1.5, dining: 1.5, gasTransit: 1.5, travel: 2 },
        note: '1.5x Adapta Points in top monthly categories, 2x CIBC by Expedia, 1x elsewhere.',
    },
    'bmo-viporter-mastercard': {
        base: 0.5,
        rates: { travel: 1, groceries: 1, dining: 1, gasTransit: 1 },
        note: '2x VIPorter on Porter purchases, 1x everyday travel/grocery/dining/hotels, 0.5x elsewhere.',
    },
    'bmo-cashback-world-elite-business-mastercard': {
        base: 1.25,
        rates: { gasTransit: 5, recurring: 4 },
        note: 'Business card: 5% gas/EV, 4% recurring, 3% business expenses, 1.25% elsewhere.',
    },
    'neo-mastercard': {
        base: 0.5,
        note: 'Entry Neo card: partner cash-back offers; secured option available.',
    },
    'neo-world-mastercard': {
        base: 0.5,
        rates: { groceries: 2, gasTransit: 2, recurring: 2, dining: 2 },
        note: 'Selectable 2% Gas & Grocery or Shop & Dine styles, or 1% Everywhere.',
    },
    'neo-world-elite-mastercard': {
        base: 1,
        rates: { groceries: 5, recurring: 4, gasTransit: 3 },
        note: 'Gas & Grocery style: 5% groceries, 4% recurring bills, 3% gas, 1% elsewhere.',
    },
    'cathay-world-elite-mastercard-powered-by-neo': {
        base: 1,
        rates: { travel: 4, foreign: 2 },
        note: '4x Asia Miles on Cathay, 2x foreign-currency spend, 1x in Canada.',
    },
    'capital-one-smart-rewards-mastercard': {
        base: 0.5,
        note: 'Payment rewards card; purchase earn is modest. Confirm live redemption rules.',
    },
    'capital-one-guaranteed-mastercard': {
        base: 0,
        note: 'Credit-building card with no rewards program.',
    },
    'capital-one-guaranteed-secured-mastercard': {
        base: 0,
        note: 'Secured credit-building card with no rewards program.',
    },
    'walmart-rewards-world-mastercard': {
        base: 1,
        note: '3% Walmart Reward Dollars at Walmart/Walmart.ca, 1% elsewhere.',
    },
    'scotiagold-passport-visa': {
        base: 1,
        note: '1 Scene+ per $1 everyday, plus Casa housing-bill earn when conditions are met.',
    },
    'american-express-essential-credit-card': {
        base: 0,
        note: 'Low-interest card with no rewards program.',
    },
    'home-trust-secured-visa': {
        base: 0,
        note: 'Secured Visa with no rewards program. Not available in Quebec.',
    },
};

/** Fallback base earn rate if a new card is added to the sheet before a profile is written. */
function fallbackProfile(card: CreditCard): CardEarnProfile {
    const text = `${card.features} ${card.featuresDetailed}`;
    const isCash = card.rewardsProgram.trim().toLowerCase() === 'cash back';
    const match = isCash
        ? text.match(/(\d+(?:\.\d+)?)\s*%\s+(?:cash ?back\s+)?on\s+(?:all\s+)?(?:other|everything else)/i)
        : text.match(/(\d+(?:\.\d+)?)\s*(?:x|points?)\s*(?:per \$1\s+)?on\s+(?:all\s+)?(?:other|everything else)/i);
    const base = match ? Math.min(parseFloat(match[1]) || 1, 2) : 1;
    return { base };
}

// ---------------------------------------------------------------------------
// Income, FX, and First-Year Fee helpers derived from live card records
// ---------------------------------------------------------------------------

export function minPersonalIncomeForCard(card: CreditCard): number {
    const text = `${card.cardEligibility} ${card.featuresDetailed}`.replace(/,/g, '');
    const personal = text.match(/\$(\d{5,6})\s*(?:minimum\s+)?(?:annual\s+)?(?:personal|individual)/i)
        || text.match(/(?:personal|individual)\s+(?:annual\s+)?income\s+of\s+(?:at\s+least\s+)?\$(\d{5,6})/i);
    if (personal) {
        return parseInt(personal[1], 10);
    }
    const name = card.creditCardName.toLowerCase();
    if (/infinite privilege/.test(name)) return 150000;
    if (/world elite|world legend/.test(name)) return 80000;
    if (/visa infinite/.test(name)) return 60000;
    return 0;
}

const FIRST_YEAR_WAIVER =
    /first[- ]year\s+(?:annual\s+)?fee\s+(?:waiver|waived|rebate|rebated|free)|annual\s+fee\s+rebated\s+for\s+the\s+first\s+year|fee\s+waived\s+for\s+the\s+first\s+year|first\s+year\s+free|\bfyf\b/i;

export function hasFirstYearFeeWaiver(card: CreditCard): boolean {
    if (card.annualFee <= 0) return false;
    const text = `${card.annualFeeDetail} ${card.welcomeBonus} ${card.welcomeBonusDetailed}`;
    return FIRST_YEAR_WAIVER.test(text);
}

export function effectiveFxFeePercent(card: CreditCard): number {
    const parsed = statedForeignTransactionFee(card).percent;
    if (parsed !== null) return parsed;
    return 2.5; // Standard Canadian card FX markup when unstated
}

export function estimatedWelcomeBonusCad(
    card: CreditCard,
    centsPerPoint: number,
    now: Date = new Date(),
): number {
    const deadline = offerDeadline(card);
    if (deadline && deadline.getTime() < now.getTime()) {
        return 0;
    }
    const directDollar = offerDollarValue(card);
    if (directDollar > 0) {
        return directDollar;
    }
    // Points-only welcome bonus (e.g., "50,000 Avios", "up to 25,000 bonus points")
    const text = `${card.welcomeBonusValue} ${card.welcomeBonus}`;
    const ptsMatch = text.match(/(\d{1,3}(?:,\d{3})+)\s+(?:bonus\s+)?(?:[A-Za-zÀ-ÿ+]+\s+){0,3}?(?:points?|avios|miles)/i);
    if (ptsMatch) {
        const pts = parseInt(ptsMatch[1].replace(/,/g, ''), 10);
        if (Number.isFinite(pts) && pts > 0 && pts <= 500000) {
            return Math.round((pts * centsPerPoint) / 100);
        }
    }
    return 0;
}

// ---------------------------------------------------------------------------
// Core single-card calculation
// ---------------------------------------------------------------------------

export interface CategoryBreakdownItem {
    category: SpendCategoryId;
    label: string;
    annualSpend: number;
    effectiveRate: number;
    rateDisplay: string;
    capHit: boolean;
    dollarsEarned: number;
}

export interface CalculatedCardResult {
    card: CreditCard;
    network: string;
    programLabel: string;
    centsPerPoint: number;
    isCashBack: boolean;
    annualGrossRewards: number;
    annualFxCost: number;
    annualFee: number;
    firstYearFeeWaived: boolean;
    welcomeBonusValue: number;
    netValue: number;
    effectiveReturnPct: number;
    minPersonalIncome: number;
    fxFeePercent: number;
    selectedDynamicCategories: SpendCategoryId[];
    breakdown: CategoryBreakdownItem[];
    note?: string;
    /** Warning shown if card has merchant acceptance friction for this user (e.g., Amex at Loblaws/Costco). */
    acceptanceWarning?: string;
}

function formatRateUnit(rate: number, isCashBack: boolean): string {
    const rounded = Math.round(rate * 100) / 100;
    const str = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0$/, '');
    return isCashBack ? `${str}%` : `${str}x`;
}

function resolvedCategoryRates(
    card: CreditCard,
    profile: CardEarnProfile,
    inputs: SpendCalcInputs,
): { rates: Record<SpendCategoryId, number>; dynamicPicked: SpendCategoryId[]; acceptanceWarning?: string } {
    const base = inputs.isRogersCustomer && profile.rogersRates ? profile.rogersRates.base : profile.base;
    const rates: Record<SpendCategoryId, number> = {
        groceries: base,
        dining: base,
        gasTransit: base,
        recurring: base,
        travel: base,
        drugstore: base,
        foreign: base,
        other: base,
    };

    if (profile.rates) {
        for (const [k, v] of Object.entries(profile.rates)) {
            if (typeof v === 'number') {
                rates[k as SpendCategoryId] = v;
            }
        }
    }

    if (inputs.isRogersCustomer && profile.rogersRates?.foreign !== undefined) {
        rates.foreign = profile.rogersRates.foreign;
    }

    // Primary grocer adjustments
    const network = cardNetwork(card);
    let acceptanceWarning: string | undefined;

    if (inputs.primaryGrocer === 'sobeys' && profile.sobeysGroceriesRate !== undefined) {
        rates.groceries = profile.sobeysGroceriesRate;
    } else if (inputs.primaryGrocer === 'loblaws') {
        if (profile.loblawsGroceriesRate !== undefined) {
            rates.groceries = profile.loblawsGroceriesRate;
        }
        if (network === 'American Express') {
            rates.groceries = 0;
            acceptanceWarning = 'Loblaws & No Frills do not accept American Express — grocery spend is set to $0 earned on this card.';
        }
    } else if (inputs.primaryGrocer === 'costco') {
        if (network !== 'Mastercard') {
            rates.groceries = 0;
            acceptanceWarning = 'Costco warehouses in Canada accept Mastercard only — grocery spend is set to $0 earned on this card.';
        } else if (profile.groceryExcludesCostco) {
            rates.groceries = base;
            acceptanceWarning = 'Costco codes as a wholesale club, not grocery — grocery spend earns the base rate on this Mastercard.';
        }
    }

    // Dynamic category cards (Tangerine)
    let dynamicPicked: SpendCategoryId[] = [];
    if (profile.dynamicTopCategories) {
        const dyn = profile.dynamicTopCategories;
        const slots = inputs.hasTangerineSavings && dyn.countWithSavings ? dyn.countWithSavings : dyn.count;
        const ranked = [...dyn.eligible]
            .filter((cat) => (inputs.spend[cat] || 0) > 0)
            .sort((a, b) => (inputs.spend[b] || 0) - (inputs.spend[a] || 0))
            .slice(0, slots);
        dynamicPicked = ranked;
        for (const cat of ranked) {
            // Costco wholesale club doesn't trigger Tangerine's Grocery 2% category
            if (cat === 'groceries' && inputs.primaryGrocer === 'costco') continue;
            rates[cat] = dyn.rate;
        }
    }

    return { rates, dynamicPicked, acceptanceWarning };
}

export function calculateCardValue(
    card: CreditCard,
    inputs: SpendCalcInputs,
    now: Date = new Date(),
): CalculatedCardResult | null {
    const progKey = (card.rewardsProgram || '').trim().toLowerCase();
    const cpp = getEffectiveCentsPerPoint(card.rewardsProgram, inputs.customPointValues);
    if (cpp === null) return null;

    const isCashBack = progKey === 'cash back';
    const profile = CARD_EARN_PROFILES[card.slug] ?? fallbackProfile(card);
    const { rates, dynamicPicked, acceptanceWarning } = resolvedCategoryRates(card, profile, inputs);

    // Annual spend per category
    const annualSpend: Record<SpendCategoryId, number> = {
        groceries: (inputs.spend.groceries || 0) * 12,
        dining: (inputs.spend.dining || 0) * 12,
        gasTransit: (inputs.spend.gasTransit || 0) * 12,
        recurring: (inputs.spend.recurring || 0) * 12,
        travel: (inputs.spend.travel || 0) * 12,
        drugstore: (inputs.spend.drugstore || 0) * 12,
        foreign: (inputs.spend.foreign || 0) * 12,
        other: (inputs.spend.other || 0) * 12,
    };

    const baseRate = inputs.isRogersCustomer && profile.rogersRates ? profile.rogersRates.base : profile.base;
    const capHitByCat = new Set<SpendCategoryId>();
    const earnedDollarsByCat: Record<SpendCategoryId, number> = {
        groceries: 0,
        dining: 0,
        gasTransit: 0,
        recurring: 0,
        travel: 0,
        drugstore: 0,
        foreign: 0,
        other: 0,
    };

    // Track remaining cap per group; allocate cap to highest-rate category first within a combined group
    const cappedCats = new Set<SpendCategoryId>();
    if (profile.caps) {
        for (const group of profile.caps) {
            let remaining = group.annualCap;
            const ordered = [...group.categories].sort((a, b) => rates[b] - rates[a]);
            for (const cat of ordered) {
                cappedCats.add(cat);
                const spend = annualSpend[cat];
                const bonusSpend = Math.min(spend, remaining);
                const overflowSpend = Math.max(0, spend - bonusSpend);
                remaining = Math.max(0, remaining - bonusSpend);
                if (overflowSpend > 0 && rates[cat] > baseRate) {
                    capHitByCat.add(cat);
                }
                const units = bonusSpend * rates[cat] + overflowSpend * baseRate;
                earnedDollarsByCat[cat] = (units * cpp) / 100;
            }
        }
    }

    for (const catMeta of SPEND_CATEGORIES) {
        const cat = catMeta.id;
        if (cappedCats.has(cat)) continue;
        const spend = annualSpend[cat];
        const units = spend * rates[cat];
        earnedDollarsByCat[cat] = (units * cpp) / 100;
    }

    const breakdown: CategoryBreakdownItem[] = SPEND_CATEGORIES.map((catMeta) => {
        const spend = annualSpend[catMeta.id];
        const dollars = earnedDollarsByCat[catMeta.id];
        const effectiveRate = spend > 0 ? (dollars / spend) * 100 : (rates[catMeta.id] * cpp);
        return {
            category: catMeta.id,
            label: catMeta.shortLabel,
            annualSpend: spend,
            effectiveRate,
            rateDisplay: formatRateUnit(rates[catMeta.id], isCashBack),
            capHit: capHitByCat.has(catMeta.id),
            dollarsEarned: dollars,
        };
    });

    const annualGrossRewards = breakdown.reduce((sum, item) => sum + item.dollarsEarned, 0);
    const fxFeePercent = effectiveFxFeePercent(card);
    const annualFxCost = (annualSpend.foreign * fxFeePercent) / 100;

    const feeMath = estimateWelcomeFeeMath(card);
    const firstYearFeeWaived = hasFirstYearFeeWaiver(card);
    const annualFee =
        inputs.horizon === 'year1' && firstYearFeeWaived ? 0 : feeMath.feeUsedForMath;

    const welcomeBonusValue =
        inputs.horizon === 'year1' ? estimatedWelcomeBonusCad(card, cpp, now) : 0;

    const netValue = annualGrossRewards + welcomeBonusValue - annualFee - annualFxCost;
    const totalAnnualSpend = Object.values(annualSpend).reduce((a, b) => a + b, 0);
    const effectiveReturnPct = totalAnnualSpend > 0 ? (netValue / totalAnnualSpend) * 100 : 0;

    const progConfig = getProgramConfig(card.rewardsProgram);

    return {
        card,
        network: cardNetwork(card) ?? 'Card',
        programLabel: progConfig?.label ?? card.rewardsProgram,
        centsPerPoint: cpp,
        isCashBack,
        annualGrossRewards,
        annualFxCost,
        annualFee,
        firstYearFeeWaived,
        welcomeBonusValue,
        netValue,
        effectiveReturnPct,
        minPersonalIncome: minPersonalIncomeForCard(card),
        fxFeePercent,
        selectedDynamicCategories: dynamicPicked,
        breakdown,
        note: profile.note,
        acceptanceWarning,
    };
}

// ---------------------------------------------------------------------------
// Filtering, Ranking & 2-Card Combo Optimizer
// ---------------------------------------------------------------------------

function incomeCeiling(tier: CalcIncomeTier): number {
    switch (tier) {
        case 'under60k':
            return 59999;
        case '60k':
            return 79999;
        case '80k':
            return 149999;
        case '150k':
            return Infinity;
        case 'any':
        default:
            return Infinity;
    }
}

export function filterEligibleCards(cards: CreditCard[], inputs: SpendCalcInputs): CreditCard[] {
    const maxIncome = incomeCeiling(inputs.incomeTier);

    return cards.filter((card) => {
        // USD-billed cards don't compare cleanly against CAD monthly budgets
        if (isUsDollarCard(card)) return false;
        if (!inputs.includeStudentCards && isStudentCard(card)) return false;

        const prog = (card.rewardsProgram || '').trim().toLowerCase();
        if (!prog || prog === 'n/a' || prog === 'none') return false;

        if (inputs.rewardsFilter === 'cash-back' && prog !== 'cash back') return false;
        if (inputs.rewardsFilter === 'points' && prog === 'cash back') return false;

        const ongoingFee = estimateWelcomeFeeMath(card).feeUsedForMath;
        if (inputs.maxFee === '0' && ongoingFee > 0) return false;
        if (inputs.maxFee === '150' && ongoingFee > 150) return false;

        const net = cardNetwork(card);
        if (inputs.networkFilter === 'no-amex' && net === 'American Express') return false;
        if (inputs.networkFilter === 'mastercard' && net !== 'Mastercard') return false;

        if (inputs.incomeTier !== 'any' && minPersonalIncomeForCard(card) > maxIncome) {
            return false;
        }

        return true;
    });
}

export function rankCardsBySpend(
    cards: CreditCard[],
    inputs: SpendCalcInputs,
    now: Date = new Date(),
): CalculatedCardResult[] {
    const eligible = filterEligibleCards(cards, inputs);
    return eligible
        .map((card) => calculateCardValue(card, inputs, now))
        .filter((res): res is CalculatedCardResult => res !== null)
        .sort(
            (a, b) =>
                b.netValue - a.netValue ||
                a.annualFee - b.annualFee ||
                a.card.creditCardName.localeCompare(b.card.creditCardName),
        );
}

export interface ComboAllocation {
    category: SpendCategoryId;
    label: string;
    annualSpend: number;
    assignedTo: 'primary' | 'secondary';
    netDollars: number;
    rateDisplay: string;
}

export interface TwoCardCombo {
    primary: CalculatedCardResult;
    secondary: CalculatedCardResult;
    combinedRewards: number;
    combinedFxCost: number;
    combinedFee: number;
    combinedWelcomeBonus: number;
    combinedNetValue: number;
    gainOverBestSingle: number;
    allocations: ComboAllocation[];
}

/**
 * Finds the highest-net-value 2-card wallet from the top eligible candidates.
 * Routes each spend category to whichever card yields higher net dollars (rewards - FX cost),
 * and requires at least one Visa/Mastercard backup when pairing with an Amex.
 */
export function findBestTwoCardCombo(
    ranked: CalculatedCardResult[],
    inputs: SpendCalcInputs,
): TwoCardCombo | null {
    if (ranked.length < 2) return null;

    const bestSingle = ranked[0];
    // Pool: top 14 overall + top 8 no-fee / backup cards (+ top 6 Mastercards for Costco shoppers)
    const topOverall = ranked.slice(0, 14);
    const topNoFee = ranked.filter((r) => r.annualFee === 0).slice(0, 8);
    const topMastercards =
        inputs.primaryGrocer === 'costco'
            ? ranked.filter((r) => r.network === 'Mastercard').slice(0, 6)
            : [];
    const poolMap = new Map<string, CalculatedCardResult>();
    for (const item of [...topOverall, ...topNoFee, ...topMastercards]) {
        poolMap.set(item.card.slug, item);
    }
    const pool = [...poolMap.values()];

    let bestCombo: TwoCardCombo | null = null;

    for (let i = 0; i < pool.length; i++) {
        for (let j = i + 1; j < pool.length; j++) {
            const a = pool[i];
            const b = pool[j];

            // Don't recommend two Amex cards together (needs Visa/Mastercard backup in Canada)
            if (a.network === 'American Express' && b.network === 'American Express') {
                continue;
            }
            // Costco shoppers need at least one Mastercard in a 2-card wallet
            if (
                inputs.primaryGrocer === 'costco' &&
                a.network !== 'Mastercard' &&
                b.network !== 'Mastercard'
            ) {
                continue;
            }
            // Don't pair student/regular twins with identical issuer & program if one dominates
            if (a.card.issuer === b.card.issuer && a.card.creditCardName.split(' ').slice(0, 2).join(' ') === b.card.creditCardName.split(' ').slice(0, 2).join(' ')) {
                continue;
            }

            let combinedRewards = 0;
            let combinedFxCost = 0;
            let aSpend = 0;
            let bSpend = 0;
            const allocations: ComboAllocation[] = [];

            for (let cIdx = 0; cIdx < SPEND_CATEGORIES.length; cIdx++) {
                const cat = SPEND_CATEGORIES[cIdx];
                const aItem = a.breakdown[cIdx];
                const bItem = b.breakdown[cIdx];
                const spend = aItem.annualSpend;
                if (spend <= 0) continue;

                const aFx = cat.id === 'foreign' ? (spend * a.fxFeePercent) / 100 : 0;
                const bFx = cat.id === 'foreign' ? (spend * b.fxFeePercent) / 100 : 0;
                const aNet = aItem.dollarsEarned - aFx;
                const bNet = bItem.dollarsEarned - bFx;

                if (aNet >= bNet) {
                    combinedRewards += aItem.dollarsEarned;
                    combinedFxCost += aFx;
                    aSpend += spend;
                    allocations.push({
                        category: cat.id,
                        label: cat.shortLabel,
                        annualSpend: spend,
                        assignedTo: 'primary',
                        netDollars: aNet,
                        rateDisplay: aItem.rateDisplay,
                    });
                } else {
                    combinedRewards += bItem.dollarsEarned;
                    combinedFxCost += bFx;
                    bSpend += spend;
                    allocations.push({
                        category: cat.id,
                        label: cat.shortLabel,
                        annualSpend: spend,
                        assignedTo: 'secondary',
                        netDollars: bNet,
                        rateDisplay: bItem.rateDisplay,
                    });
                }
            }

            // Both cards must actually be used
            if (aSpend <= 0 || bSpend <= 0) continue;

            const combinedFee = a.annualFee + b.annualFee;
            const combinedWelcomeBonus = a.welcomeBonusValue + b.welcomeBonusValue;
            const combinedNetValue = combinedRewards + combinedWelcomeBonus - combinedFee - combinedFxCost;
            const gainOverBestSingle = combinedNetValue - bestSingle.netValue;

            // Only surface a 2-card combo if it meaningfully beats the #1 single card
            if (gainOverBestSingle < 25) continue;

            // Order so the card carrying more spend (or higher solo net) is primary
            const swap = bSpend > aSpend;
            const primary = swap ? b : a;
            const secondary = swap ? a : b;
            const finalAllocations = swap
                ? allocations.map((al) => ({
                      ...al,
                      assignedTo: (al.assignedTo === 'primary' ? 'secondary' : 'primary') as 'primary' | 'secondary',
                  }))
                : allocations;

            if (!bestCombo || combinedNetValue > bestCombo.combinedNetValue) {
                bestCombo = {
                    primary,
                    secondary,
                    combinedRewards,
                    combinedFxCost,
                    combinedFee,
                    combinedWelcomeBonus,
                    combinedNetValue,
                    gainOverBestSingle,
                    allocations: finalAllocations,
                };
            }
        }
    }

    return bestCombo;
}

// ---------------------------------------------------------------------------
// Compact URL serialization for shareable calculator links
// ---------------------------------------------------------------------------

const SPEND_PARAM_KEYS: Record<SpendCategoryId, string> = {
    groceries: 'g',
    dining: 'd',
    gasTransit: 't',
    recurring: 'r',
    travel: 'v',
    drugstore: 'p',
    foreign: 'f',
    other: 'o',
};

export function encodeCalculatorParams(inputs: SpendCalcInputs): URLSearchParams {
    const params = new URLSearchParams();
    params.set('mode', 'calculator');
    for (const cat of SPEND_CATEGORIES) {
        const val = Math.max(0, Math.round(inputs.spend[cat.id] || 0));
        if (val !== DEFAULT_MONTHLY_SPEND[cat.id]) {
            params.set(SPEND_PARAM_KEYS[cat.id], String(val));
        }
    }
    if (inputs.horizon !== 'ongoing') params.set('h', inputs.horizon);
    if (inputs.maxFee !== 'any') params.set('fee', inputs.maxFee);
    if (inputs.incomeTier !== 'any') params.set('inc', inputs.incomeTier);
    if (inputs.networkFilter !== 'all') params.set('net', inputs.networkFilter);
    if (inputs.rewardsFilter !== 'all') params.set('rew', inputs.rewardsFilter);
    if (inputs.primaryGrocer !== 'mixed') params.set('gr', inputs.primaryGrocer);
    if (inputs.isRogersCustomer) params.set('rog', '1');
    if (inputs.hasTangerineSavings) params.set('tan', '1');
    if (inputs.includeStudentCards) params.set('stu', '1');

    const customEntries = Object.entries(inputs.customPointValues).filter(
        ([k, v]) => Number.isFinite(v) && v > 0 && PROGRAM_BY_KEY.get(k)?.defaultCents !== v,
    );
    if (customEntries.length > 0) {
        params.set(
            'cpp',
            customEntries.map(([k, v]) => `${k}:${v}`).join(','),
        );
    }
    return params;
}

export function decodeCalculatorParams(params: URLSearchParams): SpendCalcInputs {
    const base = defaultSpendCalcInputs();

    for (const cat of SPEND_CATEGORIES) {
        const raw = params.get(SPEND_PARAM_KEYS[cat.id]);
        if (raw !== null) {
            const parsed = parseInt(raw, 10);
            if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 50000) {
                base.spend[cat.id] = parsed;
            }
        }
    }

    const h = params.get('h');
    if (h === 'year1' || h === 'ongoing') base.horizon = h;

    const fee = params.get('fee');
    if (fee === 'any' || fee === '0' || fee === '150') base.maxFee = fee;

    const inc = params.get('inc');
    if (inc === 'any' || inc === 'under60k' || inc === '60k' || inc === '80k' || inc === '150k') {
        base.incomeTier = inc;
    }

    const net = params.get('net');
    if (net === 'all' || net === 'no-amex' || net === 'mastercard') base.networkFilter = net;

    const rew = params.get('rew');
    if (rew === 'all' || rew === 'cash-back' || rew === 'points') base.rewardsFilter = rew;

    const gr = params.get('gr');
    if (gr === 'mixed' || gr === 'sobeys' || gr === 'loblaws' || gr === 'costco') {
        base.primaryGrocer = gr;
    }

    if (params.get('rog') === '1') base.isRogersCustomer = true;
    if (params.get('tan') === '1') base.hasTangerineSavings = true;
    if (params.get('stu') === '1') base.includeStudentCards = true;

    const cppRaw = params.get('cpp');
    if (cppRaw) {
        for (const pair of cppRaw.split(',')) {
            const idx = pair.lastIndexOf(':');
            if (idx <= 0) continue;
            const key = pair.slice(0, idx);
            const val = parseFloat(pair.slice(idx + 1));
            if (PROGRAM_BY_KEY.has(key) && Number.isFinite(val) && val > 0 && val <= 10) {
                base.customPointValues[key] = val;
            }
        }
    }

    return base;
}

export function totalMonthlySpend(spend: MonthlySpend): number {
    return Object.values(spend).reduce((sum, v) => sum + (Number.isFinite(v) ? v : 0), 0);
}
