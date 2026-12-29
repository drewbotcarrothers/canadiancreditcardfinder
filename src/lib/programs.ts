import { CALCULATOR_POINT_PROGRAMS, type CalculatorPointProgram } from './pointValues';
import type { CreditCard } from './types';

export type ProgramCategory = 'Airline & Transferable' | 'Flexible Bank Points' | 'Hotel & Retail';

export const PROGRAM_CATEGORIES: readonly ProgramCategory[] = [
    'Airline & Transferable',
    'Flexible Bank Points',
    'Hotel & Retail',
];

export interface ProgramRedemptionOption {
    method: string;
    centsPerPoint: string;
    verdict: 'Sweet Spot' | 'Solid Floor' | 'Avoid';
    note: string;
}

export interface ProgramTransferPartner {
    partner: string;
    ratio: string;
    note: string;
}

export interface LoyaltyProgramPillar {
    slug: string;
    calculatorId: string;
    name: string;
    shortName: string;
    category: ProgramCategory;
    title: string;
    h1: string;
    description: string;
    intro: string;
    quickFacts: {
        currencyType: string;
        expiryRule: string;
        transferPartnersSummary: string;
        bestUse: string;
        worstUse: string;
    };
    redemptionOptions: ProgramRedemptionOption[];
    transferPartners?: ProgramTransferPartner[];
    /** Exact lowercase `card.rewardsProgram` labels in the live catalog that earn directly in this currency. */
    directCatalogPrograms: readonly string[];
    /** Additional card slugs whose points transfer directly into this program (displayed in a separate Transfer Cards block). */
    transferCardSlugs?: readonly string[];
    transferCardsNote?: string;
    strategySections: { heading: string; body: string }[];
    faqs: { question: string; answer: string }[];
    relatedHubSlugs: string[];
    relatedGuideSlugs: string[];
    relatedStoreSlugs: string[];
    relatedMatchupSlugs: string[];
}

export const LOYALTY_PROGRAMS: LoyaltyProgramPillar[] = [
    {
        slug: 'aeroplan',
        calculatorId: 'aeroplan',
        name: 'Aeroplan',
        shortName: 'Aeroplan',
        category: 'Airline & Transferable',
        title: 'Aeroplan Points Guide & Best Canadian Credit Cards (2027) | Credit Card Finder',
        h1: 'Aeroplan Points in Canada (2027): Value, Sweet Spots & Best Credit Cards',
        description:
            'Complete Canadian guide to Aeroplan points: realistic cents-per-point valuations (1.0¢–2.2¢+), partner airlines, transfer paths from Amex Cobalt, and every Canadian Aeroplan credit card.',
        intro: 'Aeroplan is Air Canada’s flagship loyalty program and Canada’s highest-ceiling airline currency. With no fuel surcharges on partner bookings, access to 45+ global airline partners (Star Alliance plus Etihad, Emirates, Oman Air, and more), and 1:1 transfers from American Express Membership Rewards, Aeroplan anchors most serious Canadian travel wallets.',
        quickFacts: {
            currencyType: 'Airline frequent-flyer points (dynamic on Air Canada; fixed chart on partners)',
            expiryRule: '18 months of inactivity — automatically prevented while holding any Aeroplan credit card',
            transferPartnersSummary: 'Inbound 1:1 from Amex Membership Rewards (Canada); redeemable across 45+ airline partners',
            bestUse: 'Fixed-chart Star Alliance partner flights, short-haul North America flights, and business-class awards (1.8¢–2.2¢+)',
            worstUse: 'Merchandise, gift cards, and Aeroplan eStore/hotel cash conversions (~0.7¢–0.9¢)',
        },
        redemptionOptions: [
            {
                method: 'Partner airline fixed-chart flights (Star Alliance & partners)',
                centsPerPoint: '1.8¢ – 3.0¢+',
                verdict: 'Sweet Spot',
                note: 'Predictable distance-based award chart with no carrier surcharges (just a $39 partner booking fee + government taxes).',
            },
            {
                method: 'Air Canada dynamic-priced economy & business flights',
                centsPerPoint: '1.3¢ – 2.2¢',
                verdict: 'Solid Floor',
                note: 'Every seat on Air Canada is bookable with points; holding a co-brand Aeroplan card unlocks Preferred Pricing discounts.',
            },
            {
                method: 'Aeroplan stopover add-on (+5,000 pts one-way)',
                centsPerPoint: '2.0¢+',
                verdict: 'Sweet Spot',
                note: 'Add a second international city (outside North America) to a one-way award for just 5,000 extra points.',
            },
            {
                method: 'Gift cards, merchandise & Aeroplan hotels/car rentals',
                centsPerPoint: '0.6¢ – 0.9¢',
                verdict: 'Avoid',
                note: 'Consistently poor return compared to flights; save Aeroplan for airfare.',
            },
        ],
        transferPartners: [
            {
                partner: 'Amex Membership Rewards (Canada) → Aeroplan',
                ratio: '1 : 1',
                note: 'Usually instant; makes Amex Cobalt (5x groceries/dining) Canada’s fastest Aeroplan earner.',
            },
            {
                partner: 'Star Alliance Airlines (Lufthansa, ANA, United, Swiss, Turkish, Singapore, etc.)',
                ratio: 'Fixed Award Chart',
                note: 'Redeem Aeroplan points directly on 25+ Star Alliance carriers via AirCanada.com.',
            },
            {
                partner: 'Non-Alliance Partners (Etihad, Emirates, Oman Air, Air Serbia, Gulf Air, etc.)',
                ratio: 'Fixed / Partner Chart',
                note: 'Adds Middle East, Europe, and Asia routing flexibility without switching programs.',
            },
            {
                partner: 'Marriott Bonvoy → Aeroplan',
                ratio: '3 : 1 (+5k bonus / 60k)',
                note: '60,000 Bonvoy = 25,000 Aeroplan; useful for top-ups, rarely ideal as a primary earn path.',
            },
        ],
        directCatalogPrograms: ['aeroplan points'],
        transferCardSlugs: [
            'american-express-cobalt-card',
            'american-express-gold-rewards-card',
            'the-platinum-card',
            'american-express-green-card',
        ],
        transferCardsNote:
            'American Express Membership Rewards cards transfer 1:1 to Aeroplan — letting you earn up to 5x Aeroplan points per dollar on Canadian groceries and dining.',
        strategySections: [
            {
                heading: 'The classic Canadian 2-card Aeroplan stack',
                body: 'Co-branded Aeroplan cards like [TD Aeroplan Visa Infinite](/card/td-aeroplan-visa-infinite-card/) and [CIBC Aeroplan Visa Infinite](/card/cibc-aeroplan-visa-infinite-card/) shine for perks (free first checked bag for up to 9 people, preferred pricing, and insurance on reward flight taxes) rather than high daily multipliers. Pairing one with the [American Express Cobalt Card](/card/american-express-cobalt-card/) (5x groceries & dining → 1:1 Aeroplan) earns points 3x faster.',
            },
            {
                heading: 'Always compare cash vs. points before booking',
                body: 'Because Air Canada prices its own flights dynamically, a cheap $250 seat sale might ask for 25,000 points + $90 tax (only 0.64¢/point — pay cash instead!). Use the Redemption CPP Checker in the calculator below before spending Aeroplan points.',
            },
        ],
        faqs: [
            {
                question: 'How much are 50,000 Aeroplan points worth in Canada?',
                answer: 'At a conservative floor of 1.0¢/point, 50,000 Aeroplan points are worth $500. On typical North American or international flights (1.8¢/point), they deliver roughly $900 CAD — and $1,100+ on strong fixed-chart partner or business-class redemptions.',
            },
            {
                question: 'Which Canadian credit card earns Aeroplan points fastest?',
                answer: 'For everyday Canadian food and grocery spend, the American Express Cobalt Card earns 5x Membership Rewards (up to $2,500/month), which transfer 1:1 to Aeroplan — effectively 5 Aeroplan points per dollar. Among direct co-branded cards, the Amex Aeroplan Reserve earns 3x on Air Canada and 2x on dining.',
            },
            {
                question: 'Do Aeroplan points expire?',
                answer: 'Aeroplan points expire after 18 consecutive months of no account activity. However, primary holders of any Canadian Aeroplan credit card (TD, CIBC, or American Express) are exempt from expiration while the card remains open.',
            },
            {
                question: 'Is TD Aeroplan Visa Infinite or CIBC Aeroplan Visa Infinite better?',
                answer: 'They share almost identical core Air Canada perks (free first checked bag, preferred pricing, 1.5x gas/groceries/Air Canada, and comprehensive travel insurance). Choose based on whichever bank currently has the stronger welcome bonus, First-Year-Free waiver, or chequing-account fee rebate.',
            },
        ],
        relatedHubSlugs: ['aeroplan', 'travel', 'airport-lounge'],
        relatedGuideSlugs: ['aeroplan-for-beginners-canada', 'aeroplan-vs-scene-plus-canada', 'credit-card-points-value-canada'],
        relatedStoreSlugs: ['air-canada', 'tim-hortons-starbucks'],
        relatedMatchupSlugs: [
            'td-aeroplan-visa-infinite-vs-cibc-aeroplan-visa-infinite',
            'amex-cobalt-vs-td-aeroplan-visa-infinite',
            'td-aeroplan-visa-infinite-privilege-vs-amex-aeroplan-reserve',
        ],
    },
    {
        slug: 'amex-membership-rewards',
        calculatorId: 'amex-membership-rewards',
        name: 'Amex Membership Rewards',
        shortName: 'Amex MR',
        category: 'Airline & Transferable',
        title: 'Amex Membership Rewards Canada Guide & Best Cards (2027) | Credit Card Finder',
        h1: 'Amex Membership Rewards in Canada (2027): Value, Transfers & Best Cards',
        description:
            'Complete Canadian guide to American Express Membership Rewards: 1¢ statement credit floor, 1:1 Aeroplan & Avios transfers, Fixed Points Travel, and all 4 Canadian MR cards.',
        intro: 'American Express Membership Rewards (MR) is Canada’s most flexible transferable points currency. Every point carries a rock-solid 1.0¢ statement credit floor (1,000 points = $10 on any eligible purchase), while 1:1 airline transfers to Aeroplan, British Airways Avios, and Air France/KLM Flying Blue unlock 1.8¢–2.2¢+ flight value.',
        quickFacts: {
            currencyType: 'Transferable bank points with guaranteed 1.0¢ cash-offset floor',
            expiryRule: 'Never expire as long as your Amex MR card remains open and in good standing',
            transferPartnersSummary: '1:1 Aeroplan, Avios, Flying Blue; 1:0.75 Delta/Cathay/Etihad; 1:1.2 Marriott Bonvoy; 1:1 Hilton Honors',
            bestUse: '1:1 transfers to Aeroplan, British Airways Avios, or Flying Blue for international & short-haul flights (1.8¢–2.2¢+)',
            worstUse: 'Amazon.ca Shop with Points or merchandise redemptions (~0.7¢/pt)',
        },
        redemptionOptions: [
            {
                method: '1:1 Airline transfers (Aeroplan, Avios, Flying Blue)',
                centsPerPoint: '1.8¢ – 2.5¢+',
                verdict: 'Sweet Spot',
                note: 'Unlocks Canada’s highest travel value without locking you into a single airline.',
            },
            {
                method: 'Amex Fixed Points Travel Program',
                centsPerPoint: '1.3¢ – 1.75¢',
                verdict: 'Solid Floor',
                note: 'Book any airline on Amex Travel up to a base-fare cap (e.g., 15,000 pts up to $300 base fare on short-haul).',
            },
            {
                method: 'Statement credit on eligible card purchases',
                centsPerPoint: '1.0¢ fixed',
                verdict: 'Solid Floor',
                note: 'Simple 1,000 pts = $10 credit toward any eligible purchase — never accept less than 1¢.',
            },
            {
                method: 'Marriott Bonvoy (1:1.2) & Hilton Honors (1:1) hotel transfers',
                centsPerPoint: '0.7¢ – 1.1¢',
                verdict: 'Solid Floor',
                note: 'Best used for topping up a 5-night Marriott stay rather than dumping large balances.',
            },
            {
                method: 'Merchandise, gift cards & Amazon Shop with Points',
                centsPerPoint: '0.7¢',
                verdict: 'Avoid',
                note: 'Strictly worse than taking a 1.0¢ statement credit on the exact same purchase.',
            },
        ],
        transferPartners: [
            { partner: 'Air Canada Aeroplan', ratio: '1 : 1', note: 'Usually instant; #1 transfer partner for Canadians.' },
            { partner: 'British Airways Executive Club (Avios)', ratio: '1 : 1', note: 'Transferable onward to Qatar, Iberia, Aer Lingus & Finnair Avios.' },
            { partner: 'Air France / KLM Flying Blue', ratio: '1 : 1', note: 'Great monthly Promo Rewards to Europe from Montreal, Toronto & Vancouver.' },
            { partner: 'Cathay Pacific Asia Miles / Delta / Etihad', ratio: '1 : 0.75', note: '1,000 MR = 750 miles; useful for niche Oneworld or SkyTeam sweet spots.' },
            { partner: 'Marriott Bonvoy', ratio: '1 : 1.2', note: '1,000 MR = 1,200 Bonvoy points (watch for occasional transfer bonuses).' },
            { partner: 'Hilton Honors', ratio: '1 : 1', note: '1,000 MR = 1,000 Hilton points.' },
        ],
        directCatalogPrograms: ['amex membership rewards'],
        strategySections: [
            {
                heading: 'Why Amex Cobalt is the engine of Canadian points wallets',
                body: 'The [American Express Cobalt Card](/card/american-express-cobalt-card/) earns 5x Membership Rewards on Canadian groceries and dining (up to $2,500/month) and 3x on streaming — generating 5% cash-equivalent minimum or ~9%–10% in Aeroplan value. Pair it with a $0 Mastercard for Costco and Loblaws/No Frills.',
            },
            {
                heading: 'Never redeem Amex MR for less than 1.0¢ per point',
                body: 'Because Amex lets you apply points directly against eligible purchases at 1,000 points = $10 (1.0¢/pt), paying with points at checkout on Amazon.ca (0.7¢/pt) or buying gift cards throws away 30% of your points’ value.',
            },
        ],
        faqs: [
            {
                question: 'Are all Canadian Amex Membership Rewards points transferable to Aeroplan?',
                answer: 'Yes. American Express Canada unified its Membership Rewards program so points earned on Cobalt, Gold Rewards, Platinum, and Green cards all transfer 1:1 to Aeroplan, British Airways Avios, and Air France/KLM Flying Blue.',
            },
            {
                question: 'How much are 100,000 Amex Membership Rewards points worth in Canada?',
                answer: 'At the guaranteed 1.0¢ statement-credit floor, 100,000 MR points are worth exactly $1,000 CAD. Transferred 1:1 to Aeroplan or Avios for good flight awards (~1.8¢–2.0¢/pt), they routinely yield $1,800–$2,000+ in travel.',
            },
            {
                question: 'Do I lose my Amex Membership Rewards if I cancel my card?',
                answer: 'Yes, if it is your only Membership Rewards card. To keep your balance alive for $0/year before cancelling a Cobalt, Gold, or Platinum card, open the $0 American Express Green Card first so your MR pool stays linked.',
            },
        ],
        relatedHubSlugs: ['rewards', 'travel', 'groceries', 'dining'],
        relatedGuideSlugs: ['amex-cobalt-vs-gold-rewards', 'amex-acceptance-canada', 'credit-card-points-value-canada'],
        relatedStoreSlugs: ['sobeys-freshco', 'metro-food-basics', 'uber-uber-eats'],
        relatedMatchupSlugs: [
            'amex-cobalt-vs-scotiabank-gold-amex',
            'amex-cobalt-vs-mbna-rewards-world-elite',
            'amex-platinum-vs-amex-gold-rewards',
        ],
    },
    {
        slug: 'rbc-avion',
        calculatorId: 'rbc-avion',
        name: 'RBC Avion Rewards',
        shortName: 'RBC Avion',
        category: 'Flexible Bank Points',
        title: 'RBC Avion Rewards Guide & Best Canadian Credit Cards (2027) | Credit Card Finder',
        h1: 'RBC Avion Rewards in Canada (2027): Value, Transfers & Best Credit Cards',
        description:
            'Complete Canadian guide to RBC Avion Rewards: Avion Elite vs. Premium tiers, 1.0¢ portal floor vs. 1.5¢–2.0¢+ Air Travel Redemption Schedule, British Airways Avios & WestJet transfers, and every RBC Avion card.',
        intro: 'RBC Avion Rewards is one of Canada’s most underrated hybrid travel currencies — combining an easy 1.0¢/point travel portal floor, a fixed-point Air Travel Redemption Schedule worth up to ~2.0¢/point on expensive economy fares, AND direct airline transfers to British Airways Avios, Cathay Pacific, American Airlines, and WestJet.',
        quickFacts: {
            currencyType: 'Hybrid bank travel points (portal + fixed flight chart + airline transfers)',
            expiryRule: 'Never expire while your RBC Avion credit card account remains open',
            transferPartnersSummary: '1:1 British Airways Avios (regular 30% transfer bonuses!), 1:1 Cathay Asia Miles, 10:7 AA AAdvantage, 100:1 WestJet points',
            bestUse: 'RBC Air Travel Redemption Schedule (1.5¢–2.0¢) or 30% transfer bonuses to British Airways Avios',
            worstUse: 'Statement credit / cash back (~0.58¢/pt) or merchandise',
        },
        redemptionOptions: [
            {
                method: 'British Airways Avios / Cathay transfer (especially 30% bonus promos)',
                centsPerPoint: '1.8¢ – 2.5¢+',
                verdict: 'Sweet Spot',
                note: 'RBC runs 30% Avios transfer bonuses 1–2 times per year (100k Avion → 130k Avios), unlocking Qatar Qsuites & Europe/Japan awards.',
            },
            {
                method: 'RBC Air Travel Redemption Schedule (Elite tier)',
                centsPerPoint: '1.5¢ – 2.0¢',
                verdict: 'Sweet Spot',
                note: 'Fixed points up to a max ticket price (e.g., 15k pts up to $350 short-haul; 35k pts up to $750 North America) — shines on pricey peak economy flights.',
            },
            {
                method: 'Avion Rewards Travel portal (any flight/hotel/car)',
                centsPerPoint: '1.0¢ fixed',
                verdict: 'Solid Floor',
                note: '100 points = $1 on travel booked through Avion Rewards — your safe baseline.',
            },
            {
                method: 'WestJet points conversion (100 Avion = 100 WestJet pts / $1)',
                centsPerPoint: '1.0¢',
                verdict: 'Solid Floor',
                note: 'Handy for topping up a WestJet booking or Member Exclusive fare.',
            },
            {
                method: 'Statement credit ("Pay Back with Points") & gift cards',
                centsPerPoint: '0.58¢ – 0.71¢',
                verdict: 'Avoid',
                note: 'Loses 30%–42% of your points’ baseline travel value.',
            },
        ],
        transferPartners: [
            { partner: 'British Airways Avios', ratio: '1 : 1 (often 1 : 1.3 promo)', note: 'Available to Avion Elite cardholders (Platinum, Visa Infinite, Infinite Privilege).' },
            { partner: 'Cathay Pacific Asia Miles', ratio: '1 : 1', note: 'Strong for transpacific flights to Asia and Oneworld partners.' },
            { partner: 'American Airlines AAdvantage', ratio: '10 : 7', note: 'Rare Canadian transfer path to AAdvantage miles (Japan Airlines / Qantas sweet spots).' },
            { partner: 'WestJet Rewards', ratio: '1 : 1 (100 pts = $1)', note: 'Direct conversion to WestJet points.' },
        ],
        directCatalogPrograms: ['avion'],
        strategySections: [
            {
                heading: 'The RBC ION+ + Avion Visa Infinite 2-card power combo',
                body: 'On its own, [RBC ION+ Visa](/card/rbc-ion-plus-visa/) earns 3x Avion points on groceries, dining, gas, transit, and streaming ($48/yr), but sits in the Avion Premium tier (capped at ~0.58¢–1¢). Hold an [RBC Avion Visa Infinite](/card/rbc-avion-visa-infinite/) alongside it and transfer your ION+ points 1:1 into your Avion Elite pool — instantly unlocking the Air Travel Schedule and Avios transfers!',
            },
            {
                heading: 'Wait for RBC’s 30% Avios transfer bonus',
                body: 'If you fly Oneworld carriers (British Airways, Qatar Airways, Iberia, Japan Airlines, American), RBC periodically boosts Avion → Avios transfers by 30%. Turning 50,000 Avion into 65,000 Avios is one of Canada’s easiest value multipliers.',
            },
        ],
        faqs: [
            {
                question: 'What is the difference between RBC ION+ Avion points and Avion Visa Infinite points?',
                answer: 'RBC ION and ION+ earn Avion Premium points, which cannot access the Air Travel Redemption Schedule or airline transfers on their own. However, if you also hold an Avion Elite card (Avion Visa Platinum, Visa Infinite, or Visa Infinite Privilege), you can move ION/ION+ points 1:1 into your Elite account for full transfer and flight-chart value.',
            },
            {
                question: 'How much are 55,000 RBC Avion points worth?',
                answer: 'At the 1.0¢ travel portal floor, 55,000 Avion points equal $550 CAD. Using the Air Travel Redemption Schedule or a British Airways Avios transfer, 55,000 points are typically worth $825–$1,100+.',
            },
            {
                question: 'Can I transfer RBC Avion points to Aeroplan?',
                answer: 'No. RBC Avion transfers to British Airways Avios, Cathay Pacific Asia Miles, American Airlines AAdvantage, and WestJet — not Aeroplan.',
            },
        ],
        relatedHubSlugs: ['travel', 'rewards', 'westjet'],
        relatedGuideSlugs: ['rbc-vs-td-vs-scotiabank-credit-cards', 'credit-card-points-value-canada'],
        relatedStoreSlugs: ['westjet', 'petro-canada-esso-shell'],
        relatedMatchupSlugs: [
            'rbc-avion-visa-infinite-vs-td-first-class-travel-visa-infinite',
            'rbc-avion-visa-infinite-vs-cibc-aventura-visa-infinite',
            'amex-cobalt-vs-rbc-avion-visa-infinite',
        ],
    },
    {
        slug: 'cibc-aventura',
        calculatorId: 'cibc-aventura',
        name: 'CIBC Aventura',
        shortName: 'CIBC Aventura',
        category: 'Flexible Bank Points',
        title: 'CIBC Aventura Points Guide & Best Credit Cards in Canada (2027) | Credit Card Finder',
        h1: 'CIBC Aventura Points in Canada (2027): Value, Flight Chart & Best Cards',
        description:
            'Complete Canadian guide to CIBC Aventura points: Aventura Airline Rewards Chart (up to 1.8¢+), flexible travel redemptions, NEXUS & lounge perks, and all 6 CIBC Aventura cards.',
        intro: 'CIBC Aventura is CIBC’s flagship flexible travel program — combining a lucrative Airline Rewards Chart for short-haul and North American flights (up to ~1.8¢–2.0¢/point) with straightforward 1.0¢ flexible portal bookings and generous card perks like 4 DragonPass lounge visits and NEXUS fee rebates.',
        quickFacts: {
            currencyType: 'Flexible bank travel points (fixed flight chart + travel portal)',
            expiryRule: 'Never expire while your CIBC Aventura credit card account remains open',
            transferPartnersSummary: 'No external airline transfers — value comes from the Aventura Airline Rewards Chart & CIBC Rewards Centre',
            bestUse: 'Aventura Airline Rewards Chart on expensive short-haul & North American flights (1.3¢–2.0¢)',
            worstUse: 'Payment with Points statement credit (0.625¢/pt) or merchandise',
        },
        redemptionOptions: [
            {
                method: 'Aventura Airline Rewards Chart (maxing regional fare cap)',
                centsPerPoint: '1.3¢ – 2.0¢',
                verdict: 'Sweet Spot',
                note: 'Redeem 10,000–20,000 pts for short-haul flights up to a $400 base fare, or 25,000–35,000 pts for long-haul North America up to $800.',
            },
            {
                method: 'Flexible travel via CIBC Rewards Centre (hotels, flights, cars)',
                centsPerPoint: '1.0¢ fixed',
                verdict: 'Solid Floor',
                note: '100 points = $1 toward any travel booked through CIBC’s portal.',
            },
            {
                method: 'Shopping with Points / statement credit',
                centsPerPoint: '0.625¢',
                verdict: 'Avoid',
                note: '16,000 points for $100 credit sacrifices ~38% of your baseline travel value.',
            },
        ],
        directCatalogPrograms: ['aventura points'],
        strategySections: [
            {
                heading: 'Why CIBC Aventura Visa Infinite is a top First-Year-Free pick',
                body: 'The [CIBC Aventura Visa Infinite](/card/cibc-aventura-visa-infinite-card/) frequently offers a First-Year-Free annual fee waiver alongside 4 Visa Airport Companion (DragonPass) lounge passes, a NEXUS fee rebate, and a strong welcome bonus — making it one of Canada’s easiest Year-1 travel keepers.',
            },
            {
                heading: 'Target regional flights where cash prices spike',
                body: 'Because the Aventura Airline Rewards Chart caps points per distance band up to a maximum base fare, short-haul Canadian routes (like Toronto–Halifax or Calgary–Kelowna) with $350–$400 base fares routinely deliver 1.7¢–2.0¢ per point.',
            },
        ],
        faqs: [
            {
                question: 'Can you transfer CIBC Aventura points to Aeroplan?',
                answer: 'No. CIBC Aventura points cannot be transferred to Aeroplan or other airline programs. They are redeemed through CIBC’s Airline Rewards Chart or CIBC Rewards Centre.',
            },
            {
                question: 'How much are 45,000 CIBC Aventura points worth?',
                answer: 'Booked flexibly through CIBC Rewards Centre at 1.0¢/point, 45,000 points equal $450 CAD. Using the Aventura Airline Rewards Chart on pricier economy flights (1.3¢–1.8¢/pt), they can deliver $585–$810+ in airfare.',
            },
            {
                question: 'What is the difference between CIBC Aventura Gold and Aventura Visa Infinite?',
                answer: 'Both share the same $139 fee, 4 lounge visits, NEXUS credit, and earn rates — the key difference is eligibility: Aventura Gold requires only $15,000 household income (no $60k Visa Infinite requirement), while Visa Infinite adds Visa Infinite dining/hotel perks.',
            },
        ],
        relatedHubSlugs: ['travel', 'airport-lounge', 'first-year-free'],
        relatedGuideSlugs: ['how-to-choose-travel-credit-card-canada', 'credit-card-points-value-canada'],
        relatedStoreSlugs: ['air-canada', 'westjet'],
        relatedMatchupSlugs: [
            'rbc-avion-visa-infinite-vs-cibc-aventura-visa-infinite',
            'cibc-aeroplan-visa-infinite-vs-cibc-aventura-visa-infinite',
            'td-first-class-travel-vs-cibc-aventura-visa-infinite',
        ],
    },
    {
        slug: 'scene-plus',
        calculatorId: 'scene-plus',
        name: 'Scene+',
        shortName: 'Scene+',
        category: 'Flexible Bank Points',
        title: 'Scene+ Points Guide & Best Scotiabank Credit Cards in Canada (2027)',
        h1: 'Scene+ Points in Canada (2027): Value, Redemption Rules & Best Credit Cards',
        description:
            'Complete Canadian guide to Scene+ points: flat 1.0¢ value on any travel purchase or Empire groceries (Sobeys/FreshCo), 0% FX Scotiabank cards, and every Scene+ card ranked.',
        intro: 'Scene+ is Canada’s easiest no-headache points program. Unlike dynamic airline programs where you have to hunt for award seats, Scene+ gives you a crisp, guaranteed 1.0¢ per point across EVERY travel purchase (via Apply Points to Travel within 12 months), Empire grocery stores (Sobeys, Safeway, FreshCo, Farm Boy), and Cineplex movies.',
        quickFacts: {
            currencyType: 'Fixed-value lifestyle & travel points (100 points = $1.00 CAD)',
            expiryRule: '24 months of inactivity (prevented automatically with any Scotiabank Scene+ card activity)',
            transferPartnersSummary: 'No airline transfers — redeem at 1.0¢ flat on ANY travel charge or groceries instead',
            bestUse: 'Apply Points to Travel (any airline, hotel, Airbnb, transit within 12 months) or Sobeys/FreshCo groceries (1.0¢)',
            worstUse: 'General non-travel statement credits (~0.67¢–0.70¢) or merchandise',
        },
        redemptionOptions: [
            {
                method: 'Apply Points to Travel (any airline, hotel, Airbnb, Uber/transit)',
                centsPerPoint: '1.0¢ fixed',
                verdict: 'Sweet Spot',
                note: 'Book anywhere (even cheap seat sales or direct hotels), then erase the charge on your Scotiabank card at 100 pts = $1 within 12 months.',
            },
            {
                method: 'Groceries at Sobeys, Safeway, FreshCo, Foodland, IGA & Farm Boy',
                centsPerPoint: '1.0¢ fixed',
                verdict: 'Sweet Spot',
                note: '1,000 points = $10 right at the checkout register — cash-like simplicity without needing to travel.',
            },
            {
                method: 'Cineplex movies, Recipe restaurants & Home Hardware',
                centsPerPoint: '1.0¢ fixed',
                verdict: 'Solid Floor',
                note: '1,000 points = $10 across Scene+ retail & dining partners.',
            },
            {
                method: 'Non-travel statement credit',
                centsPerPoint: '0.67¢ – 0.70¢',
                verdict: 'Avoid',
                note: 'Never take a general statement credit when groceries and travel give a guaranteed 1.0¢.',
            },
        ],
        directCatalogPrograms: ['scene+ points'],
        strategySections: [
            {
                heading: 'Why Scotiabank Gold Amex + Passport Visa Infinite dominate Scene+',
                body: 'The [Scotiabank Gold American Express Card](/card/scotiabank-gold-american-express-card/) is Canada’s earning powerhouse (6x at Sobeys/Safeway/FreshCo/Farm Boy, 5x other groceries & dining, 3x transit/streaming) with 0% FX fees, while [Scotiabank Passport Visa Infinite](/card/scotiabank-passport-visa-infinite-card/) adds 6 airport lounge visits and worldwide Visa acceptance with 0% FX fees. Both feed the exact same Scene+ balance.',
            },
            {
                heading: 'Book seat sales anywhere, then erase with Scene+',
                body: 'Because Scene+ lets you book directly with any airline, Expedia, Airbnb, or boutique hotel — and still earn airline miles on the cash ticket — it is the easiest travel currency in Canada for travellers who hate award-chart restrictions.',
            },
        ],
        faqs: [
            {
                question: 'How much are 10,000 Scene+ points worth?',
                answer: '10,000 Scene+ points are worth exactly $100 CAD toward any travel purchase charged to a Scotiabank Scene+ card, or $100 off groceries at Sobeys, Safeway, FreshCo, Foodland, IGA, and Farm Boy.',
            },
            {
                question: 'Which Scotiabank card earns 6x Scene+ points?',
                answer: 'The Scotiabank Gold American Express Card earns 6 Scene+ points per dollar (6% back) at participating Empire grocery stores (Sobeys, Safeway, FreshCo, Foodland, IGA, Thrifty Foods, Farm Boy) in Canada, plus 5x at other grocers and restaurants.',
            },
            {
                question: 'Is Scene+ better than Aeroplan?',
                answer: 'Scene+ wins on simplicity and flexibility (guaranteed 1.0¢ on any travel or groceries, zero blackout dates, 0% FX on top cards). Aeroplan wins on maximum ceiling (1.8¢–2.5¢+ on international & business-class partner flights) if you enjoy planning award trips.',
            },
        ],
        relatedHubSlugs: ['scene-plus', 'groceries', 'travel'],
        relatedGuideSlugs: ['scene-plus-explained', 'aeroplan-vs-scene-plus-canada', 'foreign-transaction-fees-canada'],
        relatedStoreSlugs: ['sobeys-freshco', 'metro-food-basics', 'uber-uber-eats'],
        relatedMatchupSlugs: [
            'amex-cobalt-vs-scotiabank-gold-amex',
            'scotiabank-passport-visa-infinite-vs-scotiabank-gold-amex',
            'scotiabank-gold-amex-vs-mbna-rewards-world-elite',
        ],
    },
    {
        slug: 'td-rewards',
        calculatorId: 'td-rewards',
        name: 'TD Rewards',
        shortName: 'TD Rewards',
        category: 'Flexible Bank Points',
        title: 'TD Rewards Points Guide & Best Canadian Credit Cards (2027) | Credit Card Finder',
        h1: 'TD Rewards Points in Canada (2027): Value, Expedia for TD & Best Cards',
        description:
            'Complete Canadian guide to TD Rewards points: why 200 points = $1 (0.5¢) on Expedia for TD, Book Any Way travel (0.4¢), and every TD Rewards credit card compared.',
        intro: 'TD Rewards is TD’s flexible travel and everyday points currency. Its headline multipliers look huge (up to 8x on Expedia for TD and 6x on groceries/dining), because each point is worth 0.5¢ on Expedia for TD (200 points = $1) — meaning 6x TD Rewards equals a crisp 3.0% return on travel.',
        quickFacts: {
            currencyType: 'Fixed-value bank points (200 points = $1.00 on Expedia for TD)',
            expiryRule: 'Never expire while your TD Rewards credit card remains open and in good standing',
            transferPartnersSummary: 'No airline transfer partners — redeem via Expedia for TD (0.5¢) or Book Any Way travel (0.4¢)',
            bestUse: 'Expedia for TD travel bookings (flights, hotels, packages, car rentals) at 200 pts = $1 (0.5¢/pt)',
            worstUse: 'Statement credit (0.25¢/pt) or Amazon.ca Shop with Points (~0.33¢/pt)',
        },
        redemptionOptions: [
            {
                method: 'Expedia for TD travel bookings',
                centsPerPoint: '0.5¢ fixed (200 pts = $1)',
                verdict: 'Sweet Spot',
                note: 'Always your highest value redemption — turns TD First Class Travel’s 6x groceries/dining into 3% and 8x portal travel into 4%.',
            },
            {
                method: 'Book Any Way travel (outside Expedia for TD)',
                centsPerPoint: '0.4¢ fixed (250 pts = $1)',
                verdict: 'Solid Floor',
                note: 'Redeem against travel booked anywhere (useful for Airbnb or direct airline promos), at a 20% haircut vs. Expedia for TD.',
            },
            {
                method: 'Amazon.ca Shop with Points / Starbucks',
                centsPerPoint: '0.33¢',
                verdict: 'Avoid',
                note: '300 points = $1 loses one-third of your Expedia for TD value.',
            },
            {
                method: 'Account statement credit',
                centsPerPoint: '0.25¢',
                verdict: 'Avoid',
                note: '400 points = $1 cuts your value in half compared to Expedia for TD.',
            },
        ],
        directCatalogPrograms: ['td rewards'],
        strategySections: [
            {
                heading: 'Translate TD Rewards multipliers by dividing by 2',
                body: 'Because 1 TD Rewards point = 0.5¢ on Expedia for TD, simply divide any TD earn rate by 2 to compare apples-to-apples with cash back or 1¢ currencies: [TD First Class Travel Visa Infinite](/card/td-first-class-travel-visa-infinite-card/)’s 8x Expedia for TD = 4%, 6x groceries/dining/transit = 3%, 4x recurring bills = 2%, and 2x base = 1%.',
            },
            {
                heading: 'Maximize the annual $100 TD Travel Credit',
                body: 'TD First Class Travel Visa Infinite includes a $100 annual Expedia for TD travel credit on a $500+ booking plus 4 Visa Airport Companion lounge passes and a birthday bonus — effectively cutting the $139 annual fee to $39/year if you book one hotel or flight.',
            },
        ],
        faqs: [
            {
                question: 'How much are 100,000 TD Rewards points worth?',
                answer: '100,000 TD Rewards points are worth exactly $500 CAD on Expedia for TD (200 pts = $1), $400 on Book Any Way travel (250 pts = $1), or only $250 as a statement credit.',
            },
            {
                question: 'Can I transfer TD Rewards points to Aeroplan?',
                answer: 'No. TD Rewards and Aeroplan are completely separate ecosystems — if you want Aeroplan points from TD, apply for a TD Aeroplan Visa card instead.',
            },
        ],
        relatedHubSlugs: ['travel', 'hotel', 'first-year-free'],
        relatedGuideSlugs: ['rbc-vs-td-vs-scotiabank-credit-cards', 'credit-card-points-value-canada'],
        relatedStoreSlugs: ['air-canada', 'tim-hortons-starbucks'],
        relatedMatchupSlugs: [
            'rbc-avion-visa-infinite-vs-td-first-class-travel-visa-infinite',
            'td-aeroplan-visa-infinite-vs-td-first-class-travel',
            'td-first-class-travel-vs-scotiabank-passport-visa-infinite',
        ],
    },
    {
        slug: 'westjet-rewards',
        calculatorId: 'westjet-points',
        name: 'WestJet Rewards',
        shortName: 'WestJet points',
        category: 'Airline & Transferable',
        title: 'WestJet Rewards Points Guide & Best RBC Credit Cards (2027) | Credit Card Finder',
        h1: 'WestJet Rewards in Canada (2027): Points Value, Companion Voucher & Best Cards',
        description:
            'Complete Canadian guide to WestJet points (100 pts = $1 CAD): how the annual companion voucher works, free checked bags for up to 9 flyers, RBC Avion transfers, and top WestJet cards.',
        intro: 'WestJet Rewards modernized from WestJet dollars to WestJet points (100 points = $1 CAD), allowing points to cover taxes, fees, seat selection, and Member Exclusive fares on WestJet and WestJet Vacations. For Western Canadian flyers, pairing the program with the WestJet RBC World Elite Mastercard unlocks some of Canada’s easiest airline savings.',
        quickFacts: {
            currencyType: 'Fixed-value airline points (100 points = $1.00 CAD on WestJet)',
            expiryRule: 'WestJet points do not expire',
            transferPartnersSummary: 'Inbound 1:1 from RBC Avion Rewards (100 Avion = 100 WestJet pts = $1); no outbound airline transfers',
            bestUse: 'WestJet flights, Member Exclusive fares (up to ~1.2¢/pt), and pairing with the annual Companion Voucher',
            worstUse: 'Non-flight redemptions or letting an annual Companion Voucher expire unused',
        },
        redemptionOptions: [
            {
                method: 'WestJet Member Exclusive fares',
                centsPerPoint: '1.1¢ – 1.3¢',
                verdict: 'Sweet Spot',
                note: 'Select points-only fares that discount the points required below the standard 100 pts = $1 rate.',
            },
            {
                method: 'Standard WestJet flights, taxes, fees & WestJet Vacations',
                centsPerPoint: '1.0¢ fixed (100 pts = $1)',
                verdict: 'Solid Floor',
                note: 'Simple, transparent cash-off redemptions with zero blackout dates.',
            },
            {
                method: 'Companion Voucher exchange for 4 lounge passes',
                centsPerPoint: 'Flat perk',
                verdict: 'Solid Floor',
                note: 'If you fly solo and won’t use the annual companion voucher, convert it into 4 airport lounge vouchers.',
            },
        ],
        transferPartners: [
            {
                partner: 'RBC Avion Rewards → WestJet points',
                ratio: '1 : 1 (100 pts = $1)',
                note: 'Avion Visa Platinum, Visa Infinite & Infinite Privilege points convert directly to WestJet points.',
            },
        ],
        directCatalogPrograms: ['westjet points'],
        transferCardSlugs: [
            'rbc-avion-visa-infinite',
            'rbc-avion-visa-infinite-privilege',
            'rbc-avion-visa-platinum',
        ],
        transferCardsNote:
            'RBC Avion Visa Elite cards convert Avion points directly into WestJet points (100 Avion = 100 WestJet points = $1 CAD), giving you a second way to build your WestJet balance.',
        strategySections: [
            {
                heading: 'Why checked bags + companion voucher beat earn rate alone',
                body: 'Even if you only put a few transactions a year on the [WestJet RBC World Elite Mastercard](/card/westjet-rbc-world-elite-mastercard/), a single round-trip flight for a family of four saves $280+ in checked bag fees — paying the $139 annual fee twice over before you even touch the annual round-trip companion voucher.',
            },
            {
                heading: 'Use the companion voucher on long-haul Canada / Hawaii / Europe routes',
                body: 'WestJet’s annual companion voucher sets a fixed base fare ($119 within Canada/continental U.S. or $399 to Hawaii, Mexico, Caribbean & Europe, plus taxes/fees). Using it on a $900+ peak-season flight saves $400–$600+ in one booking.',
            },
        ],
        faqs: [
            {
                question: 'How much are 45,000 WestJet points worth?',
                answer: 'At the standard 100 points = $1 CAD rate, 45,000 WestJet points are worth $450 CAD toward WestJet flights, taxes, fees, and WestJet Vacations (and potentially $500+ on Member Exclusive fares).',
            },
            {
                question: 'Can I use WestJet points to pay taxes and fees?',
                answer: 'Yes — under the updated WestJet Rewards points structure, you can use WestJet points to cover the entire ticket including taxes, fees, and surcharges (not just base fare like the old WestJet dollars system).',
            },
        ],
        relatedHubSlugs: ['westjet', 'travel', 'rewards'],
        relatedGuideSlugs: ['how-to-choose-travel-credit-card-canada', 'credit-card-points-value-canada'],
        relatedStoreSlugs: ['westjet', 'petro-canada-esso-shell'],
        relatedMatchupSlugs: [
            'westjet-rbc-world-elite-vs-westjet-rbc-mastercard',
            'westjet-rbc-world-elite-vs-rbc-avion-visa-infinite',
            'td-aeroplan-visa-infinite-vs-westjet-rbc-world-elite',
        ],
    },
    {
        slug: 'bmo-rewards',
        calculatorId: 'bmo-rewards',
        name: 'BMO Rewards',
        shortName: 'BMO Rewards',
        category: 'Flexible Bank Points',
        title: 'BMO Rewards Points Guide & Best Canadian Credit Cards (2027) | Credit Card Finder',
        h1: 'BMO Rewards Points in Canada (2027): Value (0.67¢) & Best Credit Cards',
        description:
            'Complete Canadian guide to BMO Rewards points: 150 points = $1 (0.67¢) on travel and BMO investments, 5x eclipse Visa Infinite math, and all 4 BMO Rewards credit cards.',
        intro: 'BMO Rewards powers BMO’s Eclipse and Ascend credit cards, delivering a clean fixed value of 150 points = $1 CAD (about 0.67¢/point) on travel booked anywhere via Pay with Points OR deposited directly into an eligible BMO InvestorLine / savings account.',
        quickFacts: {
            currencyType: 'Fixed-value bank points (150 points = $1.00 CAD / ~0.67¢/pt)',
            expiryRule: 'Never expire while your BMO Rewards credit card remains open',
            transferPartnersSummary: 'No airline transfers — redeem at 0.67¢ on any travel purchase or BMO investment/savings accounts',
            bestUse: 'Pay with Points on travel within 90 days (150 pts = $1) or BMO InvestorLine / savings deposits (150 pts = $1)',
            worstUse: 'Standard non-travel statement credit (200 pts = $1 / 0.5¢) or merchandise',
        },
        redemptionOptions: [
            {
                method: 'Pay with Points on travel (booked anywhere within 90 days)',
                centsPerPoint: '0.67¢ fixed (150 pts = $1)',
                verdict: 'Sweet Spot',
                note: 'Covers flights, hotels, Airbnb, and car rentals booked on any site — no portal markup.',
            },
            {
                method: 'Deposit into BMO InvestorLine / BMO Savings / TFSA / RRSP',
                centsPerPoint: '0.67¢ fixed (150 pts = $1)',
                verdict: 'Sweet Spot',
                note: 'Rare Canadian bank perk: convert points directly into real investment cash at the full travel rate!',
            },
            {
                method: 'General non-travel statement credit',
                centsPerPoint: '0.50¢ (200 pts = $1)',
                verdict: 'Avoid',
                note: 'Loses 25% of value compared to travel or BMO investment redemptions.',
            },
        ],
        directCatalogPrograms: ['bmo rewards points'],
        strategySections: [
            {
                heading: 'Convert BMO multipliers into real CAD return',
                body: 'At 0.67¢ per point, [BMO eclipse Visa Infinite](/card/bmo-eclipse-visa-infinite-card/)’s 5x on groceries, dining, gas, and transit equals a 3.33% return (plus a $50 annual lifestyle credit and 10% bonus when adding an authorized user). [BMO Ascend World Elite Mastercard](/card/bmo-ascend-world-elite-mastercard/) earns 5x travel (3.33%) and 3x dining/entertainment/recurring bills (2.0%) plus 4 lounge visits.',
            },
            {
                heading: 'Use BMO investment redemptions for cash-like liquidity',
                body: 'If you aren’t travelling this year, redeeming 15,000 BMO Rewards points for $100 directly into a BMO Savings or InvestorLine account keeps the full 0.67¢ travel rate instead of taking a 0.50¢ statement credit.',
            },
        ],
        faqs: [
            {
                question: 'How much are 60,000 BMO Rewards points worth?',
                answer: 'At 150 points = $1 (about 0.67¢/pt), 60,000 BMO Rewards points equal exactly $400 CAD on travel or into an eligible BMO savings/investment account — versus $300 as a regular statement credit.',
            },
            {
                question: 'Is BMO Ascend World Elite or BMO eclipse Visa Infinite better?',
                answer: 'Choose BMO eclipse Visa Infinite ($120 fee, $50 lifestyle credit) for everyday groceries, dining, gas, and transit (5x). Choose BMO Ascend World Elite ($150 fee) for Mastercard acceptance (Costco/Walmart), 4 lounge passes, and strong travel insurance.',
            },
        ],
        relatedHubSlugs: ['rewards', 'travel', 'airport-lounge'],
        relatedGuideSlugs: ['credit-card-points-value-canada', 'how-to-choose-travel-credit-card-canada'],
        relatedStoreSlugs: ['loblaws-no-frills', 'walmart-canada'],
        relatedMatchupSlugs: [
            'bmo-eclipse-visa-infinite-vs-amex-cobalt',
            'bmo-ascend-world-elite-vs-rbc-avion-visa-infinite',
            'bmo-eclipse-visa-infinite-vs-rbc-ion-plus-visa',
        ],
    },
    {
        slug: 'pc-optimum',
        calculatorId: 'pc-optimum',
        name: 'PC Optimum',
        shortName: 'PC Optimum',
        category: 'Hotel & Retail',
        title: 'PC Optimum Points Guide & Best PC Financial Credit Cards (2027) | Credit Card Finder',
        h1: 'PC Optimum Points in Canada (2027): Value, Bonus Days & Best Credit Cards',
        description:
            'Complete Canadian guide to PC Optimum points: 10,000 pts = $10 grocery value, Shoppers Drug Mart Bonus Redemption events (~40%–50% boost), and all PC Financial Mastercards.',
        intro: 'PC Optimum is Canada’s largest everyday grocery and pharmacy loyalty program, accepted at Loblaws, No Frills, Real Canadian Superstore, Maxi, Provigo, Shoppers Drug Mart, Pharmaprix, and Esso/Mobil. Every 10,000 points equals $10 off groceries — and strategic Shoppers Drug Mart Bonus Redemption events can boost 200,000 points from $200 up to $300+.',
        quickFacts: {
            currencyType: 'Retail grocery & pharmacy points (10,000 points = $10.00 CAD / 0.1¢)',
            expiryRule: 'Points do not expire while your PC Optimum account stays active',
            transferPartnersSummary: 'No airline/bank transfers — redeem directly at Loblaw grocery banners & Shoppers Drug Mart',
            bestUse: 'Shoppers Drug Mart Bonus Redemption Events (e.g. 200k pts = $300 / 0.15¢) or 10,000 pts = $10 on groceries',
            worstUse: 'Redeeming small chunks on overpriced convenience items instead of groceries or Bonus Redemption events',
        },
        redemptionOptions: [
            {
                method: 'Shoppers Drug Mart Bonus Redemption Events',
                centsPerPoint: '0.13¢ – 0.15¢',
                verdict: 'Sweet Spot',
                note: 'Periodic promos stretch 200,000 points ($200 base) into $270–$300 on cosmetics, electronics, or household staples.',
            },
            {
                method: 'Groceries at Loblaws, No Frills, Superstore, Maxi & Provigo',
                centsPerPoint: '0.10¢ fixed (10k pts = $10)',
                verdict: 'Solid Floor',
                note: 'Instant, tax-friendly $10 increments right at checkout.',
            },
            {
                method: 'Esso / Mobil car washes & fuel discounts',
                centsPerPoint: '0.10¢',
                verdict: 'Solid Floor',
                note: '4,000 pts for 10¢/L off up to 40L ($4 value).',
            },
        ],
        directCatalogPrograms: ['pc optimum'],
        strategySections: [
            {
                heading: 'Should you pay with a PC Mastercard or a 4%–5% card?',
                body: 'Remember: you earn personalized PC Optimum app offers NO MATTER WHICH card you tap. For $0 annual fee, the [PC World Elite Mastercard](/card/pc-world-elite-mastercard/) is stellar at Shoppers Drug Mart (4.5% back) and Loblaw grocers (3% back). But if you spend $800+/month at No Frills or Loblaws, scanning the PC Optimum app and paying with [MBNA Rewards World Elite](/card/mbna-rewards-world-elite-mastercard/) (5x) or [Scotia Momentum Visa Infinite](/card/scotia-momentum-visa-infinite-card/) (4%) often earns more net CAD.',
            },
            {
                heading: 'Save points for Shoppers 20x earn + Bonus Redemption cycles',
                body: 'The classic Canadian PC Optimum cycle is earning big chunks during Shoppers Drug Mart 20x points weekends, then holding 200,000+ points until a Mega Redemption Event (Black Friday or quarterly promos) for an extra $100 free.',
            },
        ],
        faqs: [
            {
                question: 'How much are 100,000 PC Optimum points worth?',
                answer: '100,000 PC Optimum points are worth $100 CAD at Loblaws, No Frills, Real Canadian Superstore, and Shoppers Drug Mart — or up to $130–$140 during Shoppers Drug Mart Bonus Redemption Events.',
            },
            {
                question: 'Which PC Financial Mastercard is best?',
                answer: 'The $0 PC World Elite Mastercard is the top no-fee PC card (30 pts/$ = 3% at Loblaw grocers and 45 pts/$ = 4.5% at Shoppers Drug Mart, requiring $80k personal / $150k household income). If you do not meet the World Elite income threshold, start with the $0 PC Mastercard or PC World Mastercard.',
            },
        ],
        relatedHubSlugs: ['groceries', 'no-annual-fee', 'cash-back'],
        relatedGuideSlugs: ['pc-optimum-explained', 'best-grocery-credit-cards-canada'],
        relatedStoreSlugs: ['loblaws-no-frills', 'shoppers-drug-mart', 'petro-canada-esso-shell'],
        relatedMatchupSlugs: [
            'rogers-red-world-elite-vs-pc-world-elite',
            'pc-world-elite-vs-pc-world-mastercard',
            'tangerine-money-back-vs-pc-world-elite',
        ],
    },
    {
        slug: 'marriott-bonvoy',
        calculatorId: 'marriott-bonvoy',
        name: 'Marriott Bonvoy',
        shortName: 'Marriott Bonvoy',
        category: 'Hotel & Retail',
        title: 'Marriott Bonvoy Canada Guide & Best Hotel Credit Cards (2027) | Credit Card Finder',
        h1: 'Marriott Bonvoy in Canada (2027): Points Value, Free Night Award & Best Cards',
        description:
            'Complete Canadian guide to Marriott Bonvoy points: realistic 0.7¢–1.1¢ CAD hotel valuations, 5th Night Free strategy, Amex MR 1:1.2 transfers, and the Marriott Bonvoy Amex.',
        intro: 'Marriott Bonvoy is Canada’s dominant hotel loyalty program — with 8,800+ properties worldwide (Ritz-Carlton, St. Regis, W, Westin, Sheraton, Courtyard, Fairfield) and the country’s single highest-value keeper hotel card: the Marriott Bonvoy American Express Card, whose annual 35,000-point Free Night Award routinely covers a $250–$400 hotel stay for a $120 fee.',
        quickFacts: {
            currencyType: 'Dynamic hotel points (no fixed cash floor; typical 0.7¢–1.1¢ CAD)',
            expiryRule: '24 months of inactivity (prevented by any Bonvoy credit card spend or stay)',
            transferPartnersSummary: 'Inbound 1:1.2 from Amex Membership Rewards; outbound 3:1 to 35+ airlines (+5,000 mile bonus per 60,000 Bonvoy)',
            bestUse: '5-night award stays (Stay for 5, Pay for 4) & topping up the annual 35k Free Night Award (0.9¢–1.2¢+)',
            worstUse: 'Converting points to gift cards or booking low-cash-rate suburban hotels under 0.6¢/pt',
        },
        redemptionOptions: [
            {
                method: '5-night award stays ("Stay for 5, Pay for 4" — 5th night free)',
                centsPerPoint: '0.9¢ – 1.3¢+',
                verdict: 'Sweet Spot',
                note: 'Automatically drops the cheapest night to 0 points on any 5-night points booking — an instant 20% value boost.',
            },
            {
                method: 'Annual 35,000-point Free Night Award (+ up to 15k top-up)',
                centsPerPoint: '0.8¢ – 1.2¢',
                verdict: 'Sweet Spot',
                note: 'Included every card anniversary on the Marriott Bonvoy Amex ($120 fee) — easily worth $250–$400 CAD on city or resort stays.',
            },
            {
                method: 'Standard 1–4 night hotel award redemptions',
                centsPerPoint: '0.7¢ – 0.9¢',
                verdict: 'Solid Floor',
                note: 'Always check cash rate vs. points using the CPP Checker below before booking.',
            },
            {
                method: 'Airline transfers (60,000 Bonvoy = 25,000 miles)',
                centsPerPoint: '0.5¢ – 0.8¢',
                verdict: 'Avoid',
                note: 'Useful only for topping up hard-to-earn airline programs like Alaska or JAL — otherwise keep Bonvoy for hotels.',
            },
        ],
        transferPartners: [
            {
                partner: 'Amex Membership Rewards (Canada) → Marriott Bonvoy',
                ratio: '1 : 1.2',
                note: '10,000 Amex MR = 12,000 Marriott Bonvoy points (watch for 20%–30% transfer promos).',
            },
            {
                partner: 'Marriott Bonvoy → 35+ Airlines (Aeroplan, Avios, Alaska, United, ANA, etc.)',
                ratio: '3 : 1 (+5k / 60k)',
                note: '60,000 Bonvoy transfers to 25,000 miles on most partners (20,000 on American/Delta/Avianca).',
            },
        ],
        directCatalogPrograms: ['marriott bonvoy points'],
        transferCardSlugs: [
            'american-express-cobalt-card',
            'american-express-gold-rewards-card',
            'the-platinum-card',
            'american-express-green-card',
        ],
        transferCardsNote:
            'Canadian American Express Membership Rewards cards transfer 1:1.2 to Marriott Bonvoy — meaning Amex Cobalt’s 5x groceries & dining equals 6 Bonvoy points per dollar!',
        strategySections: [
            {
                heading: 'Why Canadians hold Marriott Bonvoy Amex even if they barely swipe it',
                body: 'The [Marriott Bonvoy American Express Card](/card/marriott-bonvoy-american-express-card/) costs $120/year and delivers an annual 35,000-point Free Night Award (redeemable on rooms up to 50,000 points by topping up 15k points) plus 15 Elite Night Credits toward Platinum Elite status. One weekend hotel stay per year puts you solidly ahead.',
            },
            {
                heading: 'Earn 6x Bonvoy on groceries with Amex Cobalt',
                body: 'The Bonvoy Amex itself earns 5x at Marriott hotels and 2x everywhere else. To rack up Bonvoy points faster for a 5-night resort redemption, earn 5x MR on groceries & dining with [Amex Cobalt](/card/american-express-cobalt-card/) and transfer 1:1.2 (= 6 Bonvoy pts/$) when you are ready to book.',
            },
        ],
        faqs: [
            {
                question: 'How much are 50,000 Marriott Bonvoy points worth in CAD?',
                answer: 'At a conservative 0.8¢ CAD per point, 50,000 Marriott Bonvoy points are worth about $400 CAD — and $450–$550+ when combined with Marriott’s 5th Night Free perk or peak-season city hotels.',
            },
            {
                question: 'Is the Marriott Bonvoy American Express Card worth the $120 fee?',
                answer: 'Yes for almost anyone who stays at a Marriott property at least once per year: redeeming the anniversary 35,000-point Free Night Award on a $250–$350/night hotel room covers the $120 annual fee by 2x–3x.',
            },
            {
                question: 'Does Amex Platinum include Marriott Bonvoy Gold Elite status?',
                answer: 'Yes. The Platinum Card from American Express includes complimentary Marriott Bonvoy Gold Elite status (plus Hilton Honors Gold), room upgrades when available, and 2 p.m. late checkout.',
            },
        ],
        relatedHubSlugs: ['hotel', 'travel', 'rewards'],
        relatedGuideSlugs: ['how-to-choose-travel-credit-card-canada', 'credit-card-points-value-canada'],
        relatedStoreSlugs: ['air-canada', 'sobeys-freshco'],
        relatedMatchupSlugs: [
            'marriott-bonvoy-amex-vs-amex-gold-rewards',
            'amex-gold-rewards-vs-scotiabank-passport-visa-infinite',
            'amex-platinum-vs-amex-gold-rewards',
        ],
    },
];

export const LOYALTY_PROGRAM_BY_SLUG = new Map<string, LoyaltyProgramPillar>(
    LOYALTY_PROGRAMS.map((p) => [p.slug, p]),
);

export function getLoyaltyProgramSlugs(): string[] {
    return LOYALTY_PROGRAMS.map((p) => p.slug);
}

export function getLoyaltyProgramBySlug(slug: string): LoyaltyProgramPillar | undefined {
    return LOYALTY_PROGRAM_BY_SLUG.get(slug);
}

export function getCalculatorProgramForPillar(
    pillar: LoyaltyProgramPillar,
): CalculatorPointProgram | undefined {
    return CALCULATOR_POINT_PROGRAMS.find((p) => p.id === pillar.calculatorId);
}

export function getDirectCardsForProgram(
    cards: CreditCard[],
    pillar: LoyaltyProgramPillar,
): CreditCard[] {
    const allowed = new Set(pillar.directCatalogPrograms.map((s) => s.toLowerCase()));
    return cards
        .filter((c) => allowed.has((c.rewardsProgram || '').trim().toLowerCase()))
        .sort((a, b) => (b.annualFee ?? 0) - (a.annualFee ?? 0) || a.creditCardName.localeCompare(b.creditCardName));
}

export function getTransferCardsForProgram(
    cards: CreditCard[],
    pillar: LoyaltyProgramPillar,
): CreditCard[] {
    if (!pillar.transferCardSlugs || pillar.transferCardSlugs.length === 0) return [];
    const bySlug = new Map(cards.map((c) => [c.slug, c]));
    return pillar.transferCardSlugs
        .map((s) => bySlug.get(s))
        .filter((c): c is CreditCard => Boolean(c));
}
