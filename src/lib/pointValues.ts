/**
 * Cents-per-point floors published in
 * src/content/guides/credit-card-points-value-canada.md, plus extended
 * calculator metadata (including variable airline/hotel programs such as
 * Aeroplan, CIBC Aventura, WestJet points and Marriott Bonvoy) for
 * /tools/points-value-calculator/.
 *
 * IMPORTANT: `POINT_PROGRAMS` and `centsForCatalogProgram` intentionally remain
 * restricted to the six fixed-floor currencies so automated rankings like
 * /best/groceries/ (`groceryValue.ts`) never treat variable flight/hotel
 * estimates as fixed cash floors.
 */

export interface PointProgram {
    id: string;
    /** Name used in the guide. */
    name: string;
    /** Cents per point at the guide's published floor. */
    centsPerPoint: number;
    /** The guide's own redemption ratio, shown beside the estimate. */
    basis: string;
    /**
     * `rewardsProgram` labels in the card catalog (lowercase) that use this floor.
     * Grocery rankings look these up so the number cannot drift from the calculator.
     */
    catalogPrograms: readonly string[];
}

export const POINT_PROGRAMS: readonly PointProgram[] = [
    {
        id: 'amex-membership-rewards',
        name: 'Amex Membership Rewards',
        centsPerPoint: 1,
        basis: '1,000 points = $10 statement credit on eligible purchases',
        catalogPrograms: ['amex membership rewards'],
    },
    {
        id: 'rbc-avion',
        name: 'RBC Avion',
        centsPerPoint: 1,
        basis: '100 points = $1 on travel through Avion Rewards',
        catalogPrograms: ['avion'],
    },
    {
        id: 'scene-plus',
        name: 'Scene+',
        centsPerPoint: 1,
        basis: '100 points = $1 on travel',
        catalogPrograms: ['scene+ points'],
    },
    {
        id: 'td-rewards',
        name: 'TD Rewards',
        centsPerPoint: 0.5,
        basis: '200 points = $1 on Expedia for TD',
        catalogPrograms: ['td rewards'],
    },
    {
        id: 'bmo-rewards',
        name: 'BMO Rewards',
        // 150 points = $1. The guide also calls this about 0.67 cents per point.
        centsPerPoint: 100 / 150,
        basis: '150 points = $1 on travel paid with your BMO card',
        catalogPrograms: ['bmo rewards points'],
    },
    {
        id: 'pc-optimum',
        name: 'PC Optimum',
        centsPerPoint: 0.1,
        basis: '10,000 points = $10',
        catalogPrograms: ['pc optimum'],
    },
];

export interface PointProgramScenario {
    label: string;
    cents: number;
    note: string;
}

export interface CalculatorPointProgram {
    id: string;
    name: string;
    /** 'fixed' has a published floor rate; 'variable' depends on flight/hotel pricing. */
    kind: 'fixed' | 'variable';
    /** Default cents per point selected when the user picks this program. */
    defaultCents: number;
    /** Conservative floor (used for range lower bound and CPP verdict). */
    floorCents: number;
    /** Typical good travel/redemption benchmark (used for range upper bound & CPP verdict). */
    typicalCents: number;
    /** Strong/upper-end travel redemption estimate for range display. */
    highCents: number;
    minCents: number;
    maxCents: number;
    stepCents: number;
    /** Short summary of how the program prices redemptions. */
    basis: string;
    /** Display string for the valuation range column. */
    rangeDisplay: string;
    /** Quick-pick redemption scenarios shown inside the calculator. */
    scenarios: readonly PointProgramScenario[];
    /** Editorial tip shown below the result. */
    whereValueComesFrom: string;
    /** Relevant internal guide link, if available. */
    guideHref?: string;
    guideLabel?: string;
    /** Representative top card page for internal linking. */
    topCardHref: string;
    topCardLabel: string;
}

export const CALCULATOR_POINT_PROGRAMS: readonly CalculatorPointProgram[] = [
    {
        id: 'aeroplan',
        name: 'Aeroplan',
        kind: 'variable',
        defaultCents: 1.8,
        floorCents: 1.0,
        typicalCents: 1.8,
        highCents: 2.2,
        minCents: 0.5,
        maxCents: 4.0,
        stepCents: 0.1,
        basis: 'Dynamic flight pricing on Air Canada & Star Alliance partners (no fixed cash floor)',
        rangeDisplay: '1.0¢ – 2.2¢+ (dynamic)',
        scenarios: [
            { label: 'Conservative floor (1.0¢)', cents: 1.0, note: 'Low-end flight or gift/merch baseline' },
            { label: 'Typical flight (1.8¢)', cents: 1.8, note: 'Common North America & international economy redemptions' },
            { label: 'Strong / business flight (2.2¢)', cents: 2.2, note: 'Partner fixed-chart & premium cabin sweet spots' },
        ],
        whereValueComesFrom:
            'Dynamic Air Canada flights and fixed-chart Star Alliance partner awards; merchandise and gift cards usually yield under 1¢.',
        guideHref: '/guides/aeroplan-for-beginners-canada/',
        guideLabel: 'Aeroplan for beginners guide',
        topCardHref: '/card/td-aeroplan-visa-infinite-card/',
        topCardLabel: 'TD Aeroplan Visa Infinite Card',
    },
    {
        id: 'amex-membership-rewards',
        name: 'Amex Membership Rewards',
        kind: 'fixed',
        defaultCents: 1.0,
        floorCents: 1.0,
        typicalCents: 1.8,
        highCents: 2.0,
        minCents: 0.5,
        maxCents: 3.5,
        stepCents: 0.1,
        basis: '1,000 points = $10 statement credit floor; 1:1 transfers to Aeroplan & partner airlines',
        rangeDisplay: '1.0¢ floor (up to 1.8¢–2.0¢+ transfers)',
        scenarios: [
            { label: 'Statement credit floor (1.0¢)', cents: 1.0, note: 'Published 1,000 pts = $10 on eligible purchases' },
            { label: 'Fixed Points Travel (1.5¢)', cents: 1.5, note: 'Flights priced near the chart base-fare cap' },
            { label: 'Aeroplan 1:1 transfer (1.8¢)', cents: 1.8, note: 'Transferring 1:1 to Aeroplan for flight rewards' },
        ],
        whereValueComesFrom:
            'Guaranteed 1¢ floor via statement credit, with upside via 1:1 transfers to Aeroplan and Avios or the Fixed Points Travel chart.',
        guideHref: '/guides/amex-cobalt-vs-gold-rewards/',
        guideLabel: 'Cobalt vs Gold Rewards guide',
        topCardHref: '/card/american-express-cobalt-card/',
        topCardLabel: 'American Express Cobalt Card',
    },
    {
        id: 'cibc-aventura',
        name: 'CIBC Aventura',
        kind: 'variable',
        defaultCents: 1.3,
        floorCents: 1.0,
        typicalCents: 1.3,
        highCents: 1.8,
        minCents: 0.5,
        maxCents: 2.5,
        stepCents: 0.1,
        basis: 'Aventura Airline Rewards Chart (fixed points up to regional base-fare cap) or ~1¢ CIBC Travel portal',
        rangeDisplay: '1.0¢ – 1.8¢+ (flight chart)',
        scenarios: [
            { label: 'Portal / conservative (1.0¢)', cents: 1.0, note: 'Flexible travel booked through CIBC Rewards Centre' },
            { label: 'Typical flight chart (1.3¢)', cents: 1.3, note: 'Average round-trip economy Airline Rewards Chart booking' },
            { label: 'Maxing chart fare cap (1.8¢)', cents: 1.8, note: 'Short-haul / North America flights near the base-fare cap' },
        ],
        whereValueComesFrom:
            'Booking round-trip flights through the Aventura Airline Rewards Chart when the cash base fare approaches the regional cap (e.g., up to $400 for 10,000–20,000 pts).',
        guideHref: '/issuer/cibc/',
        guideLabel: 'CIBC credit cards hub',
        topCardHref: '/card/cibc-aventura-visa-infinite-card/',
        topCardLabel: 'CIBC Aventura Visa Infinite Card',
    },
    {
        id: 'rbc-avion',
        name: 'RBC Avion',
        kind: 'fixed',
        defaultCents: 1.0,
        floorCents: 1.0,
        typicalCents: 1.5,
        highCents: 2.0,
        minCents: 0.5,
        maxCents: 2.5,
        stepCents: 0.1,
        basis: '100 points = $1 on Avion Travel; Air Travel Redemption Schedule & airline transfers can reach 1.5¢–2.0¢',
        rangeDisplay: '1.0¢ floor (up to 1.5¢–2.0¢ chart)',
        scenarios: [
            { label: 'Avion Travel floor (1.0¢)', cents: 1.0, note: 'Published 100 pts = $1 on travel through Avion Rewards' },
            { label: 'Air Travel Schedule (1.5¢)', cents: 1.5, note: 'Fixed-points flight chart on mid-to-high economy fares' },
            { label: 'Partner airline transfer (1.8¢)', cents: 1.8, note: 'Converting to Avios, AAdvantage or Asia Miles' },
        ],
        whereValueComesFrom:
            '1¢ portal floor, plus higher value on RBC’s Air Travel Redemption Schedule (maximum ticket price per band) and airline transfers.',
        guideHref: '/issuer/rbc/',
        guideLabel: 'RBC credit cards hub',
        topCardHref: '/card/rbc-avion-visa-infinite/',
        topCardLabel: 'RBC Avion Visa Infinite',
    },
    {
        id: 'westjet-points',
        name: 'WestJet points',
        kind: 'fixed',
        defaultCents: 1.0,
        floorCents: 1.0,
        typicalCents: 1.0,
        highCents: 1.2,
        minCents: 0.5,
        maxCents: 1.8,
        stepCents: 0.1,
        basis: '100 points = $1 CAD toward eligible WestJet flights & WestJet Vacations',
        rangeDisplay: '1.0¢ fixed (100 pts = $1)',
        scenarios: [
            { label: 'Standard WestJet redemption (1.0¢)', cents: 1.0, note: '100 WestJet points = $1 CAD off flights & vacations' },
            { label: 'Member Exclusive fare (1.2¢)', cents: 1.2, note: 'Select points-only Member Exclusive flight fares' },
        ],
        whereValueComesFrom:
            'Straightforward 100 points = $1 value on WestJet flights and vacation packages, with no expiry; value stays inside the WestJet ecosystem.',
        guideHref: '/best/travel/',
        guideLabel: 'Best travel credit cards in Canada',
        topCardHref: '/card/westjet-rbc-world-elite-mastercard/',
        topCardLabel: 'WestJet RBC World Elite Mastercard',
    },
    {
        id: 'marriott-bonvoy',
        name: 'Marriott Bonvoy',
        kind: 'variable',
        defaultCents: 0.8,
        floorCents: 0.7,
        typicalCents: 0.9,
        highCents: 1.1,
        minCents: 0.4,
        maxCents: 2.0,
        stepCents: 0.1,
        basis: 'Dynamic hotel award nights across Marriott properties worldwide (no fixed cash rate)',
        rangeDisplay: '0.7¢ – 1.1¢ (hotel nights)',
        scenarios: [
            { label: 'Conservative hotel stay (0.8¢)', cents: 0.8, note: 'Typical CAD value on standard Marriott award nights' },
            { label: '5th Night Free / strong stay (1.0¢)', cents: 1.0, note: '5-night award stays (pay for 4) or high-cash-rate properties' },
            { label: 'Low-value / airline transfer (0.5¢)', cents: 0.5, note: 'Converting 3:1 to airline miles or off-peak low cash rates' },
        ],
        whereValueComesFrom:
            '5-night award stays (Stay for 5, Pay for 4), peak-season cash savings, and pairing with the annual 35,000-point Free Night Award.',
        guideHref: '/best/travel/',
        guideLabel: 'Best travel credit cards in Canada',
        topCardHref: '/card/marriott-bonvoy-american-express-card/',
        topCardLabel: 'Marriott Bonvoy American Express Card',
    },
    {
        id: 'scene-plus',
        name: 'Scene+',
        kind: 'fixed',
        defaultCents: 1.0,
        floorCents: 1.0,
        typicalCents: 1.0,
        highCents: 1.0,
        minCents: 0.5,
        maxCents: 1.2,
        stepCents: 0.1,
        basis: '100 points = $1 on travel; 1,000 points = $10 at Sobeys/Safeway/FreshCo & Cineplex',
        rangeDisplay: '1.0¢ fixed',
        scenarios: [
            { label: 'Travel & groceries (1.0¢)', cents: 1.0, note: 'Published 100 pts = $1 on Scene+ Travel or Apply Points to Travel' },
        ],
        whereValueComesFrom:
            'Flat 1¢ value across Scene+ Travel, Apply Points to Travel (any travel purchase within 12 months), and Sobeys-family grocers.',
        guideHref: '/guides/scene-plus-explained/',
        guideLabel: 'Scene+ explained guide',
        topCardHref: '/card/scotiabank-gold-american-express-card/',
        topCardLabel: 'Scotiabank Gold American Express Card',
    },
    {
        id: 'td-rewards',
        name: 'TD Rewards',
        kind: 'fixed',
        defaultCents: 0.5,
        floorCents: 0.5,
        typicalCents: 0.5,
        highCents: 0.5,
        minCents: 0.25,
        maxCents: 0.75,
        stepCents: 0.05,
        basis: '200 points = $1 on Expedia for TD (250 pts = $1 on Book Any Way travel)',
        rangeDisplay: '0.5¢ fixed (Expedia for TD)',
        scenarios: [
            { label: 'Expedia for TD (0.5¢)', cents: 0.5, note: 'Published 200 pts = $1 on portal travel bookings' },
            { label: 'Book Any Way travel (0.4¢)', cents: 0.4, note: '250 pts = $1 applied to travel booked outside the portal' },
        ],
        whereValueComesFrom:
            'Booking through Expedia for TD to keep the full 0.5¢ rate instead of lower statement-credit or Amazon redemption rates.',
        guideHref: '/issuer/td/',
        guideLabel: 'TD credit cards hub',
        topCardHref: '/card/td-first-class-travel-visa-infinite-card/',
        topCardLabel: 'TD First Class Travel Visa Infinite Card',
    },
    {
        id: 'bmo-rewards',
        name: 'BMO Rewards',
        kind: 'fixed',
        defaultCents: 100 / 150,
        floorCents: 100 / 150,
        typicalCents: 100 / 150,
        highCents: 100 / 150,
        minCents: 0.3,
        maxCents: 1.0,
        stepCents: 0.01,
        basis: '150 points = $1 on travel paid with your BMO card (about 0.67¢/pt)',
        rangeDisplay: 'about 0.67¢ fixed',
        scenarios: [
            { label: 'Pay with Points travel (0.67¢)', cents: 100 / 150, note: 'Published 150 pts = $1 on travel purchases within 90 days' },
        ],
        whereValueComesFrom:
            'Applying points to travel via Pay with Points (150 pts = $1) or eligible BMO investment accounts rather than lower-value merchandise.',
        guideHref: '/issuer/bmo/',
        guideLabel: 'BMO credit cards hub',
        topCardHref: '/card/bmo-eclipse-visa-infinite-card/',
        topCardLabel: 'BMO eclipse Visa Infinite Card',
    },
    {
        id: 'pc-optimum',
        name: 'PC Optimum',
        kind: 'fixed',
        defaultCents: 0.1,
        floorCents: 0.1,
        typicalCents: 0.1,
        highCents: 0.1,
        minCents: 0.05,
        maxCents: 0.2,
        stepCents: 0.01,
        basis: '10,000 points = $10 at Loblaws, No Frills, Real Canadian Superstore & Shoppers Drug Mart',
        rangeDisplay: '0.1¢ fixed (10,000 pts = $10)',
        scenarios: [
            { label: 'Standard grocery / Shoppers (0.1¢)', cents: 0.1, note: 'Published 10,000 pts = $10 in-store redemption' },
            { label: 'Shoppers Bonus Redemption (~0.14¢)', cents: 0.14, note: 'Occasional promo events (e.g., 200k pts = $300 at Shoppers)' },
        ],
        whereValueComesFrom:
            'Flat 0.1¢ value on groceries, with periodic Shoppers Drug Mart Bonus Redemption events stretching points by 30–50%.',
        guideHref: '/guides/pc-optimum-explained/',
        guideLabel: 'PC Optimum explained guide',
        topCardHref: '/card/pc-world-elite-mastercard/',
        topCardLabel: 'PC World Elite Mastercard',
    },
];

export const POINTS_GUIDE_PATH = '/guides/credit-card-points-value-canada/';
export const POINTS_CALCULATOR_PATH = '/tools/points-value-calculator/';

const CATALOG_CENTS = new Map<string, number>();
for (const program of POINT_PROGRAMS) {
    for (const label of program.catalogPrograms) {
        CATALOG_CENTS.set(label, program.centsPerPoint);
    }
}

/** Floor for a catalog `rewardsProgram` label, or null when the guide assigns none. */
export function centsForCatalogProgram(rewardsProgram: string): number | null {
    const key = rewardsProgram.trim().toLowerCase();
    return CATALOG_CENTS.has(key) ? (CATALOG_CENTS.get(key) as number) : null;
}

/** Estimated dollars. Rounded to the nearest cent from the exact ratio. */
export function pointsValueCad(points: number, centsPerPoint: number): number {
    return Math.round(points * centsPerPoint) / 100;
}

export function formatCentsPerPoint(cents: number): string {
    if (Math.abs(cents - 100 / 150) < 1e-9) return 'about 0.67¢';
    if (Number.isInteger(cents)) return `${cents}¢`;
    const rounded = Math.round(cents * 100) / 100;
    return `${rounded}¢`;
}
