/**
 * Lightweight lookup index of all 71 curated /compare/[slug]/ matchups.
 * Kept dependency-free so client islands (Header, CompareContent) can route
 * 2-card selections directly to curated head-to-head pages without bundling
 * spendCalculator.ts.
 */

export interface CuratedMatchupRef {
    slug: string;
    cardA: string;
    cardB: string;
    label: string;
}

export const CURATED_MATCHUP_REFS: readonly CuratedMatchupRef[] = [
    {
        "slug": "amex-cobalt-vs-scotiabank-gold-amex",
        "cardA": "american-express-cobalt-card",
        "cardB": "scotiabank-gold-american-express-card",
        "label": "Amex Cobalt vs Scotiabank Gold Amex"
    },
    {
        "slug": "amex-cobalt-vs-mbna-rewards-world-elite",
        "cardA": "american-express-cobalt-card",
        "cardB": "mbna-rewards-world-elite-mastercard",
        "label": "Amex Cobalt vs MBNA Rewards World Elite"
    },
    {
        "slug": "amex-cobalt-vs-national-bank-world-elite",
        "cardA": "american-express-cobalt-card",
        "cardB": "national-bank-world-elite-mastercard",
        "label": "Amex Cobalt vs National Bank World Elite"
    },
    {
        "slug": "mbna-rewards-world-elite-vs-national-bank-world-elite",
        "cardA": "mbna-rewards-world-elite-mastercard",
        "cardB": "national-bank-world-elite-mastercard",
        "label": "MBNA Rewards World Elite vs National Bank World Elite"
    },
    {
        "slug": "bmo-eclipse-visa-infinite-vs-rbc-ion-plus-visa",
        "cardA": "bmo-eclipse-visa-infinite-card",
        "cardB": "rbc-ion-plus-visa",
        "label": "BMO Eclipse Visa Infinite vs RBC ION+ Visa"
    },
    {
        "slug": "rbc-avion-visa-infinite-vs-td-first-class-travel-visa-infinite",
        "cardA": "rbc-avion-visa-infinite",
        "cardB": "td-first-class-travel-visa-infinite-card",
        "label": "RBC Avion Visa Infinite vs TD First Class Travel VI"
    },
    {
        "slug": "rbc-avion-visa-infinite-vs-cibc-aventura-visa-infinite",
        "cardA": "rbc-avion-visa-infinite",
        "cardB": "cibc-aventura-visa-infinite-card",
        "label": "RBC Avion Visa Infinite vs CIBC Aventura Visa Infinite"
    },
    {
        "slug": "amex-cobalt-vs-td-first-class-travel-visa-infinite",
        "cardA": "american-express-cobalt-card",
        "cardB": "td-first-class-travel-visa-infinite-card",
        "label": "Amex Cobalt vs TD First Class Travel VI"
    },
    {
        "slug": "amex-cobalt-vs-rbc-ion-plus-visa",
        "cardA": "american-express-cobalt-card",
        "cardB": "rbc-ion-plus-visa",
        "label": "Amex Cobalt vs RBC ION+ Visa"
    },
    {
        "slug": "scotiabank-gold-amex-vs-mbna-rewards-world-elite",
        "cardA": "scotiabank-gold-american-express-card",
        "cardB": "mbna-rewards-world-elite-mastercard",
        "label": "Scotiabank Gold Amex vs MBNA Rewards World Elite"
    },
    {
        "slug": "bmo-eclipse-visa-infinite-vs-amex-cobalt",
        "cardA": "bmo-eclipse-visa-infinite-card",
        "cardB": "american-express-cobalt-card",
        "label": "BMO Eclipse Visa Infinite vs Amex Cobalt"
    },
    {
        "slug": "rbc-ion-visa-vs-rbc-ion-plus-visa",
        "cardA": "rbc-ion-visa",
        "cardB": "rbc-ion-plus-visa",
        "label": "RBC ION Visa vs RBC ION+ Visa"
    },
    {
        "slug": "desjardins-odyssey-world-elite-vs-national-bank-world-elite",
        "cardA": "desjardins-odyssey-world-elite-mastercard",
        "cardB": "national-bank-world-elite-mastercard",
        "label": "Desjardins Odyssey World Elite vs National Bank World Elite"
    },
    {
        "slug": "scotia-momentum-visa-infinite-vs-cibc-dividend-visa-infinite",
        "cardA": "scotia-momentum-visa-infinite-card",
        "cardB": "cibc-dividend-visa-infinite-card",
        "label": "Scotia Momentum Visa Infinite vs CIBC Dividend Visa Infinite"
    },
    {
        "slug": "td-cash-back-visa-infinite-vs-cibc-dividend-visa-infinite",
        "cardA": "td-cash-back-visa-infinite-card",
        "cardB": "cibc-dividend-visa-infinite-card",
        "label": "TD Cash Back Visa Infinite vs CIBC Dividend Visa Infinite"
    },
    {
        "slug": "scotia-momentum-visa-infinite-vs-td-cash-back-visa-infinite",
        "cardA": "scotia-momentum-visa-infinite-card",
        "cardB": "td-cash-back-visa-infinite-card",
        "label": "Scotia Momentum Visa Infinite vs TD Cash Back Visa Infinite"
    },
    {
        "slug": "simplycash-preferred-vs-scotia-momentum-visa-infinite",
        "cardA": "simplycash-preferred-card-from-american-express",
        "cardB": "scotia-momentum-visa-infinite-card",
        "label": "Amex SimplyCash Preferred vs Scotia Momentum Visa Infinite"
    },
    {
        "slug": "simplycash-preferred-vs-rogers-red-world-elite",
        "cardA": "simplycash-preferred-card-from-american-express",
        "cardB": "rogers-red-world-elite-mastercard",
        "label": "Amex SimplyCash Preferred vs Rogers Red World Elite"
    },
    {
        "slug": "scotia-momentum-visa-infinite-vs-bmo-cashback-world-elite",
        "cardA": "scotia-momentum-visa-infinite-card",
        "cardB": "bmo-cashback-world-elite-mastercard",
        "label": "Scotia Momentum Visa Infinite vs BMO CashBack World Elite"
    },
    {
        "slug": "cibc-dividend-visa-infinite-vs-bmo-cashback-world-elite",
        "cardA": "cibc-dividend-visa-infinite-card",
        "cardB": "bmo-cashback-world-elite-mastercard",
        "label": "CIBC Dividend Visa Infinite vs BMO CashBack World Elite"
    },
    {
        "slug": "bmo-cashback-world-elite-vs-rbc-cash-back-preferred-world-elite",
        "cardA": "bmo-cashback-world-elite-mastercard",
        "cardB": "rbc-cash-back-preferred-world-elite-mastercard",
        "label": "BMO CashBack World Elite vs RBC Cash Back Preferred WE"
    },
    {
        "slug": "bmo-cashback-world-elite-vs-rogers-red-world-elite",
        "cardA": "bmo-cashback-world-elite-mastercard",
        "cardB": "rogers-red-world-elite-mastercard",
        "label": "BMO CashBack World Elite vs Rogers Red World Elite"
    },
    {
        "slug": "simplycash-preferred-vs-amex-cobalt",
        "cardA": "simplycash-preferred-card-from-american-express",
        "cardB": "american-express-cobalt-card",
        "label": "Amex SimplyCash Preferred vs Amex Cobalt"
    },
    {
        "slug": "cibc-dividend-visa-infinite-vs-cibc-dividend-platinum",
        "cardA": "cibc-dividend-visa-infinite-card",
        "cardB": "cibc-dividend-platinum-visa-card",
        "label": "CIBC Dividend Visa Infinite vs CIBC Dividend Platinum"
    },
    {
        "slug": "desjardins-cash-back-world-elite-vs-scotia-momentum-visa-infinite",
        "cardA": "desjardins-cash-back-world-elite-mastercard",
        "cardB": "scotia-momentum-visa-infinite-card",
        "label": "Desjardins Cash Back WE vs Scotia Momentum Visa Infinite"
    },
    {
        "slug": "rogers-red-world-elite-vs-tangerine-world-mastercard",
        "cardA": "rogers-red-world-elite-mastercard",
        "cardB": "tangerine-money-back-world-mastercard",
        "label": "Rogers Red World Elite vs Tangerine World Mastercard"
    },
    {
        "slug": "rogers-red-world-elite-vs-rogers-red-mastercard",
        "cardA": "rogers-red-world-elite-mastercard",
        "cardB": "rogers-red-mastercard",
        "label": "Rogers Red World Elite vs Rogers Red Mastercard"
    },
    {
        "slug": "rogers-red-world-elite-vs-simplii-financial-cash-back-visa",
        "cardA": "rogers-red-world-elite-mastercard",
        "cardB": "simplii-financial-cash-back-visa",
        "label": "Rogers Red World Elite vs Simplii Cash Back Visa"
    },
    {
        "slug": "rogers-red-world-elite-vs-cibc-costco-mastercard",
        "cardA": "rogers-red-world-elite-mastercard",
        "cardB": "cibc-costco-mastercard",
        "label": "Rogers Red World Elite vs CIBC Costco Mastercard"
    },
    {
        "slug": "rogers-red-world-elite-vs-pc-world-elite",
        "cardA": "rogers-red-world-elite-mastercard",
        "cardB": "pc-world-elite-mastercard",
        "label": "Rogers Red World Elite vs PC World Elite Mastercard"
    },
    {
        "slug": "rogers-red-world-elite-vs-simplycash-amex",
        "cardA": "rogers-red-world-elite-mastercard",
        "cardB": "simplycash-card-from-american-express",
        "label": "Rogers Red World Elite vs Amex SimplyCash ($0)"
    },
    {
        "slug": "tangerine-money-back-vs-tangerine-world-mastercard",
        "cardA": "tangerine-money-back-credit-card",
        "cardB": "tangerine-money-back-world-mastercard",
        "label": "Tangerine Money-Back vs Tangerine World Mastercard"
    },
    {
        "slug": "tangerine-money-back-vs-simplii-financial-cash-back-visa",
        "cardA": "tangerine-money-back-credit-card",
        "cardB": "simplii-financial-cash-back-visa",
        "label": "Tangerine Money-Back vs Simplii Cash Back Visa"
    },
    {
        "slug": "tangerine-money-back-vs-bmo-cashback-mastercard",
        "cardA": "tangerine-money-back-credit-card",
        "cardB": "bmo-cashback-mastercard",
        "label": "Tangerine Money-Back vs BMO CashBack Mastercard"
    },
    {
        "slug": "tangerine-money-back-vs-pc-world-elite",
        "cardA": "tangerine-money-back-credit-card",
        "cardB": "pc-world-elite-mastercard",
        "label": "Tangerine Money-Back vs PC World Elite Mastercard"
    },
    {
        "slug": "tangerine-money-back-vs-rbc-cash-back-mastercard",
        "cardA": "tangerine-money-back-credit-card",
        "cardB": "rbc-cash-back-mastercard",
        "label": "Tangerine Money-Back vs RBC Cash Back Mastercard"
    },
    {
        "slug": "simplii-financial-cash-back-visa-vs-bmo-cashback-mastercard",
        "cardA": "simplii-financial-cash-back-visa",
        "cardB": "bmo-cashback-mastercard",
        "label": "Simplii Cash Back Visa vs BMO CashBack Mastercard"
    },
    {
        "slug": "pc-world-elite-vs-triangle-world-elite",
        "cardA": "pc-world-elite-mastercard",
        "cardB": "triangle-world-elite-mastercard",
        "label": "PC World Elite Mastercard vs Triangle World Elite Mastercard"
    },
    {
        "slug": "pc-world-elite-vs-pc-world-mastercard",
        "cardA": "pc-world-elite-mastercard",
        "cardB": "pc-world-mastercard",
        "label": "PC World Elite Mastercard vs PC World Mastercard"
    },
    {
        "slug": "pc-world-elite-vs-cibc-costco-mastercard",
        "cardA": "pc-world-elite-mastercard",
        "cardB": "cibc-costco-mastercard",
        "label": "PC World Elite Mastercard vs CIBC Costco Mastercard"
    },
    {
        "slug": "triangle-world-elite-vs-cibc-costco-mastercard",
        "cardA": "triangle-world-elite-mastercard",
        "cardB": "cibc-costco-mastercard",
        "label": "Triangle World Elite vs CIBC Costco Mastercard"
    },
    {
        "slug": "triangle-world-elite-vs-triangle-mastercard",
        "cardA": "triangle-world-elite-mastercard",
        "cardB": "triangle-mastercard",
        "label": "Triangle World Elite vs Triangle Mastercard"
    },
    {
        "slug": "amazon-ca-rewards-mastercard-vs-rogers-red-world-elite",
        "cardA": "amazon-ca-rewards-mastercard",
        "cardB": "rogers-red-world-elite-mastercard",
        "label": "Amazon.ca Rewards MC vs Rogers Red World Elite"
    },
    {
        "slug": "td-aeroplan-visa-infinite-vs-cibc-aeroplan-visa-infinite",
        "cardA": "td-aeroplan-visa-infinite-card",
        "cardB": "cibc-aeroplan-visa-infinite-card",
        "label": "TD Aeroplan Visa Infinite vs CIBC Aeroplan Visa Infinite"
    },
    {
        "slug": "td-aeroplan-visa-infinite-vs-amex-aeroplan-card",
        "cardA": "td-aeroplan-visa-infinite-card",
        "cardB": "american-express-aeroplan-card",
        "label": "TD Aeroplan Visa Infinite vs Amex Aeroplan Card"
    },
    {
        "slug": "cibc-aeroplan-visa-infinite-vs-amex-aeroplan-card",
        "cardA": "cibc-aeroplan-visa-infinite-card",
        "cardB": "american-express-aeroplan-card",
        "label": "CIBC Aeroplan Visa Infinite vs Amex Aeroplan Card"
    },
    {
        "slug": "td-aeroplan-visa-infinite-vs-rbc-avion-visa-infinite",
        "cardA": "td-aeroplan-visa-infinite-card",
        "cardB": "rbc-avion-visa-infinite",
        "label": "TD Aeroplan Visa Infinite vs RBC Avion Visa Infinite"
    },
    {
        "slug": "td-aeroplan-visa-infinite-vs-westjet-rbc-world-elite",
        "cardA": "td-aeroplan-visa-infinite-card",
        "cardB": "westjet-rbc-world-elite-mastercard",
        "label": "TD Aeroplan Visa Infinite vs WestJet RBC World Elite"
    },
    {
        "slug": "westjet-rbc-world-elite-vs-bmo-viporter-world-elite",
        "cardA": "westjet-rbc-world-elite-mastercard",
        "cardB": "bmo-viporter-world-elite-mastercard",
        "label": "WestJet RBC World Elite vs BMO VIPorter World Elite"
    },
    {
        "slug": "scotiabank-passport-visa-infinite-vs-scotiabank-gold-amex",
        "cardA": "scotiabank-passport-visa-infinite-card",
        "cardB": "scotiabank-gold-american-express-card",
        "label": "Scotiabank Passport VI vs Scotiabank Gold Amex"
    },
    {
        "slug": "scotiabank-passport-visa-infinite-vs-rbc-avion-visa-infinite",
        "cardA": "scotiabank-passport-visa-infinite-card",
        "cardB": "rbc-avion-visa-infinite",
        "label": "Scotiabank Passport VI vs RBC Avion Visa Infinite"
    },
    {
        "slug": "scotiabank-passport-visa-infinite-vs-bmo-ascend-world-elite",
        "cardA": "scotiabank-passport-visa-infinite-card",
        "cardB": "bmo-ascend-world-elite-mastercard",
        "label": "Scotiabank Passport VI vs BMO Ascend World Elite"
    },
    {
        "slug": "scotiabank-passport-visa-infinite-vs-home-trust-preferred-visa",
        "cardA": "scotiabank-passport-visa-infinite-card",
        "cardB": "home-trust-preferred-visa",
        "label": "Scotiabank Passport VI vs Home Trust Preferred Visa"
    },
    {
        "slug": "scotiabank-passport-visa-infinite-vs-brim-world-elite",
        "cardA": "scotiabank-passport-visa-infinite-card",
        "cardB": "brim-world-elite-mastercard",
        "label": "Scotiabank Passport VI vs Brim World Elite Mastercard"
    },
    {
        "slug": "amex-cobalt-vs-td-aeroplan-visa-infinite",
        "cardA": "american-express-cobalt-card",
        "cardB": "td-aeroplan-visa-infinite-card",
        "label": "Amex Cobalt vs TD Aeroplan Visa Infinite"
    },
    {
        "slug": "td-aeroplan-visa-infinite-vs-td-aeroplan-platinum",
        "cardA": "td-aeroplan-visa-infinite-card",
        "cardB": "td-aeroplan-visa-platinum-credit-card",
        "label": "TD Aeroplan Visa Infinite vs TD Aeroplan Visa Platinum"
    },
    {
        "slug": "cibc-aeroplan-visa-infinite-vs-cibc-aeroplan-visa",
        "cardA": "cibc-aeroplan-visa-infinite-card",
        "cardB": "cibc-aeroplan-visa-card",
        "label": "CIBC Aeroplan Visa Infinite vs CIBC Aeroplan Visa ($0)"
    },
    {
        "slug": "amex-platinum-vs-scotiabank-passport-visa-infinite-privilege",
        "cardA": "the-platinum-card",
        "cardB": "scotiabank-passport-visa-infinite-privilege-card",
        "label": "Amex Platinum vs Scotiabank Passport VIP"
    },
    {
        "slug": "amex-platinum-vs-rbc-avion-visa-infinite-privilege",
        "cardA": "the-platinum-card",
        "cardB": "rbc-avion-visa-infinite-privilege",
        "label": "Amex Platinum vs RBC Avion VIP"
    },
    {
        "slug": "amex-platinum-vs-amex-gold-rewards",
        "cardA": "the-platinum-card",
        "cardB": "american-express-gold-rewards-card",
        "label": "Amex Platinum vs Amex Gold Rewards"
    },
    {
        "slug": "td-aeroplan-visa-infinite-privilege-vs-amex-aeroplan-reserve",
        "cardA": "td-aeroplan-visa-infinite-privilege-credit-card",
        "cardB": "american-express-aeroplan-reserve-card",
        "label": "TD Aeroplan VIP vs Amex Aeroplan Reserve"
    },
    {
        "slug": "td-aeroplan-visa-infinite-privilege-vs-cibc-aeroplan-visa-infinite-privilege",
        "cardA": "td-aeroplan-visa-infinite-privilege-credit-card",
        "cardB": "cibc-aeroplan-visa-infinite-privilege-card",
        "label": "TD Aeroplan VIP vs CIBC Aeroplan VIP"
    },
    {
        "slug": "scotiabank-passport-visa-infinite-vs-scotiabank-passport-visa-infinite-privilege",
        "cardA": "scotiabank-passport-visa-infinite-card",
        "cardB": "scotiabank-passport-visa-infinite-privilege-card",
        "label": "Scotiabank Passport VI vs Scotiabank Passport VIP"
    },
    {
        "slug": "scotiabank-platinum-amex-vs-scotiabank-gold-amex",
        "cardA": "scotiabank-platinum-american-express-card",
        "cardB": "scotiabank-gold-american-express-card",
        "label": "Scotiabank Platinum Amex vs Scotiabank Gold Amex"
    },
    {
        "slug": "mbna-true-line-vs-td-low-rate-visa",
        "cardA": "mbna-true-line-mastercard",
        "cardB": "td-low-rate-visa-card",
        "label": "MBNA True Line vs TD Low Rate Visa"
    },
    {
        "slug": "mbna-true-line-vs-bmo-preferred-rate-mastercard",
        "cardA": "mbna-true-line-mastercard",
        "cardB": "bmo-preferred-rate-mastercard",
        "label": "MBNA True Line vs BMO Preferred Rate MC"
    },
    {
        "slug": "mbna-true-line-vs-scotiabank-value-visa",
        "cardA": "mbna-true-line-mastercard",
        "cardB": "scotiabank-value-visa-card",
        "label": "MBNA True Line vs Scotiabank Value Visa"
    },
    {
        "slug": "mbna-true-line-vs-mbna-true-line-gold",
        "cardA": "mbna-true-line-mastercard",
        "cardB": "mbna-true-line-gold-mastercard",
        "label": "MBNA True Line ($0) vs MBNA True Line Gold ($39)"
    },
    {
        "slug": "td-low-rate-visa-vs-bmo-preferred-rate-mastercard",
        "cardA": "td-low-rate-visa-card",
        "cardB": "bmo-preferred-rate-mastercard",
        "label": "TD Low Rate Visa vs BMO Preferred Rate MC"
    },
    {
        "slug": "student-bmo-cashback-vs-cibc-dividend-student",
        "cardA": "student-bmo-cashback-mastercard",
        "cardB": "cibc-dividend-visa-card-for-students",
        "label": "Student BMO CashBack MC vs CIBC Dividend Student Visa"
    },
    {
        "slug": "scotiabank-scene-student-vs-scotiabank-amex-student",
        "cardA": "scotiabank-scene-plus-visa-card-for-students",
        "cardB": "scotiabank-american-express-card-for-students",
        "label": "Scotiabank Scene+ Student Visa vs Scotiabank Amex Student"
    }
];

const PAIR_MAP = new Map<string, CuratedMatchupRef>();
for (const ref of CURATED_MATCHUP_REFS) {
    const key = [ref.cardA, ref.cardB].sort().join("||");
    PAIR_MAP.set(key, ref);
}

/** Returns the curated head-to-head matchup for a 2-card selection, or null if none exists. */
export function findCuratedMatchup(slugs: readonly string[]): CuratedMatchupRef | null {
    if (slugs.length !== 2) return null;
    const key = [slugs[0], slugs[1]].sort().join("||");
    return PAIR_MAP.get(key) ?? null;
}
