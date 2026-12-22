export type AcceptanceStatus = 'yes' | 'no' | 'online-only';

export type MerchantCategory =
    | 'Groceries'
    | 'Warehouse & Retail'
    | 'Dining & Coffee'
    | 'Home & Pharmacy'
    | 'Gas & Transit'
    | 'Telecom & Bills'
    | 'Travel & Airlines'
    | 'Rent & Taxes';

export const MERCHANT_CATEGORIES: readonly MerchantCategory[] = [
    'Groceries',
    'Warehouse & Retail',
    'Dining & Coffee',
    'Home & Pharmacy',
    'Gas & Transit',
    'Telecom & Bills',
    'Travel & Airlines',
    'Rent & Taxes',
];

export interface StorePick {
    slug: string;
    badge: string;
    why: string;
}

export interface StoreGuide {
    slug: string;
    name: string;
    shortName: string;
    category: MerchantCategory;
    title: string;
    h1: string;
    description: string;
    intro: string;
    acceptance: {
        visa: AcceptanceStatus;
        mastercard: AcceptanceStatus;
        amex: AcceptanceStatus;
        note: string;
    };
    mccCoding: {
        primaryCode: string;
        codesAsGrocery: 'yes' | 'no' | 'mastercard-only';
        summary: string;
    };
    topPicks: StorePick[];
    tips: { heading: string; body: string }[];
    faqs: { question: string; answer: string }[];
    relatedHubSlugs: string[];
    relatedGuideSlugs: string[];
    relatedMatchupSlugs: string[];
}

export interface MerchantDirectoryEntry {
    name: string;
    aliases?: string[];
    category: MerchantCategory;
    visa: AcceptanceStatus;
    mastercard: AcceptanceStatus;
    amex: AcceptanceStatus;
    mccBadge: string;
    codesAsGrocery: 'yes' | 'no' | 'mastercard-only';
    quickTip: string;
    topCardSlugs: string[];
    storeSlug?: string;
}

export const STORE_GUIDES: StoreGuide[] = [
    {
        slug: 'walmart-canada',
        name: 'Walmart & Walmart Supercentre Canada',
        shortName: 'Walmart Canada',
        category: 'Warehouse & Retail',
        title: 'Best Credit Cards for Walmart Canada (2027) — Grocery Coding & Acceptance',
        h1: 'Best Credit Cards for Walmart Canada (2027)',
        description:
            'Which credit cards earn the most at Walmart Canada? Mastercard codes Walmart Supercentre as groceries while Visa and Amex usually do not. Compare top Canadian picks.',
        intro: 'Walmart Canada accepts Visa, Mastercard, and American Express, but merchant category coding (MCC) makes a huge difference in how much you earn. Only Mastercard routinely codes Walmart Supercentre locations as grocery stores — Visa and Amex treat Walmart as a general superstore/discount retailer, earning only their 1%–2% base rate.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'Walmart Canada stores and Walmart.ca accept Visa, Mastercard, and American Express.',
        },
        mccCoding: {
            primaryCode: 'Grocery on Mastercard (Supercentres) / Discount Store on Visa & Amex',
            codesAsGrocery: 'mastercard-only',
            summary:
                'Mastercard codes most Walmart Supercentre in-store checkouts as grocery (MCC 5411). Visa and Amex exclude Walmart from grocery multipliers, so use a grocery Mastercard or a high flat-rate card.',
        },
        topPicks: [
            {
                slug: 'mbna-rewards-world-elite-mastercard',
                badge: 'Best Overall Points',
                why: 'Earns 5x MBNA Rewards points at Walmart Supercentres (coded as grocery on Mastercard) up to $50,000/yr, plus a 10% birthday bonus — effectively ~4.5%–5.5% back.',
            },
            {
                slug: 'bmo-cashback-world-elite-mastercard',
                badge: 'Best Cash Back',
                why: 'Earns 5% cash back on groceries up to $500/month at Walmart Supercentres because Mastercard codes them as grocery.',
            },
            {
                slug: 'rogers-red-world-elite-mastercard',
                badge: 'Best $0 Fee (Rogers Customers)',
                why: 'Earns 2% cash back on every CAD purchase for Rogers, Fido, or Shaw customers — boosted to 3% effective value when redeemed toward Rogers/Fido/Shaw bills, even on Walmart.ca.',
            },
            {
                slug: 'walmart-rewards-mastercard',
                badge: 'Best Store Card ($0 Fee)',
                why: 'Earns elevated Walmart Reward Dollars online at Walmart.ca and in-store with no annual fee and no $80k income requirement.',
            },
            {
                slug: 'tangerine-money-back-credit-card',
                badge: 'Best $0 Flexible Grocery Pick',
                why: 'Pick Groceries as one of your 2% Money-Back categories to earn 2% at Walmart Supercentres with no annual fee or income threshold.',
            },
        ],
        tips: [
            {
                heading: 'Why Visa and Amex grocery cards disappoint at Walmart',
                body: 'Cards like the [American Express Cobalt Card](/card/american-express-cobalt-card/) and [Scotia Momentum Visa Infinite +](/card/scotia-momentum-visa-infinite-plus-card/) explicitly exclude superstores like Walmart from their grocery categories. Swiping them at Walmart drops your earn rate down to 1x/1%.',
            },
            {
                heading: 'Walmart.ca online orders vs. in-store Supercentre',
                body: 'In-store Walmart Supercentre checkouts code as grocery on Mastercard, but online Walmart.ca orders can code as general merchandise or discount retail depending on fulfillment. For Walmart.ca, a high base-rate card like [Rogers Red World Elite Mastercard](/card/rogers-red-world-elite-mastercard/) or [Walmart Rewards Mastercard](/card/walmart-rewards-mastercard/) is more reliable.',
            },
        ],
        faqs: [
            {
                question: 'Does Walmart Canada accept American Express?',
                answer: 'Yes. Walmart Canada accepts American Express, Visa, and Mastercard in-store and online at Walmart.ca. However, Amex does not code Walmart as a grocery store, so Amex grocery multipliers like Cobalt 5x only earn 1x at Walmart.',
            },
            {
                question: 'Does Walmart Supercentre code as groceries in Canada?',
                answer: 'On Mastercard, yes — most Walmart Supercentre locations in Canada code as grocery stores (MCC 5411), triggering grocery bonuses on cards like MBNA Rewards World Elite, BMO CashBack World Elite, and Tangerine Money-Back. On Visa and Amex, Walmart generally does not code as grocery.',
            },
            {
                question: 'What is the best no-fee credit card for Walmart Canada?',
                answer: 'If you have a Rogers, Fido, or Shaw service, the Rogers Red Mastercard or Rogers Red World Elite Mastercard earns 2% (or 3% toward Rogers bills) with $0 fee. Otherwise, Tangerine Money-Back (2% grocery category) or Walmart Rewards Mastercard are strong $0 options.',
            },
        ],
        relatedHubSlugs: ['groceries', 'cash-back', 'no-annual-fee'],
        relatedGuideSlugs: ['best-grocery-credit-cards-canada', 'amex-acceptance-canada'],
        relatedMatchupSlugs: [
            'bmo-cashback-world-elite-vs-rogers-red-world-elite',
            'mbna-rewards-world-elite-vs-national-bank-world-elite',
            'rogers-red-mastercard-vs-tangerine-money-back',
        ],
    },
    {
        slug: 'costco-canada',
        name: 'Costco & Costco.ca Canada',
        shortName: 'Costco Canada',
        category: 'Warehouse & Retail',
        title: 'Best Credit Cards for Costco Canada (2027) — Warehouse & Online',
        h1: 'Best Credit Cards for Costco Canada (2027)',
        description:
            'Costco Canada warehouses only accept Mastercard, not Visa or Amex, and never code as groceries. Compare the highest-earning Canadian Mastercards for Costco in 2027.',
        intro: 'Costco Canada warehouses accept Mastercard credit cards only (no Visa, no American Express), while Costco.ca accepts both Visa and Mastercard. Because Costco codes as a wholesale club rather than a grocery store on every network, flat-rate base earn rate matters more than grocery multipliers.',
        acceptance: {
            visa: 'online-only',
            mastercard: 'yes',
            amex: 'no',
            note: 'Costco Canada warehouses accept Mastercard only. Costco.ca online accepts both Mastercard and Visa. Amex is not accepted.',
        },
        mccCoding: {
            primaryCode: 'Wholesale Club (MCC 5300)',
            codesAsGrocery: 'no',
            summary:
                'Costco never codes as groceries on any card network. Only your Mastercard’s everyday base earn rate (or Costco-specific gas/restaurant rates on the CIBC Costco Mastercard) applies in-warehouse.',
        },
        topPicks: [
            {
                slug: 'rogers-red-world-elite-mastercard',
                badge: 'Best Overall at Costco ($0 Fee)',
                why: 'Earns 1.5% flat cash back for non-Rogers customers, or 2% (3% effective toward Rogers/Fido/Shaw bills) for Rogers customers — easily beating the CIBC Costco Mastercard’s 1% in-warehouse rate.',
            },
            {
                slug: 'rogers-red-world-legend-mastercard',
                badge: 'Best Premium Rogers Pick',
                why: 'Same 2%/3% Rogers cash-back engine at Costco warehouses plus elevated travel perks for qualifying high-income households.',
            },
            {
                slug: 'cibc-costco-mastercard',
                badge: 'Best for Costco Gas & Costco.ca',
                why: 'No annual fee (with Costco membership), doubles as your membership card, earns 3% at Costco Gas & restaurants and 2% at Costco.ca — though only 1% inside the warehouse.',
            },
            {
                slug: 'mbna-rewards-world-elite-mastercard',
                badge: 'Best One-Card Grocery + Costco',
                why: 'Earns 1x base (1.1x with birthday bonus) at Costco while crushing 5x on regular groceries, dining, and household bills on the exact same Mastercard.',
            },
            {
                slug: 'rogers-red-mastercard',
                badge: 'Best No-Income-Requirement Pick',
                why: 'No $80,000 World Elite income threshold; Rogers/Fido/Shaw customers still earn 2% (3% toward Rogers bills) inside every Costco warehouse for $0/yr.',
            },
        ],
        tips: [
            {
                heading: 'The Costco.ca Visa Shop Card workaround',
                body: 'If you are chasing a Visa welcome bonus (or want to use a Visa card at Costco), you can buy Costco Shop Cards online at Costco.ca with a Visa credit card and spend them inside the warehouse. Note that gift card purchases still earn base rate, not grocery multipliers.',
            },
            {
                heading: 'Don’t assume the CIBC Costco Mastercard wins inside the warehouse',
                body: 'The [CIBC Costco Mastercard](/card/cibc-costco-mastercard/) earns 3% at Costco Gas and 2% on Costco.ca, but only 1% inside Costco warehouses. If you spend $600/month inside Costco, a 2%–3% [Rogers Red World Elite Mastercard](/card/rogers-red-world-elite-mastercard/) earns $72–$144 more per year on the exact same cart.',
            },
        ],
        faqs: [
            {
                question: 'Does Costco Canada take Visa or American Express?',
                answer: 'Costco Canada warehouses accept Mastercard credit cards (and Interac debit), not Visa or American Express. Costco.ca accepts both Visa and Mastercard online, but still does not accept Amex.',
            },
            {
                question: 'Does Costco code as groceries on Mastercard?',
                answer: 'No. Costco codes as a wholesale club (MCC 5300), not a grocery store. Grocery multipliers like BMO CashBack World Elite 5% or MBNA Rewards World Elite 5% only earn their 1% / 1x base rate at Costco.',
            },
            {
                question: 'Which credit card earns the highest cash back inside Costco Canada?',
                answer: 'For Rogers, Fido, or Shaw customers, the Rogers Red Mastercard or Rogers Red World Elite Mastercard earns 2% cash back (worth 3% when redeemed on Rogers/Fido/Shaw bills) with $0 annual fee. For non-Rogers shoppers, Rogers Red World Elite still earns 1.5% flat.',
            },
        ],
        relatedHubSlugs: ['costco', 'cash-back', 'no-annual-fee'],
        relatedGuideSlugs: ['costco-credit-card-canada', 'best-cash-back-credit-cards-canada'],
        relatedMatchupSlugs: [
            'rogers-red-world-elite-vs-cibc-costco-mastercard',
            'rogers-red-mastercard-vs-cibc-costco-mastercard',
            'rogers-red-world-legend-vs-rogers-red-world-elite',
        ],
    },
    {
        slug: 'loblaws-no-frills',
        name: 'Loblaws, No Frills & Real Canadian Superstore',
        shortName: 'Loblaws & No Frills',
        category: 'Groceries',
        title: 'Best Credit Cards for Loblaws, No Frills & Superstore (2027)',
        h1: 'Best Credit Cards for Loblaws, No Frills & Real Canadian Superstore (2027)',
        description:
            'Loblaws, No Frills, and Real Canadian Superstore do not accept American Express. Compare the best Canadian Visa and Mastercard grocery cards that stack with PC Optimum.',
        intro: 'Loblaw-banner grocery stores — including Loblaws, No Frills, Real Canadian Superstore, Your Independent Grocer, Fortinos, Zehrs, Provigo, and Maxi — accept Visa and Mastercard only (no American Express). That means Canada’s most popular food card (Amex Cobalt) cannot be used here, making high-multiplier Visa and Mastercard grocery cards essential.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'no',
            note: 'Loblaw grocery banners accept Visa and Mastercard only. American Express is NOT accepted at Loblaws, No Frills, Superstore, Maxi, or Provigo (Shoppers Drug Mart is the exception and does accept Amex).',
        },
        mccCoding: {
            primaryCode: 'Grocery Store / Supermarket (MCC 5411)',
            codesAsGrocery: 'yes',
            summary:
                'Loblaws, No Frills, Real Canadian Superstore, Maxi, Provigo, Fortinos, and Zehrs all reliably code as groceries on both Visa and Mastercard.',
        },
        topPicks: [
            {
                slug: 'mbna-rewards-world-elite-mastercard',
                badge: 'Best Overall Points (5x)',
                why: 'Earns 5x MBNA Rewards points at Loblaws, No Frills, and Superstore up to $50,000/yr + 10% birthday bonus, and you can still scan your PC Optimum app to double-dip.',
            },
            {
                slug: 'national-bank-world-elite-mastercard',
                badge: 'Best Travel + Groceries (5x)',
                why: 'Earns 5x À la carte Rewards on groceries & dining up to $2,500/month on Mastercard, paired with strong 60-day travel medical insurance and annual travel-fee refunds.',
            },
            {
                slug: 'scotia-momentum-visa-infinite-plus-card',
                badge: 'Best Cash Back Visa (4%)',
                why: 'Earns a clean 4% cash back on groceries and recurring bills up to $25,000/yr on Visa, stacking right on top of your PC Optimum app offers.',
            },
            {
                slug: 'bmo-cashback-world-elite-mastercard',
                badge: 'Best High-Rate Cash Back (5%)',
                why: 'Earns 5% cash back on your first $500/month in groceries — ideal for singles and couples shopping at No Frills or Loblaws.',
            },
            {
                slug: 'pc-world-elite-mastercard',
                badge: 'Best $0 Fee PC Optimum Card',
                why: 'Earns 30 PC Optimum points per dollar (3% back in groceries) at Loblaw banners with $0 annual fee and automatic PC Optimum integration.',
            },
        ],
        tips: [
            {
                heading: 'Always double-dip with the free PC Optimum app',
                body: 'You do not need a PC Financial Mastercard to earn PC Optimum offers. Scan your PC Optimum app or keytag at checkout, then pay with a 4%–5% Visa or Mastercard like [MBNA Rewards World Elite](/card/mbna-rewards-world-elite-mastercard/) or [Scotia Momentum Visa Infinite +](/card/scotia-momentum-visa-infinite-plus-card/) to stack store offers + credit card rewards.',
            },
            {
                heading: 'Why a 2-card Cobalt + Mastercard combo dominates in Canada',
                body: 'If you split your groceries between Loblaw banners and Amex-friendly stores (Sobeys/Metro/Farm Boy), pair an [Amex Cobalt](/card/american-express-cobalt-card/) with a $0 Mastercard like [Tangerine Money-Back](/card/tangerine-money-back-credit-card/) or [PC World Elite Mastercard](/card/pc-world-elite-mastercard/) using our [2-Card Combo Builder](/tools/credit-card-combo-builder/).',
            },
        ],
        faqs: [
            {
                question: 'Do Loblaws, No Frills, or Real Canadian Superstore accept Amex?',
                answer: 'No. Loblaw grocery banners (Loblaws, No Frills, Real Canadian Superstore, Zehrs, Fortinos, Maxi, Provigo, Your Independent Grocer) do not accept American Express. They accept Visa and Mastercard.',
            },
            {
                question: 'Is the PC World Elite Mastercard better than a 4%–5% cash back card at Loblaws?',
                answer: 'At $0 annual fee, the PC World Elite Mastercard earns 3% (30 pts/$) at Loblaw stores and 4.5% at Shoppers Drug Mart. However, paid cards like MBNA Rewards World Elite (5x) or Scotia Momentum Visa Infinite + (4%) often beat it in net CAD if your monthly grocery + bill spend is over ~$700–$1,000, because you still earn personalized PC Optimum app offers regardless of which card you pay with.',
            },
            {
                question: 'Does Real Canadian Superstore code as a grocery store?',
                answer: 'Yes. Unlike Walmart Supercentre, Real Canadian Superstore reliably codes as a grocery store (MCC 5411) on both Visa and Mastercard.',
            },
        ],
        relatedHubSlugs: ['groceries', 'cash-back', 'no-annual-fee'],
        relatedGuideSlugs: ['best-grocery-credit-cards-canada', 'pc-optimum-explained', 'amex-acceptance-canada'],
        relatedMatchupSlugs: [
            'amex-cobalt-vs-mbna-rewards-world-elite',
            'mbna-rewards-world-elite-vs-national-bank-world-elite',
            'scotia-momentum-visa-infinite-vs-cibc-dividend-visa-infinite',
        ],
    },
    {
        slug: 'amazon-ca',
        name: 'Amazon.ca',
        shortName: 'Amazon.ca',
        category: 'Warehouse & Retail',
        title: 'Best Credit Cards for Amazon.ca in Canada (2027)',
        h1: 'Best Credit Cards for Amazon.ca in Canada (2027)',
        description:
            'Compare the best Canadian credit cards for Amazon.ca — from the Amazon.ca Rewards Mastercard and Rogers Red World Elite to grocery gift-card multipliers.',
        intro: 'Amazon.ca accepts Visa, Mastercard, and American Express, and codes as online retail/bookstore (never groceries). You can maximize Amazon.ca either directly with a strong flat-rate or Amazon co-brand card, or by buying Amazon.ca gift cards at a grocery store with a 5x/6x card.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'Amazon.ca accepts Visa, Mastercard, and American Express.',
        },
        mccCoding: {
            primaryCode: 'Online Retail / Bookstores (MCC 5942)',
            codesAsGrocery: 'no',
            summary:
                'Direct Amazon.ca checkouts do not trigger grocery or dining multipliers. Only flat-rate cards, Amazon co-brand cards, or specific retail/recurring promos earn above 1%.',
        },
        topPicks: [
            {
                slug: 'rogers-red-world-elite-mastercard',
                badge: 'Best Direct Cash Back (2%–3%)',
                why: 'Earns 2% cash back on Amazon.ca for Rogers/Fido/Shaw customers (worth 3% redeemed on Rogers bills), or 1.5% flat for everyone else, with $0 annual fee and full purchase protection.',
            },
            {
                slug: 'amazon-ca-rewards-mastercard',
                badge: 'Best Prime Co-Brand ($0 Fee)',
                why: 'Earns 2.5% back at Amazon.ca and Whole Foods for Prime members (1.5% without Prime) plus 2.5% on foreign currency purchases to offset the 2.5% FX fee.',
            },
            {
                slug: 'simplycash-preferred-card-from-american-express',
                badge: 'Best Flat 2% Everything',
                why: 'Earns a straight 2% cash back on Amazon.ca and all non-category purchases plus 4% on gas and groceries, with strong Amex purchase protection and extended warranty.',
            },
            {
                slug: 'american-express-cobalt-card',
                badge: 'Best Gift-Card Multiplier (5x)',
                why: 'Direct Amazon.ca orders earn 1x, but buying Amazon.ca gift cards alongside groceries at Sobeys/Metro/FreshCo earns 5x Membership Rewards (keep in mind gift cards forfeit credit card extended warranty).',
            },
        ],
        tips: [
            {
                heading: 'Watch extended warranty before using gift cards on electronics',
                body: 'Buying an Amazon.ca gift card at a 5x grocery store is great for household staples and books, but for laptops, headphones, or appliances, pay directly with a credit card that includes purchase protection and extended warranty (such as [Rogers Red World Elite](/card/rogers-red-world-elite-mastercard/) or [SimplyCash Preferred](/card/simplycash-preferred-card-from-american-express/)).',
            },
            {
                heading: 'Avoid Amazon’s dynamic currency conversion on US orders',
                body: 'If you shop on Amazon.com in USD, never choose Amazon’s CAD currency converter — instead pay in USD using a 0% FX card from our [No FX Fee Credit Cards list](/no-foreign-transaction-fee-credit-cards/).',
            },
        ],
        faqs: [
            {
                question: 'Is the Amazon.ca Rewards Mastercard worth it in 2027?',
                answer: 'For Amazon Prime members who do not have Rogers/Fido/Shaw services, earning 2.5% back on Amazon.ca with $0 annual fee is solid. However, Rogers/Fido/Shaw customers earn 3% effective value on Amazon.ca (and everywhere else) with the Rogers Red World Elite Mastercard.',
            },
            {
                question: 'Does Amazon.ca accept American Express?',
                answer: 'Yes. Amazon.ca accepts American Express, Visa, and Mastercard.',
            },
            {
                question: 'Do I lose extended warranty if I pay with Amazon gift cards?',
                answer: 'Yes. Most Canadian credit card extended warranty and purchase protection policies require the full purchase price of the item to be charged directly to the credit card.',
            },
        ],
        relatedHubSlugs: ['cash-back', 'no-annual-fee', 'rewards'],
        relatedGuideSlugs: ['purchase-protection-extended-warranty-canada', 'best-cash-back-credit-cards-canada'],
        relatedMatchupSlugs: [
            'amazon-ca-rewards-mastercard-vs-rogers-red-world-elite',
            'simplycash-preferred-vs-rogers-red-world-elite',
            'rogers-red-mastercard-vs-tangerine-money-back',
        ],
    },
    {
        slug: 'sobeys-freshco',
        name: 'Sobeys, Safeway, FreshCo & Farm Boy',
        shortName: 'Sobeys & FreshCo',
        category: 'Groceries',
        title: 'Best Credit Cards for Sobeys, Safeway, FreshCo & Farm Boy (2027)',
        h1: 'Best Credit Cards for Sobeys, Safeway, FreshCo & Farm Boy (2027)',
        description:
            'Empire banners (Sobeys, Safeway, FreshCo, Foodland, IGA, Farm Boy) accept Amex, Visa, and Mastercard — unlocking 6x Scene+ and 5x Amex Cobalt earn rates.',
        intro: 'Empire Company grocery stores — Sobeys, Safeway, FreshCo, Foodland, IGA, Thrifty Foods, and Farm Boy — accept American Express, Visa, and Mastercard and partner directly with Scene+. That makes them the highest-earning grocery stores in Canada for credit card rewards.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'Sobeys, Safeway, FreshCo, Foodland, IGA, Thrifty Foods, and Farm Boy all accept American Express, Visa, and Mastercard.',
        },
        mccCoding: {
            primaryCode: 'Grocery Store / Supermarket (MCC 5411)',
            codesAsGrocery: 'yes',
            summary:
                'Reliably codes as groceries across Amex, Visa, and Mastercard — AND triggers Empire’s exclusive 6x Scene+ multiplier on Scotiabank Gold Amex.',
        },
        topPicks: [
            {
                slug: 'scotiabank-gold-american-express-card',
                badge: 'Best Simple Return (6x Scene+)',
                why: 'Earns an unbeatable 6x Scene+ points (6% back on groceries or travel at 1¢/pt) at Sobeys, Safeway, FreshCo, Foodland, IGA, and Farm Boy, plus 0% FX fees.',
            },
            {
                slug: 'american-express-cobalt-card',
                badge: 'Best Travel Points (5x MR)',
                why: 'Earns 5x Amex Membership Rewards up to $2,500/month — worth 10%+ when transferred 1:1 to Aeroplan for high-value flights, or 5% minimum as statement credit.',
            },
            {
                slug: 'mbna-rewards-world-elite-mastercard',
                badge: 'Best Mastercard Alternative (5x)',
                why: 'Earns 5x MBNA Rewards points on groceries with a huge $50,000/yr cap and 10% birthday bonus, and also works at Loblaws and Walmart.',
            },
            {
                slug: 'scotia-momentum-visa-infinite-plus-card',
                badge: 'Best Straight Cash Back (4%)',
                why: 'Earns 4% cash back on groceries and recurring bills with no point redemptions to manage.',
            },
            {
                slug: 'scotiabank-american-express-card',
                badge: 'Best $0 Fee Scene+ Card',
                why: 'Earns 3x Scene+ (3% back) at Empire grocery stores for $0 annual fee and no high income requirement.',
            },
        ],
        tips: [
            {
                heading: '6x Scene+ vs. 5x Amex Cobalt: which wins?',
                body: 'If you redeem points for cash/groceries at 1¢ each, [Scotiabank Gold Amex](/card/scotiabank-gold-american-express-card/) (6% return, $120 fee) beats [Amex Cobalt](/card/american-express-cobalt-card/) (5% floor, $191.88/yr). If you transfer Membership Rewards 1:1 to Aeroplan for flights worth 1.5¢–2¢+, Cobalt pulls ahead.',
            },
            {
                heading: 'Scan your Scene+ card even when paying with another card',
                body: 'You earn personalized Scene+ bonus offers on produce and weekly flyer items regardless of whether you pay with a Scotiabank card or an Amex Cobalt.',
            },
        ],
        faqs: [
            {
                question: 'Does FreshCo or Sobeys accept American Express?',
                answer: 'Yes. All Empire grocery banners — Sobeys, Safeway, FreshCo, Foodland, IGA, Thrifty Foods, and Farm Boy — accept American Express, Visa, and Mastercard.',
            },
            {
                question: 'Which credit card earns 6x at Sobeys and FreshCo?',
                answer: 'The Scotiabank Gold American Express Card earns 6 Scene+ points per dollar (worth 6% toward groceries or travel) at participating Empire grocery stores in Canada, up to $50,000 in combined bonus spend per year.',
            },
            {
                question: 'Does Farm Boy count for the 6x Scotiabank Gold Amex bonus?',
                answer: 'Yes. Farm Boy is an Empire banner participating in Scene+, earning 6x Scene+ on the Scotiabank Gold Amex and 5x Membership Rewards on the Amex Cobalt.',
            },
        ],
        relatedHubSlugs: ['groceries', 'scene-plus', 'rewards'],
        relatedGuideSlugs: ['scene-plus-explained', 'best-grocery-credit-cards-canada'],
        relatedMatchupSlugs: [
            'amex-cobalt-vs-scotiabank-gold-amex',
            'scotiabank-gold-amex-vs-mbna-rewards-world-elite',
            'scotiabank-passport-visa-infinite-vs-scotiabank-gold-amex',
        ],
    },
    {
        slug: 'metro-food-basics',
        name: 'Metro & Food Basics',
        shortName: 'Metro & Food Basics',
        category: 'Groceries',
        title: 'Best Credit Cards for Metro & Food Basics in Canada (2027)',
        h1: 'Best Credit Cards for Metro & Food Basics (2027)',
        description:
            'Metro, Food Basics, and Super C accept Amex, Visa, and Mastercard and code as groceries. Compare the best 5x points and 4%–5% cash-back cards for Metro.',
        intro: 'Metro, Food Basics, Super C, and Adonis accept American Express, Visa, and Mastercard and reliably code as standalone supermarkets — unlocking every top 5x food and grocery card in Canada while stacking with Moi Rewards.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'Metro, Food Basics, Super C, and Adonis accept American Express, Visa, and Mastercard.',
        },
        mccCoding: {
            primaryCode: 'Grocery Store / Supermarket (MCC 5411)',
            codesAsGrocery: 'yes',
            summary: 'Reliably codes as a standalone grocery store on Amex, Visa, and Mastercard.',
        },
        topPicks: [
            {
                slug: 'american-express-cobalt-card',
                badge: 'Best Overall Points (5x MR)',
                why: 'Earns 5x transferable Membership Rewards points (Aeroplan, Avios, Flying Blue) on groceries & dining up to $2,500/month.',
            },
            {
                slug: 'scotiabank-gold-american-express-card',
                badge: 'Best 5x Flexible Points',
                why: 'Earns 5x Scene+ (5% back on groceries/travel) at Metro and Food Basics with a $120 fee and 0% FX fees.',
            },
            {
                slug: 'bmo-cashback-world-elite-mastercard',
                badge: 'Best 5% Cash Back',
                why: 'Earns 5% straight cash back on your first $500/month in groceries plus 4% transit and 3% gas.',
            },
            {
                slug: 'scotia-momentum-visa-infinite-plus-card',
                badge: 'Best High-Cap Cash Back (4%)',
                why: 'Earns 4% cash back on groceries & recurring bills up to $25,000/yr — ideal for larger families spending over $500/month.',
            },
            {
                slug: 'tangerine-money-back-credit-card',
                badge: 'Best $0 Annual Fee',
                why: 'Select Groceries as one of your 2% Money-Back categories for simple $0-fee cash back.',
            },
        ],
        tips: [
            {
                heading: 'Stack Moi Rewards with any credit card',
                body: 'Metro and Food Basics participate in Moi Rewards (Ontario & Quebec). Scan your free Moi barcode before tapping a 5x card like [Amex Cobalt](/card/american-express-cobalt-card/) or [MBNA Rewards World Elite](/card/mbna-rewards-world-elite-mastercard/) to earn both.',
            },
            {
                heading: 'Watch monthly vs. annual grocery caps',
                body: 'BMO CashBack World Elite caps its 5% grocery rate at $500/month ($6,000/yr). Families spending $1,000+/month at Food Basics or Metro earn far more with [Amex Cobalt](/card/american-express-cobalt-card/) ($2,500/mo), [Scotia Momentum VI+](/card/scotia-momentum-visa-infinite-plus-card/) ($25,000/yr), or [MBNA Rewards World Elite](/card/mbna-rewards-world-elite-mastercard/) ($50,000/yr).',
            },
        ],
        faqs: [
            {
                question: 'Does Food Basics accept American Express?',
                answer: 'Yes. Both Metro and Food Basics (along with Super C in Quebec) accept American Express, Visa, and Mastercard.',
            },
            {
                question: 'Does Amex Cobalt earn 5x at Food Basics and Metro?',
                answer: 'Yes. Metro and Food Basics code as standalone grocery stores in Canada, earning 5x Membership Rewards on the American Express Cobalt Card up to $2,500/month in combined food and drink spend.',
            },
        ],
        relatedHubSlugs: ['groceries', 'rewards', 'cash-back'],
        relatedGuideSlugs: ['best-grocery-credit-cards-canada', 'amex-acceptance-canada'],
        relatedMatchupSlugs: [
            'amex-cobalt-vs-scotiabank-gold-amex',
            'amex-cobalt-vs-mbna-rewards-world-elite',
            'scotia-momentum-visa-infinite-vs-bmo-cashback-world-elite',
        ],
    },
    {
        slug: 'shoppers-drug-mart',
        name: 'Shoppers Drug Mart & Pharmaprix',
        shortName: 'Shoppers Drug Mart',
        category: 'Home & Pharmacy',
        title: 'Best Credit Cards for Shoppers Drug Mart & Pharmaprix (2027)',
        h1: 'Best Credit Cards for Shoppers Drug Mart & Pharmaprix (2027)',
        description:
            'Unlike Loblaws, Shoppers Drug Mart and Pharmaprix accept Amex, Visa, and Mastercard. Compare the best pharmacy, PC Optimum, and flat-rate Canadian cards.',
        intro: 'Even though Shoppers Drug Mart and Pharmaprix are owned by Loblaw, they DO accept American Express alongside Visa and Mastercard. Because they code as pharmacies/drugstores rather than grocery stores, standard grocery cards only earn 1% — making PC Optimum cards, drugstore-bonus cards, and high flat-rate cards the clear winners.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'Shoppers Drug Mart and Pharmaprix accept Visa, Mastercard, and American Express (unlike Loblaw grocery banners).',
        },
        mccCoding: {
            primaryCode: 'Drug Store / Pharmacy (MCC 5912)',
            codesAsGrocery: 'no',
            summary:
                'Codes as Pharmacy / Drug Store (MCC 5912), NOT groceries. Standard grocery cards earn only 1% unless the card specifically bonuses drugstores or Shoppers Drug Mart.',
        },
        topPicks: [
            {
                slug: 'pc-world-elite-mastercard',
                badge: 'Best Overall ($0 Fee, 4.5%)',
                why: 'Earns 45 PC Optimum points per dollar (4.5% back, including base 15 pts) at Shoppers Drug Mart / Pharmaprix with $0 annual fee — even higher during 20x points events.',
            },
            {
                slug: 'tangerine-money-back-credit-card',
                badge: 'Best $0 Cash Back (2%)',
                why: 'Drug Store is an eligible 2% Money-Back category, earning 2% straight cash back at Shoppers and Rexall while still scanning your PC Optimum app.',
            },
            {
                slug: 'rogers-red-world-elite-mastercard',
                badge: 'Best Rogers Cash Back (2%–3%)',
                why: 'Earns 2% (or 3% effective toward Rogers/Fido/Shaw bills) on every Shoppers purchase plus PC Optimum app points.',
            },
            {
                slug: 'simplii-financial-cash-back-visa',
                badge: 'Best $0 Visa (1.5% Drugstores)',
                why: 'Includes 1.5% cash back on drugstore purchases alongside 4% on restaurants for $0 annual fee.',
            },
            {
                slug: 'simplycash-preferred-card-from-american-express',
                badge: 'Best Flat 2% Amex',
                why: 'Earns 2% cash back on everything at Shoppers Drug Mart and works smoothly since Shoppers accepts Amex.',
            },
        ],
        tips: [
            {
                heading: 'Don’t use your 5x grocery card at Shoppers Drug Mart',
                body: 'Even if you buy milk, eggs, and snacks at Shoppers Drug Mart, the terminal codes as a pharmacy (MCC 5912), so [Amex Cobalt](/card/american-express-cobalt-card/) and [Scotia Momentum VI+](/card/scotia-momentum-visa-infinite-plus-card/) only earn 1x/1%.',
            },
            {
                heading: 'Time big purchases for 20x PC Optimum and Bonus Redemption events',
                body: 'Stacking the [PC World Elite Mastercard](/card/pc-world-elite-mastercard/) with in-app 20x points offers can push effective returns well past 30% in PC Optimum points — then redeem during Bonus Redemption Days for extra value.',
            },
        ],
        faqs: [
            {
                question: 'Does Shoppers Drug Mart accept American Express?',
                answer: 'Yes. Unlike Loblaws and No Frills, Shoppers Drug Mart and Pharmaprix accept American Express, Visa, and Mastercard.',
            },
            {
                question: 'Does Shoppers Drug Mart count as groceries on credit cards?',
                answer: 'No. Shoppers Drug Mart codes as a pharmacy/drugstore (MCC 5912), so grocery multipliers do not trigger. Use a PC Financial Mastercard, a drugstore-category card like Tangerine Money-Back, or a 2%–3% flat-rate card instead.',
            },
        ],
        relatedHubSlugs: ['cash-back', 'no-annual-fee', 'rewards'],
        relatedGuideSlugs: ['pc-optimum-explained', 'best-no-annual-fee-credit-cards-canada'],
        relatedMatchupSlugs: [
            'rogers-red-world-elite-vs-pc-world-elite',
            'tangerine-money-back-vs-simplii-financial-cash-back-visa',
            'rogers-red-mastercard-vs-tangerine-money-back',
        ],
    },
    {
        slug: 'canadian-tire',
        name: 'Canadian Tire, Sport Chek & Mark’s',
        shortName: 'Canadian Tire',
        category: 'Warehouse & Retail',
        title: 'Best Credit Cards for Canadian Tire, Sport Chek & Mark’s (2027)',
        h1: 'Best Credit Cards for Canadian Tire, Sport Chek & Mark’s (2027)',
        description:
            'Compare the best Canadian credit cards for Canadian Tire, Sport Chek, Mark’s, and Party City — including the $0 Triangle World Elite Mastercard with free roadside assistance.',
        intro: 'Canadian Tire, Sport Chek, Mark’s, Atmosphere, and Party City accept Visa, Mastercard, and American Express. For anyone who shops at Canadian Tire banners even a few times a year, the $0-fee Triangle World Elite Mastercard is one of Canada’s best niche cards thanks to 4% Canadian Tire Money, free roadside assistance, and unique bill-pay perks.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'Canadian Tire, Sport Chek, Mark’s, Atmosphere, and Party City accept Visa, Mastercard, and American Express.',
        },
        mccCoding: {
            primaryCode: 'Hardware / Auto / Sporting Goods Retail',
            codesAsGrocery: 'no',
            summary:
                'Codes as general/auto/sporting retail (not grocery). Triangle cards earn 4% CT Money at Canadian Tire banners; other cards earn their base rate.',
        },
        topPicks: [
            {
                slug: 'triangle-world-elite-mastercard',
                badge: 'Best Overall ($0 Fee + Roadside)',
                why: 'Earns 4% in Canadian Tire Money at Canadian Tire, Sport Chek, Mark’s & Atmosphere, includes complimentary Roadside Assistance Gold, 3% on groceries (up to $12k/yr), and unique 1% bill-pay on property taxes & utilities.',
            },
            {
                slug: 'triangle-mastercard',
                badge: 'Best No-Income-Requirement Pick',
                why: 'Same 4% CT Money at Canadian Tire banners and 0% 24-month equal-payment financing on purchases over $150, with no $80,000 income requirement and $0 annual fee.',
            },
            {
                slug: 'rogers-red-world-elite-mastercard',
                badge: 'Best Straight Cash Back (2%–3%)',
                why: 'If you prefer real cash back over Canadian Tire Money, Rogers customers earn 2% (3% toward Rogers bills) with $0 fee.',
            },
            {
                slug: 'simplycash-preferred-card-from-american-express',
                badge: 'Best Flat 2% Cash Back',
                why: 'Earns 2% cash back on every Canadian Tire, Sport Chek, or Mark’s purchase with strong purchase protection.',
            },
        ],
        tips: [
            {
                heading: 'The hidden Triangle World Elite bill-pay superpower',
                body: 'Inside the Canadian Tire Bank online portal, [Triangle World Elite Mastercard](/card/triangle-world-elite-mastercard/) cardholders can pay municipal property taxes, hydro/water utilities, and Canadian tuition bills with 0% extra fee and still earn 1% in CT Money — something almost no other Canadian credit card allows.',
            },
            {
                heading: 'Free Gold Roadside Assistance worth ~$100+/year',
                body: 'Even if you rarely shop at Canadian Tire, keeping the $0 [Triangle World Elite Mastercard](/card/triangle-world-elite-mastercard/) in your drawer covers towing and battery boosts across Canada and the U.S.',
            },
        ],
        faqs: [
            {
                question: 'Does Canadian Tire accept American Express?',
                answer: 'Yes. Canadian Tire, Sport Chek, Mark’s, and Party City accept American Express, Visa, and Mastercard.',
            },
            {
                question: 'Is the Triangle World Elite Mastercard really $0 annual fee?',
                answer: 'Yes. The Triangle World Elite Mastercard has a $0 annual fee and still includes Roadside Assistance Gold Plan, 4% CT Money at Canadian Tire banners, and 3% CT Money on groceries (up to $12,000/yr). It requires $80,000 personal or $150,000 household income.',
            },
        ],
        relatedHubSlugs: ['no-annual-fee', 'cash-back', 'gas'],
        relatedGuideSlugs: ['pay-rent-taxes-credit-card-canada', 'best-no-annual-fee-credit-cards-canada'],
        relatedMatchupSlugs: [
            'pc-world-elite-vs-triangle-world-elite',
            'triangle-world-elite-vs-triangle-mastercard',
        ],
    },
    {
        slug: 'air-canada',
        name: 'Air Canada & Air Canada Vacations',
        shortName: 'Air Canada',
        category: 'Travel & Airlines',
        title: 'Best Credit Cards for Air Canada Flights in Canada (2027)',
        h1: 'Best Credit Cards for Air Canada Flights (2027)',
        description:
            'Compare the best Canadian credit cards for booking Air Canada flights: free first checked bag, Maple Leaf Lounge access, Aeroplan transfer multipliers, and flight delay insurance.',
        intro: 'Air Canada accepts Visa, Mastercard, and American Express. Booking Air Canada flights with the right card can save $70+ per round trip on free first checked bags for up to 8 companions, unlock priority boarding and Maple Leaf Lounges, and protect your trip with comprehensive flight delay and baggage insurance.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'Air Canada and Air Canada Vacations accept Visa, Mastercard, and American Express.',
        },
        mccCoding: {
            primaryCode: 'Airlines / Air Canada (MCC 3009)',
            codesAsGrocery: 'no',
            summary:
                'Triggers airline, travel, and Air Canada direct earn multipliers as well as credit card travel insurance when you pay for your ticket (or Aeroplan taxes/fees) on the card.',
        },
        topPicks: [
            {
                slug: 'td-aeroplan-visa-infinite-card',
                badge: 'Best Core Air Canada Card',
                why: 'Includes free first checked bag on Air Canada flights for you and up to 8 companions, preferred Aeroplan pricing, 1.5x on Air Canada/gas/groceries, and travel insurance that even covers Aeroplan reward flight taxes.',
            },
            {
                slug: 'cibc-aeroplan-visa-infinite-card',
                badge: 'Best CIBC Equivalent',
                why: 'Near-identical Air Canada checked bag perks, preferred pricing, and comprehensive travel insurance — often paired with a First-Year-Free waiver and NEXUS rebate.',
            },
            {
                slug: 'american-express-aeroplan-card',
                badge: 'Best No-Income-Requirement Aeroplan',
                why: 'Earns 2x directly on Air Canada flights and includes the free first checked bag perk with no $60,000 personal income requirement.',
            },
            {
                slug: 'american-express-aeroplan-reserve-card',
                badge: 'Best Frequent Flyer / Lounges',
                why: 'Earns 3x on Air Canada, adds unlimited North American Maple Leaf Lounge access, Priority Check-in/Boarding, and an annual Worldwide Companion Pass after meeting spend.',
            },
            {
                slug: 'td-aeroplan-visa-infinite-privilege-credit-card',
                badge: 'Best Visa Aeroplan Privilege',
                why: 'Same Maple Leaf Lounge & priority Air Canada perks on the Visa network, plus 6 DragonPass lounge visits and up to 21 days of emergency travel medical.',
            },
        ],
        tips: [
            {
                heading: 'You don’t need to pay with your Aeroplan card to get the free checked bag',
                body: 'As long as your [TD Aeroplan Visa Infinite](/card/td-aeroplan-visa-infinite-card/), [CIBC Aeroplan Visa Infinite](/card/cibc-aeroplan-visa-infinite-card/), or [Amex Aeroplan Card](/card/american-express-aeroplan-card/) is linked to your Aeroplan number, Air Canada automatically grants the free first checked bag. Still, paying the flight (or award taxes/fees) on your Aeroplan card activates flight delay and baggage insurance!',
            },
            {
                heading: 'Earn faster every day with Amex Cobalt → Aeroplan 1:1',
                body: 'Many Canadian flyers hold an Aeroplan Visa Infinite for the free checked bag and travel insurance, while earning the bulk of their Aeroplan points at 5x on groceries and dining with the [American Express Cobalt Card](/card/american-express-cobalt-card/).',
            },
        ],
        faqs: [
            {
                question: 'Does Air Canada travel insurance cover Aeroplan points bookings?',
                answer: 'Yes — co-branded TD, CIBC, and Amex Aeroplan cards explicitly extend trip cancellation, interruption, flight delay, and baggage coverage when you book an Aeroplan reward flight and charge the taxes and fees to your Aeroplan credit card (confirm exact certificate terms).',
            },
            {
                question: 'Which card gives free Maple Leaf Lounge access on Air Canada?',
                answer: 'The American Express Aeroplan Reserve Card, TD Aeroplan Visa Infinite Privilege, and CIBC Aeroplan Visa Infinite Privilege all include unlimited access to domestic and transborder Maple Leaf Lounges when flying Air Canada or Star Alliance partners.',
            },
        ],
        relatedHubSlugs: ['aeroplan', 'travel', 'airport-lounge'],
        relatedGuideSlugs: ['aeroplan-for-beginners-canada', 'credit-card-travel-insurance-explained-canada'],
        relatedMatchupSlugs: [
            'td-aeroplan-visa-infinite-vs-cibc-aeroplan-visa-infinite',
            'td-aeroplan-visa-infinite-privilege-vs-amex-aeroplan-reserve',
            'td-aeroplan-visa-infinite-vs-amex-aeroplan-card',
        ],
    },
    {
        slug: 'westjet',
        name: 'WestJet & WestJet Vacations',
        shortName: 'WestJet',
        category: 'Travel & Airlines',
        title: 'Best Credit Cards for WestJet Flights in Canada (2027)',
        h1: 'Best Credit Cards for WestJet Flights (2027)',
        description:
            'Compare the best Canadian credit cards for flying WestJet: free first checked bag, annual companion voucher, WestJet points earn rates, and RBC Avion transfers.',
        intro: 'WestJet accepts Visa, Mastercard, and American Express. For Western Canadian flyers or anyone taking even one round-trip WestJet flight a year, the WestJet RBC World Elite Mastercard easily pays for its annual fee on checked bag savings and its annual companion voucher alone.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'WestJet and WestJet Vacations accept Visa, Mastercard, and American Express.',
        },
        mccCoding: {
            primaryCode: 'Airlines / WestJet (MCC 3132)',
            codesAsGrocery: 'no',
            summary:
                'Triggers WestJet co-brand multipliers, general travel multipliers, and credit card flight delay / trip cancellation coverage.',
        },
        topPicks: [
            {
                slug: 'westjet-rbc-world-elite-mastercard',
                badge: 'Best Overall WestJet Card',
                why: 'Includes free first checked bag for you + up to 8 companions, an annual round-trip companion voucher (exchangeable for lounge passes), and 2x on WestJet purchases.',
            },
            {
                slug: 'westjet-rbc-mastercard',
                badge: 'Best Low-Fee Starter ($39)',
                why: 'No $80k income requirement; earns WestJet points on everyday spend, dining, and WestJet flights for a low $39 annual fee.',
            },
            {
                slug: 'rbc-avion-visa-infinite',
                badge: 'Best Flexible Transfer Card',
                why: 'RBC Avion points convert directly to WestJet points (and British Airways Avios / Cathay / American), giving you airline flexibility plus a strong welcome bonus.',
            },
            {
                slug: 'scotiabank-passport-visa-infinite-plus-card',
                badge: 'Best No-FX Travel Backup',
                why: 'Includes 6 airport lounge visits/yr, 0% FX fees once you land abroad, and lets you redeem Scene+ points directly against any WestJet booking at 1¢/point.',
            },
        ],
        tips: [
            {
                heading: 'One WestJet trip pays the $139 fee',
                body: 'A single round-trip checked bag for two travellers on WestJet costs $140+. Linking the [WestJet RBC World Elite Mastercard](/card/westjet-rbc-world-elite-mastercard/) to your WestJet Rewards ID covers that immediately — even before counting the annual companion voucher.',
            },
            {
                heading: 'Use RBC Avion to top up WestJet balances',
                body: 'If you already earn points on an [RBC ION+ Visa](/card/rbc-ion-plus-visa/) (3x groceries/dining/gas) and transfer to [RBC Avion Visa Infinite](/card/rbc-avion-visa-infinite/), you can convert Avion points straight into WestJet points whenever you need a redemption top-up.',
            },
        ],
        faqs: [
            {
                question: 'Does the WestJet RBC World Elite Mastercard give free checked bags on UltraBasic fares?',
                answer: 'Yes — one of the biggest perks of the WestJet RBC World Elite Mastercard is that the free first checked bag benefit still applies for the primary cardholder and up to 8 companions on the same reservation when your WestJet Rewards ID is linked (confirm current WestJet fare rules before booking).',
            },
            {
                question: 'Can I transfer RBC Avion points to WestJet?',
                answer: 'Yes. RBC Avion Visa Platinum, Visa Infinite, and Visa Infinite Privilege cardholders can convert Avion points directly into WestJet points.',
            },
        ],
        relatedHubSlugs: ['westjet', 'travel', 'airport-lounge'],
        relatedGuideSlugs: ['how-to-choose-travel-credit-card-canada', 'credit-card-points-value-canada'],
        relatedMatchupSlugs: [
            'westjet-rbc-world-elite-vs-rbc-avion-visa-infinite',
            'westjet-rbc-world-elite-vs-westjet-rbc-mastercard',
            'td-aeroplan-visa-infinite-vs-westjet-rbc-world-elite',
        ],
    },
    {
        slug: 'uber-uber-eats',
        name: 'Uber & Uber Eats Canada',
        shortName: 'Uber & Uber Eats',
        category: 'Dining & Coffee',
        title: 'Best Credit Cards for Uber & Uber Eats in Canada (2027)',
        h1: 'Best Credit Cards for Uber & Uber Eats in Canada (2027)',
        description:
            'Compare the best Canadian credit cards for Uber rides and Uber Eats food delivery: 5x dining/delivery multipliers, 2x–4x transit cards, and Uber One perks.',
        intro: 'Uber and Uber Eats accept Visa, Mastercard, and American Express (plus Apple Pay / Google Pay). The key quirk is that Uber Rides code as transit/rideshare while Uber Eats codes as dining/food delivery — so one card that covers BOTH dining and transit makes life effortless.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'Uber and Uber Eats accept Visa, Mastercard, and American Express across Canada.',
        },
        mccCoding: {
            primaryCode: 'Uber Eats = Dining/Delivery (MCC 5812) | Uber Rides = Transit (MCC 4121)',
            codesAsGrocery: 'no',
            summary:
                'Uber Eats triggers dining & food delivery multipliers (up to 5x), while Uber Rides trigger transit & rideshare multipliers (2x–4%).',
        },
        topPicks: [
            {
                slug: 'american-express-cobalt-card',
                badge: 'Best Overall (5x Eats + 2x Rides)',
                why: 'Earns 5x Membership Rewards on Uber Eats (food delivery) AND 2x on Uber rides (transit), making it the cleanest single card in the Uber app.',
            },
            {
                slug: 'scotiabank-gold-american-express-card',
                badge: 'Best 5x Scene+ Eats + 3x Transit',
                why: 'Earns 5x Scene+ on Uber Eats and 3x Scene+ on Uber rides/transit — plus 0% FX fees when using Uber internationally.',
            },
            {
                slug: 'mbna-rewards-world-elite-mastercard',
                badge: 'Best Mastercard (5x Eats)',
                why: 'Earns 5x MBNA Rewards points on restaurants and food delivery with a massive $50k annual cap.',
            },
            {
                slug: 'simplii-financial-cash-back-visa',
                badge: 'Best $0 Fee Eats (4%)',
                why: 'Earns 4% cash back on restaurants, bars, coffee shops, and food delivery up to $5,000/yr for $0 annual fee.',
            },
            {
                slug: 'bmo-cashback-world-elite-mastercard',
                badge: 'Best Uber Rides (4% Transit)',
                why: 'Earns 4% cash back on transit & rideshare (up to $300/month), ideal for heavy Uber commuters.',
            },
        ],
        tips: [
            {
                heading: 'Switch cards when using Uber abroad',
                body: 'Outside Canada, Uber charges in local currency (USD, EUR, GBP, MXN). Switching your payment method in the Uber app to [Scotiabank Gold Amex](/card/scotiabank-gold-american-express-card/) or [Scotiabank Passport Visa Infinite +](/card/scotiabank-passport-visa-infinite-plus-card/) eliminates the 2.5% foreign transaction fee.',
            },
            {
                heading: 'Watch how Uber Cash reloads code',
                body: 'Pre-loading Uber Cash inside the app can sometimes code as general Uber transit rather than dining — if you want guaranteed 5x food delivery coding on Uber Eats, pay per order or buy Uber gift cards at a 5x grocery store.',
            },
        ],
        faqs: [
            {
                question: 'Does Uber Eats earn 5x on Amex Cobalt in Canada?',
                answer: 'Yes. Uber Eats food delivery orders in Canada earn 5x Membership Rewards on the American Express Cobalt Card (note that Uber Eats grocery orders generally code under the same food delivery merchant rather than standalone grocery, still earning 5x).',
            },
            {
                question: 'Does Uber Canada accept American Express?',
                answer: 'Yes. Both Uber rides and Uber Eats accept American Express, Visa, and Mastercard in Canada.',
            },
        ],
        relatedHubSlugs: ['dining', 'rewards', 'cash-back'],
        relatedGuideSlugs: ['best-dining-restaurant-credit-cards-canada', 'foreign-transaction-fees-canada'],
        relatedMatchupSlugs: [
            'amex-cobalt-vs-scotiabank-gold-amex',
            'tangerine-money-back-vs-simplii-financial-cash-back-visa',
        ],
    },
    {
        slug: 'rogers-fido-shaw',
        name: 'Rogers, Fido & Shaw Bills',
        shortName: 'Rogers / Fido / Shaw',
        category: 'Telecom & Bills',
        title: 'Best Credit Cards for Rogers, Fido & Shaw Bills (2027)',
        h1: 'Best Credit Cards for Rogers, Fido & Shaw Bills (2027)',
        description:
            'Maximize cash back on Rogers, Fido, and Shaw wireless/internet bills — compare Scotia Momentum 4% recurring cash back vs. Rogers Red World Elite 3% redemption value.',
        intro: 'Rogers, Fido, and Shaw bills accept Visa, Mastercard, and American Express and code as recurring telecom payments. You can earn 4% straight cash back on your monthly bill via a recurring-bills card, OR pair your Rogers/Fido/Shaw account with a Rogers Red Mastercard to unlock 3% effective cash back across EVERY other store you shop at.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'Rogers, Fido, and Shaw accept Visa, Mastercard, and American Express for auto-pay and one-time bill payments.',
        },
        mccCoding: {
            primaryCode: 'Telecom / Recurring Bill Payment (MCC 4814)',
            codesAsGrocery: 'no',
            summary:
                'Setting up pre-authorized auto-pay triggers recurring bill multipliers (3%–4% cash back or 5x household utilities on select cards).',
        },
        topPicks: [
            {
                slug: 'scotia-momentum-visa-infinite-plus-card',
                badge: 'Highest Direct Bill Rate (4%)',
                why: 'Earns 4% cash back on pre-authorized recurring bill payments (including Rogers, Fido, and Shaw) up to $25,000/yr combined with groceries.',
            },
            {
                slug: 'rogers-red-world-elite-mastercard',
                badge: 'Best Overall Ecosystem ($0 Fee)',
                why: 'Earns 2% cash back everywhere + 1.5x redemption bonus (3% effective!) when redeemed toward your Rogers, Fido, or Shaw bill, plus 5 Roam Like Home days/yr.',
            },
            {
                slug: 'rogers-red-mastercard',
                badge: 'Best No-Income-Requirement ($0)',
                why: 'Unlocks the exact same 2% → 3% Rogers redemption multiplier with $0 annual fee and no $80,000 World Elite income requirement.',
            },
            {
                slug: 'td-cash-back-visa-infinite-card',
                badge: 'Strong 3% Recurring Visa',
                why: 'Earns 3% cash back on recurring bills, groceries, and gas/transit (plus TD Auto Club roadside assistance).',
            },
            {
                slug: 'tangerine-money-back-credit-card',
                badge: 'Best $0 Non-Rogers Recurring (2%)',
                why: 'Pick Recurring Bill Payments as one of your 2% Money-Back categories for $0 annual fee.',
            },
        ],
        tips: [
            {
                heading: 'Pay the bill on Rogers Red vs. Scotia Momentum VI+',
                body: 'Remember: you must pay your Rogers/Fido/Shaw bill with your [Rogers Red World Elite](/card/rogers-red-world-elite-mastercard/) (at least for the portion you want to redeem against) to trigger the 1.5x (3% effective) cash-back redemption bonus on all your everyday spending. That 3% ecosystem lift across Costco, Amazon, and everyday bills usually dwarfs the extra 1% on just the phone bill.',
            },
            {
                heading: 'Check mobile device insurance before financing a new phone',
                body: 'If you finance a smartphone on a Rogers or Fido plan, charging the monthly wireless bill to a card with Mobile Device Insurance (like [Scotia Momentum VI+](/card/scotia-momentum-visa-infinite-plus-card/) or [Amex Cobalt](/card/american-express-cobalt-card/)) can protect your phone up to $1,000–$1,500 against theft or cracked screens.',
            },
        ],
        faqs: [
            {
                question: 'Do I get 3% cash back with the Rogers Red Mastercard?',
                answer: 'Yes, effectively. Eligible Rogers, Fido, or Shaw customers earn 2% cash back on all non-USD purchases, and receive a 1.5x redemption bonus when redeeming cash back against Rogers, Fido, or Shaw purchases/bills — turning 2% into 3% effective value.',
            },
            {
                question: 'Does Rogers charge a credit card fee for bill payments?',
                answer: 'Rogers, Fido, and Shaw allow credit card payments without a consumer surcharge on standard postpaid bills (always verify your account’s current auto-pay discount terms, as some plans offer a $5–$10/month auto-pay discount tied to pre-authorized bank payments).',
            },
        ],
        relatedHubSlugs: ['recurring-bills', 'mobile-insurance', 'cash-back'],
        relatedGuideSlugs: ['mobile-device-insurance-credit-cards-canada', 'best-cash-back-credit-cards-canada'],
        relatedMatchupSlugs: [
            'rogers-red-world-elite-vs-rogers-red-mastercard',
            'rogers-red-world-legend-vs-rogers-red-world-elite',
            'scotia-momentum-visa-infinite-vs-td-cash-back-visa-infinite',
        ],
    },
    {
        slug: 'bell-telus-bills',
        name: 'Bell, Telus & Recurring Telecom Bills',
        shortName: 'Bell & Telus Bills',
        category: 'Telecom & Bills',
        title: 'Best Credit Cards for Bell, Telus & Recurring Bills in Canada (2027)',
        h1: 'Best Credit Cards for Bell, Telus & Recurring Bills (2027)',
        description:
            'Compare the best Canadian credit cards for Bell, Telus, Virgin Plus, Koodo, internet, and streaming recurring bills — plus mobile device insurance protection.',
        intro: 'Bell, Telus, Virgin Plus, Koodo, and Freedom Mobile accept Visa, Mastercard, and American Express (note that some Telus/Koodo plans charge a small credit card processing fee or tie auto-pay discounts to bank debit, so check your invoice first). When credit card auto-pay makes sense, recurring-bill cards earn up to 4%–5x AND can unlock $1,000+ in mobile device insurance.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'Bell, Telus, Virgin Plus, Koodo, and Freedom Mobile accept Visa, Mastercard, and American Express (verify any carrier credit-card processing fee or bank auto-pay discount before switching).',
        },
        mccCoding: {
            primaryCode: 'Telecom / Pre-Authorized Recurring Bill (MCC 4814)',
            codesAsGrocery: 'no',
            summary:
                'Must be set up as pre-authorized recurring payments to trigger recurring-bill multipliers (manual one-time payments often earn only 1%).',
        },
        topPicks: [
            {
                slug: 'scotia-momentum-visa-infinite-plus-card',
                badge: 'Best Cash Back (4% Recurring)',
                why: 'Earns 4% cash back on pre-authorized recurring bills and groceries (up to $25k/yr) AND includes up to $1,000 Mobile Device Insurance.',
            },
            {
                slug: 'mbna-rewards-world-elite-mastercard',
                badge: 'Best Points (5x Utilities & Bills)',
                why: 'Earns 5x MBNA Rewards on household utilities, memberships, and digital media up to $50k/yr + up to $1,000 Mobile Device Insurance.',
            },
            {
                slug: 'td-cash-back-visa-infinite-card',
                badge: 'Best 3% Recurring + Roadside',
                why: 'Earns 3% cash back on recurring bills, groceries, and gas/transit plus Mobile Device Insurance and Deluxe TD Auto Club.',
            },
            {
                slug: 'tangerine-money-back-credit-card',
                badge: 'Best $0 Annual Fee (2%)',
                why: 'Pick Recurring Bill Payments as one of your 2% Money-Back categories for $0/yr and $1,000 Mobile Device Insurance on the World Mastercard tier.',
            },
            {
                slug: 'cibc-dividend-visa-infinite-card',
                badge: 'Strong 2% Recurring + 4% Gas/Groceries',
                why: 'Earns 2% on recurring payments, dining, and transit alongside 4% on groceries and gas, plus up to $1,000 Mobile Device Insurance.',
            },
        ],
        tips: [
            {
                heading: 'Do the math on carrier credit-card fees & bank auto-pay discounts',
                body: 'If your carrier charges a 1.5% credit card fee, a 4% card like [Scotia Momentum VI+](/card/scotia-momentum-visa-infinite-plus-card/) still nets +2.5% — plus free phone insurance. However, if switching from bank debit forfeits a flat $10/month auto-pay discount on a $60 bill (a 16.7% hit), keep bank debit for the wireless bill!',
            },
            {
                heading: 'Automatic pre-authorized billing is required',
                body: 'To earn recurring-bill bonuses AND maintain Mobile Device Insurance coverage on financed phones, your bill must be charged automatically each month — manual one-time payments generally do not qualify.',
            },
        ],
        faqs: [
            {
                question: 'Which credit card earns the most on recurring bills in Canada?',
                answer: 'The Scotia Momentum Visa Infinite + Card earns 4% cash back on pre-authorized recurring bill payments (up to $25,000/yr combined with groceries). For points, the MBNA Rewards World Elite Mastercard earns 5x on eligible household utilities and memberships.',
            },
            {
                question: 'Does paying my phone bill with a credit card give me cell phone insurance?',
                answer: 'If you financed your device through your carrier, many Canadian cards include Mobile Device Insurance (up to $1,000–$1,500) as long as all monthly wireless bill payments are charged automatically to that card. If you bought the phone outright, you must have charged the full purchase price to the card.',
            },
        ],
        relatedHubSlugs: ['recurring-bills', 'mobile-insurance', 'cash-back'],
        relatedGuideSlugs: ['mobile-device-insurance-credit-cards-canada', 'best-cash-back-credit-cards-canada'],
        relatedMatchupSlugs: [
            'scotia-momentum-visa-infinite-vs-td-cash-back-visa-infinite',
            'scotia-momentum-visa-infinite-vs-cibc-dividend-visa-infinite',
        ],
    },
    {
        slug: 'rent-chexy-canada',
        name: 'Paying Rent & Taxes in Canada (Chexy)',
        shortName: 'Rent & Chexy',
        category: 'Rent & Taxes',
        title: 'Best Credit Cards for Paying Rent & Taxes in Canada (Chexy, 2027)',
        h1: 'Best Credit Cards for Paying Rent & Taxes in Canada (2027)',
        description:
            'Paying rent in Canada via Chexy charges a 1.75% fee on Visa and Amex (no Mastercard). See which Canadian cards still come out ahead — led by 4% recurring cash back and big welcome bonuses.',
        intro: 'Rent is most Canadians’ biggest monthly expense, and platforms like Chexy let you pay rent, condo fees, and CRA taxes by credit card for a 1.75% fee (Visa and American Express only — Mastercard is not supported on Chexy). You only win when your credit card return exceeds 1.75%, which happens cleanly with a 4% recurring-bill card or while clearing a high-value welcome bonus.',
        acceptance: {
            visa: 'yes',
            mastercard: 'no',
            amex: 'yes',
            note: 'Chexy accepts Visa and American Express (1.75% fee on Canadian cards). Mastercard is NOT accepted on Chexy. (For property taxes & utilities, Triangle World Elite Mastercard’s built-in bill pay charges 0% fee.)',
        },
        mccCoding: {
            primaryCode: 'Recurring Bill Payment (Visa) / General (Amex)',
            codesAsGrocery: 'no',
            summary:
                'On Visa, recurring Chexy rent payments code as recurring bill payments (triggering Scotia Momentum VI+ 4% and TD Cash Back VI 3%). On Amex, Chexy earns base rate (1x) — best used strictly for hitting large welcome-bonus spend targets.',
        },
        topPicks: [
            {
                slug: 'scotia-momentum-visa-infinite-plus-card',
                badge: 'Best Ongoing Net Profit (+2.25%)',
                why: 'Earns 4% cash back on recurring Chexy rent payments up to $25,000/yr combined with groceries. Minus Chexy’s 1.75% fee, you pocket a clean +2.25% net return (~$450+/yr on $2,000/mo rent)!',
            },
            {
                slug: 'td-cash-back-visa-infinite-card',
                badge: 'Runner-Up Recurring Visa (+1.25%)',
                why: 'Earns 3% cash back on recurring bill payments (up to $15,000/yr), netting +1.25% after Chexy’s 1.75% fee.',
            },
            {
                slug: 'the-platinum-card',
                badge: 'Best Welcome-Bonus Spend Clearer',
                why: 'High minimum-spend welcome bonuses ($7,500–$10,000+) are effortless to hit with 3 months of rent on Chexy — earning 10%–15%+ effective return in welcome points minus the 1.75% fee.',
            },
            {
                slug: 'td-aeroplan-visa-infinite-card',
                badge: 'Best Aeroplan Welcome Bonus Play',
                why: 'Use Visa rent payments via Chexy to hit minimum-spend thresholds cleanly and earn bonus Aeroplan points plus Chexy Aeroplan promos.',
            },
            {
                slug: 'triangle-world-elite-mastercard',
                badge: 'Best 0%-Fee Property Tax & Utility Pay',
                why: 'Not for Chexy rent, but lets homeowners pay municipal property taxes and hydro bills directly through CT Bank’s portal with 0% fee and 1% CT Money back.',
            },
        ],
        tips: [
            {
                heading: 'Watch the $25,000/yr Scotia Momentum cap',
                body: 'The [Scotia Momentum Visa Infinite +](/card/scotia-momentum-visa-infinite-plus-card/) caps its 4% grocery + recurring category at $25,000/year. If your rent is $2,200/month ($26,400/yr), you will hit the cap before December — once past $25k, the rate drops to 1% (below Chexy’s 1.75% fee), so switch your remaining months to a welcome-bonus card or pause Chexy.',
            },
            {
                heading: 'Never carry a balance when paying rent by credit card',
                body: 'Credit card interest (~20.99% APR) wipes out a year of Chexy rewards in a single month. Only pay rent by credit card if you pay your statement in full every single month.',
            },
        ],
        faqs: [
            {
                question: 'Is paying rent with Chexy worth the 1.75% fee in Canada?',
                answer: 'Yes, in two situations: (1) ongoing with a 4% recurring Visa like Scotia Momentum Visa Infinite +, where 4% minus 1.75% nets +2.25% cash back (up to the $25,000 annual cap); or (2) temporarily to clear a large credit card welcome bonus worth 8%–15%+ in points.',
            },
            {
                question: 'Does Chexy accept Mastercard?',
                answer: 'No. Chexy currently supports Visa and American Express credit cards in Canada, not Mastercard.',
            },
            {
                question: 'Can I pay CRA taxes with a credit card in Canada?',
                answer: 'Yes, via third-party processors like PaySimply or Chexy (fees typically 1.75%–2.5%). It is generally only profitable when meeting a high-value credit card welcome bonus or using Triangle World Elite Mastercard’s 0%-fee bill pay for municipal property taxes.',
            },
        ],
        relatedHubSlugs: ['recurring-bills', 'cash-back', 'aeroplan'],
        relatedGuideSlugs: ['pay-rent-taxes-credit-card-canada', 'welcome-bonus-eligibility-rules-canada'],
        relatedMatchupSlugs: [
            'scotia-momentum-visa-infinite-vs-td-cash-back-visa-infinite',
            'amex-platinum-vs-amex-gold-rewards',
        ],
    },
    {
        slug: 'tim-hortons-starbucks',
        name: 'Tim Hortons, Starbucks & Coffee Shops',
        shortName: 'Tim Hortons & Starbucks',
        category: 'Dining & Coffee',
        title: 'Best Credit Cards for Tim Hortons & Starbucks in Canada (2027)',
        h1: 'Best Credit Cards for Tim Hortons, Starbucks & Coffee Shops (2027)',
        description:
            'Tim Hortons and Starbucks accept Visa, Mastercard, and Amex and code as dining/coffee shops. Compare the best 5x points and 4% cash-back cards in Canada.',
        intro: 'Tim Hortons, Starbucks, Second Cup, and local cafés across Canada accept Visa, Mastercard, and American Express and code as fast food / dining / coffee shops. Linking a 5x dining card (or a $0 4% restaurant card) to your Tims Rewards or Starbucks app lets you double-dip on every morning coffee.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'Tim Hortons and Starbucks accept Visa, Mastercard, and American Express in-store, drive-thru, and inside their mobile apps.',
        },
        mccCoding: {
            primaryCode: 'Fast Food / Coffee Shop / Restaurant (MCC 5814 / 5812)',
            codesAsGrocery: 'no',
            summary:
                'Triggers dining, restaurant, and eating-and-drinking multipliers across Amex, Visa, and Mastercard — including mobile app reloads.',
        },
        topPicks: [
            {
                slug: 'american-express-cobalt-card',
                badge: 'Best Overall Points (5x MR)',
                why: 'Earns 5x Membership Rewards on every coffee run, lunch, and mobile app reload at Tim Hortons and Starbucks.',
            },
            {
                slug: 'scotiabank-gold-american-express-card',
                badge: 'Best 5x Scene+ Dining',
                why: 'Earns 5x Scene+ (5% back) on dining, coffee shops, and food delivery with 0% FX fees when you grab coffee abroad.',
            },
            {
                slug: 'simplii-financial-cash-back-visa',
                badge: 'Best $0 Fee Coffee Card (4%)',
                why: 'Earns 4% cash back at restaurants, bars, and coffee shops up to $5,000/yr with $0 annual fee.',
            },
            {
                slug: 'mbna-rewards-world-elite-mastercard',
                badge: 'Best Mastercard (5x Dining)',
                why: 'Earns 5x MBNA Rewards on dining and coffee shops with a huge $50,000/yr cap.',
            },
            {
                slug: 'td-aeroplan-visa-infinite-card',
                badge: 'Best Starbucks Bonus Partner',
                why: 'Linking a TD Aeroplan card to Starbucks Rewards unlocks up to 50% more Stars on Starbucks app reloads plus Aeroplan earn.',
            },
        ],
        tips: [
            {
                heading: 'Link your TD Aeroplan card to Starbucks Rewards',
                body: 'TD and Aeroplan partner directly with Starbucks: linking an eligible [TD Aeroplan Visa Infinite](/card/td-aeroplan-visa-infinite-card/) earns up to 50% more Starbucks Stars AND bonus Aeroplan points when reloading $50–$75+ in the Starbucks app.',
            },
            {
                heading: 'Load your Tims or Starbucks app with a 5x dining card',
                body: 'Reloading your Starbucks or Tim Hortons app directly with [Amex Cobalt](/card/american-express-cobalt-card/) or [Simplii Cash Back Visa](/card/simplii-financial-cash-back-visa/) triggers dining multipliers AND lets you earn maximum app loyalty Stars/points.',
            },
        ],
        faqs: [
            {
                question: 'Does Tim Hortons accept American Express?',
                answer: 'Yes. Tim Hortons accepts American Express, Visa, and Mastercard in-store, at the drive-thru, and inside the Tim Hortons app.',
            },
            {
                question: 'What is the best no-fee credit card for coffee shops in Canada?',
                answer: 'The Simplii Financial Cash Back Visa earns 4% cash back at restaurants, bars, and coffee shops (including Tim Hortons and Starbucks) up to $5,000/yr for $0 annual fee.',
            },
        ],
        relatedHubSlugs: ['dining', 'no-annual-fee', 'rewards'],
        relatedGuideSlugs: ['best-dining-restaurant-credit-cards-canada', 'best-no-annual-fee-credit-cards-canada'],
        relatedMatchupSlugs: [
            'amex-cobalt-vs-scotiabank-gold-amex',
            'tangerine-money-back-vs-simplii-financial-cash-back-visa',
        ],
    },
    {
        slug: 'dollarama',
        name: 'Dollarama',
        shortName: 'Dollarama',
        category: 'Warehouse & Retail',
        title: 'Best Credit Cards for Dollarama in Canada (2027)',
        h1: 'Best Credit Cards for Dollarama in Canada (2027)',
        description:
            'Dollarama accepts Visa, Mastercard, and Amex, but does not code as groceries. See which flat-rate Canadian cash-back cards earn the most at Dollarama.',
        intro: 'Dollarama accepts Visa, Mastercard, and American Express at checkout across Canada, including tap/contactless. However, Dollarama codes as a variety/discount store rather than a grocery store, so flat-rate everyday cards earn 2x–3x more than category-specific cards.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'Dollarama accepts Visa, Mastercard, and American Express (tap supported across Canadian locations).',
        },
        mccCoding: {
            primaryCode: 'Variety / Discount Store (MCC 5331)',
            codesAsGrocery: 'no',
            summary:
                'Does NOT code as a grocery store on Visa, Mastercard, or Amex — only everyday flat-rate cards earn above 1%.',
        },
        topPicks: [
            {
                slug: 'rogers-red-world-elite-mastercard',
                badge: 'Best Overall ($0 Fee, 2%–3%)',
                why: 'Earns 2% cash back (3% redeemed toward Rogers/Fido/Shaw bills) or 1.5% flat for non-Rogers customers on every Dollarama run.',
            },
            {
                slug: 'simplycash-preferred-card-from-american-express',
                badge: 'Best Flat 2% Everything',
                why: 'Earns a clean 2% cash back on Dollarama and all non-category retail spend.',
            },
            {
                slug: 'rogers-red-mastercard',
                badge: 'Best No-Income-Requirement ($0)',
                why: 'Same 2% → 3% Rogers cash back at Dollarama with $0 annual fee and no $80,000 income requirement.',
            },
            {
                slug: 'simplycash-card-from-american-express',
                badge: 'Best $0 Amex Base Rate (1.25%)',
                why: 'Earns 1.25% flat cash back on everyday retail for $0 annual fee if you do not have Rogers/Fido/Shaw.',
            },
        ],
        tips: [
            {
                heading: 'Why 5x grocery cards only earn 1x at Dollarama',
                body: 'Even if your Dollarama basket is full of snacks and pantry items, the merchant category code is Variety Store (MCC 5331), so tap a flat-rate card instead of your grocery card.',
            },
        ],
        faqs: [
            {
                question: 'Does Dollarama accept American Express?',
                answer: 'Yes. Dollarama accepts American Express, Visa, and Mastercard across Canada.',
            },
            {
                question: 'Does Dollarama count as groceries on Canadian credit cards?',
                answer: 'No. Dollarama codes as a variety/discount store (MCC 5331), so grocery multipliers do not apply.',
            },
        ],
        relatedHubSlugs: ['cash-back', 'no-annual-fee'],
        relatedGuideSlugs: ['best-cash-back-credit-cards-canada', 'amex-acceptance-canada'],
        relatedMatchupSlugs: [
            'simplycash-preferred-vs-rogers-red-world-elite',
            'rogers-red-mastercard-vs-tangerine-money-back',
        ],
    },
    {
        slug: 'home-depot-ikea',
        name: 'The Home Depot, IKEA & Home Improvement',
        shortName: 'Home Depot & IKEA',
        category: 'Home & Pharmacy',
        title: 'Best Credit Cards for Home Depot, IKEA & Renovations in Canada (2027)',
        h1: 'Best Credit Cards for Home Depot, IKEA & Home Improvement (2027)',
        description:
            'Planning a big purchase at The Home Depot, IKEA, or RONA? Compare Canadian cards with 2% Furniture/Home Improvement categories, high flat rates, and welcome-bonus math.',
        intro: 'The Home Depot, IKEA, and RONA/RONA+ accept Visa, Mastercard, and American Express. Because renovation and furniture purchases are often $1,000–$10,000+ in a single month, they are the #1 way in Canada to clear a massive credit card welcome bonus (worth 10%–15%+ return) — or earn 2%–3% ongoing with zero-fee category and flat-rate cards.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'The Home Depot, IKEA Canada, and RONA accept Visa, Mastercard, and American Express in-store and online.',
        },
        mccCoding: {
            primaryCode: 'Home Improvement (MCC 5200) / Furniture (MCC 5712)',
            codesAsGrocery: 'no',
            summary:
                'Triggers Tangerine’s 2% Home Improvement & Furniture categories; other cards earn base rate (1%–2%+) plus purchase protection & extended warranty.',
        },
        topPicks: [
            {
                slug: 'rogers-red-world-elite-mastercard',
                badge: 'Best Ongoing Return (2%–3%)',
                why: 'Earns 2% cash back (3% effective toward Rogers/Fido/Shaw bills) with $0 annual fee and extended warranty on appliances and tools.',
            },
            {
                slug: 'tangerine-money-back-credit-card',
                badge: 'Best $0 Category Pick (2%)',
                why: 'One of the only Canadian cards with dedicated 2% Home Improvement (Home Depot/RONA) AND 2% Furniture (IKEA) categories — both for $0 annual fee.',
            },
            {
                slug: 'simplycash-preferred-card-from-american-express',
                badge: 'Best Flat 2% + Warranty',
                why: 'Earns 2% cash back with no spending cap on Home Depot and IKEA purchases, backed by Amex purchase protection and extended warranty.',
            },
            {
                slug: 'american-express-gold-rewards-card',
                badge: 'Best Big-Renovation Welcome Bonus',
                why: 'A $3,000–$5,000 Home Depot or IKEA order can knock out a major welcome bonus in one afternoon, easily delivering 10%+ effective return in travel points.',
            },
        ],
        tips: [
            {
                heading: 'Use big home purchases to unlock a welcome bonus',
                body: 'Before spending $3,000+ on furniture, flooring, or appliances, check our [Card Offers This Month](/credit-card-offers/) page. Putting a $4,000 renovation bill toward a new card’s welcome bonus often nets $400–$800+ in value — far more than any ongoing 2% rate.',
            },
            {
                heading: 'Don’t overlook extended warranty on appliances & power tools',
                body: 'Most mid-tier and premium Canadian credit cards double the manufacturer’s warranty by up to 1 extra year automatically when you charge the full item cost to the card.',
            },
        ],
        faqs: [
            {
                question: 'Does The Home Depot Canada or IKEA accept American Express?',
                answer: 'Yes. Both The Home Depot Canada and IKEA Canada accept American Express, Visa, and Mastercard in-store and online.',
            },
            {
                question: 'Which Canadian credit card earns bonus rewards at Home Depot and IKEA?',
                answer: 'The Tangerine Money-Back Credit Card ($0 fee) lets you select Home Improvement (Home Depot, RONA) and Furniture (IKEA) as 2% cash-back categories. Rogers/Fido/Shaw customers also earn 2% (3% toward Rogers bills) on the Rogers Red World Elite Mastercard.',
            },
        ],
        relatedHubSlugs: ['cash-back', 'no-annual-fee', 'first-year-free'],
        relatedGuideSlugs: ['purchase-protection-extended-warranty-canada', 'welcome-bonus-eligibility-rules-canada'],
        relatedMatchupSlugs: [
            'rogers-red-mastercard-vs-tangerine-money-back',
            'simplycash-preferred-vs-rogers-red-world-elite',
        ],
    },
    {
        slug: 'lcbo-liquor-stores',
        name: 'LCBO, SAQ & Canadian Liquor Stores',
        shortName: 'LCBO & SAQ',
        category: 'Warehouse & Retail',
        title: 'Best Credit Cards for LCBO, SAQ & Liquor Stores in Canada (2027)',
        h1: 'Best Credit Cards for LCBO, SAQ & Liquor Stores (2027)',
        description:
            'LCBO, SAQ, and provincial liquor stores accept Visa, Mastercard, and Amex, but do not code as groceries or dining. Compare the top flat-rate Canadian cards.',
        intro: 'Provincial liquor stores — including LCBO (Ontario), SAQ (Quebec), BC Liquor, and NSLC — accept Visa, Mastercard, and American Express. However, they code as Package / Liquor Stores (MCC 5921), NOT groceries or restaurants, so high flat-rate cards beat grocery/dining cards here.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'LCBO, SAQ, BC Liquor, and most private liquor stores accept Visa, Mastercard, and American Express.',
        },
        mccCoding: {
            primaryCode: 'Package / Beer, Wine & Liquor Store (MCC 5921)',
            codesAsGrocery: 'no',
            summary:
                'Does NOT code as groceries or dining. Beer/wine bought inside a participating grocery store (Sobeys/Metro/Loblaws) DOES code as groceries!',
        },
        topPicks: [
            {
                slug: 'rogers-red-world-elite-mastercard',
                badge: 'Best Overall ($0 Fee, 2%–3%)',
                why: 'Earns 2% cash back (3% redeemed toward Rogers/Fido/Shaw bills) or 1.5% flat for everyone else at LCBO and SAQ.',
            },
            {
                slug: 'simplycash-preferred-card-from-american-express',
                badge: 'Best Flat 2% Cash Back',
                why: 'Earns 2% cash back at LCBO, SAQ, and any liquor store with no category exclusions.',
            },
            {
                slug: 'american-express-cobalt-card',
                badge: 'Best When Buying at Grocery Stores (5x)',
                why: 'Earns 1x at LCBO/SAQ directly, but earns 5x Membership Rewards when you buy beer, wine, or ready-to-drink beverages inside a participating grocery store (e.g., Metro, Sobeys, Farm Boy).',
            },
            {
                slug: 'rogers-red-mastercard',
                badge: 'Best No-Income-Requirement ($0)',
                why: 'Earns 2% (3% toward Rogers/Fido/Shaw bills) for $0 annual fee with no income threshold.',
            },
        ],
        tips: [
            {
                heading: 'The Ontario/Quebec grocery-store wine & beer hack',
                body: 'If you buy beer, cider, or wine inside a supermarket (Metro, Sobeys, Farm Boy, Loblaws) instead of a standalone liquor store, the entire cart codes as Grocery (MCC 5411) — earning 4%–6x instead of 1%!',
            },
        ],
        faqs: [
            {
                question: 'Does LCBO or SAQ count as groceries on Amex Cobalt?',
                answer: 'No. Standalone LCBO, SAQ, and BC Liquor stores code as liquor stores (MCC 5921) and earn 1x on Amex Cobalt. Buying beer or wine inside an Amex-accepting grocery store like Sobeys, Metro, or Farm Boy codes as groceries and earns 5x.',
            },
            {
                question: 'Does LCBO accept American Express?',
                answer: 'Yes. LCBO, SAQ, and BC Liquor all accept American Express, Visa, and Mastercard.',
            },
        ],
        relatedHubSlugs: ['cash-back', 'no-annual-fee', 'groceries'],
        relatedGuideSlugs: ['best-cash-back-credit-cards-canada', 'amex-acceptance-canada'],
        relatedMatchupSlugs: [
            'simplycash-preferred-vs-rogers-red-world-elite',
            'amex-cobalt-vs-scotiabank-gold-amex',
        ],
    },
    {
        slug: 'petro-canada-esso-shell',
        name: 'Petro-Canada, Esso, Shell & EV Charging',
        shortName: 'Gas Stations (Petro / Esso / Shell)',
        category: 'Gas & Transit',
        title: 'Best Credit Cards for Gas & EV Charging in Canada (2027)',
        h1: 'Best Credit Cards for Petro-Canada, Esso, Shell & EV Charging (2027)',
        description:
            'Compare the best Canadian credit cards for Petro-Canada (RBC 3¢/L off), Esso/Mobil (PC Optimum), Shell (CAA/Air Miles), Costco Gas, and EV charging.',
        intro: 'Every major Canadian gas station chain — Petro-Canada, Esso/Mobil, Shell, Canadian Tire Gas+, and Ultramar — accepts Visa, Mastercard, and American Express (only Costco Gas is Mastercard-only at the pump). Stacking a 3%–4% gas credit card with built-in per-litre fuel discounts can easily save 6%–8% on every fill-up.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'Petro-Canada, Esso/Mobil, Shell, and Canadian Tire Gas+ accept Visa, Mastercard, and Amex. (Costco Gas accepts Mastercard only.)',
        },
        mccCoding: {
            primaryCode: 'Service Stations / Automated Fuel Dispensers (MCC 5541 / 5542)',
            codesAsGrocery: 'no',
            summary:
                'Triggers gas & fuel multipliers (3%–4% cash back or 2x–3x points) at the pump and inside station convenience counters on most cards.',
        },
        topPicks: [
            {
                slug: 'cibc-dividend-visa-infinite-card',
                badge: 'Best 4% Cash Back + Journie',
                why: 'Earns 4% cash back on gas, EV charging, and groceries AND links to Journie Rewards for up to 3¢–10¢/L off at Pioneer, Fas Gas, Ultramar, and Chevron.',
            },
            {
                slug: 'simplycash-preferred-card-from-american-express',
                badge: 'Best Flat 4% Gas + 2% All',
                why: 'Earns 4% cash back on gas stations and groceries across Canada with $119.88/yr fee and 2% on everything else.',
            },
            {
                slug: 'rbc-ion-plus-visa',
                badge: 'Best Petro-Canada Combo ($48/yr)',
                why: 'Earns 3x Avion points on gas, groceries, and dining AND saves 3¢/L instantly + 20% more Petro-Points when linked to Petro-Canada.',
            },
            {
                slug: 'td-cash-back-visa-infinite-card',
                badge: 'Best 3% Gas + Roadside',
                why: 'Earns 3% cash back on gas, groceries, and recurring bills plus complimentary Deluxe TD Auto Club roadside assistance.',
            },
            {
                slug: 'cibc-costco-mastercard',
                badge: 'Best $0 Costco Gas (3%)',
                why: 'Earns 3% cash back at Costco Gas (and 2% at other gas stations) with $0 annual fee for Costco members.',
            },
        ],
        tips: [
            {
                heading: 'Stack instant per-litre discounts with your gas card',
                body: 'Link any RBC card (like [RBC ION+ Visa](/card/rbc-ion-plus-visa/) or [RBC Cash Back Mastercard](/card/rbc-cash-back-mastercard/)) to Petro-Points for 3¢/L off at Petro-Canada, link a CIBC card to Journie Rewards for 3¢/L off at Ultramar/Pioneer/Chevron, or pay with [Triangle World Elite](/card/triangle-world-elite-mastercard/) at Gas+ for 5¢–7¢/L back in CT Money.',
            },
            {
                heading: 'Check EV charging coding separately',
                body: 'Not every gas card covers EV charging networks (Flo, ChargePoint, Tesla Supercharger). Cards like [CIBC Dividend Visa Infinite](/card/cibc-dividend-visa-infinite-card/), [TD Cash Back Visa Infinite](/card/td-cash-back-visa-infinite-card/), and [National Bank World Elite](/card/national-bank-world-elite-mastercard/) explicitly include EV charging in their bonus tier.',
            },
        ],
        faqs: [
            {
                question: 'Which credit card gives 3¢ off per litre at Petro-Canada?',
                answer: 'Any eligible RBC credit or debit card (including $0 cards like RBC ION Visa and RBC Cash Back Mastercard, as well as RBC ION+ and RBC Avion Visa Infinite) saves 3¢/L instantly and earns 20% more Petro-Points when linked to Petro-Canada.',
            },
            {
                question: 'Does Costco Gas accept Visa or Amex?',
                answer: 'No. Just like Costco warehouses, Costco Gas pumps in Canada accept Mastercard credit cards (and debit) only — not Visa or American Express.',
            },
        ],
        relatedHubSlugs: ['gas', 'cash-back', 'costco'],
        relatedGuideSlugs: ['best-gas-credit-cards-canada', 'costco-credit-card-canada'],
        relatedMatchupSlugs: [
            'td-cash-back-visa-infinite-vs-cibc-dividend-visa-infinite',
            'simplycash-preferred-vs-scotia-momentum-visa-infinite',
        ],
    },
    {
        slug: 'save-on-foods-co-op',
        name: 'Save-On-Foods & Western Canadian Grocers',
        shortName: 'Save-On-Foods',
        category: 'Groceries',
        title: 'Best Credit Cards for Save-On-Foods in Canada (2027)',
        h1: 'Best Credit Cards for Save-On-Foods & Western Grocers (2027)',
        description:
            'Save-On-Foods, Urban Fare, PriceSmart Foods, and Calgary Co-op accept Amex, Visa, and Mastercard and code as groceries. Compare the top 5x and 4%–5% Canadian cards.',
        intro: 'Save-On-Foods, Urban Fare, PriceSmart Foods, and Co-op Food Stores across BC, Alberta, Saskatchewan, and Manitoba accept American Express, Visa, and Mastercard and code cleanly as standalone grocery stores — letting Western Canadians tap Canada’s top 5x food and 4%–5% cash-back cards while stacking More Rewards.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'Save-On-Foods, Urban Fare, PriceSmart Foods, and Co-op Food Stores accept American Express, Visa, and Mastercard.',
        },
        mccCoding: {
            primaryCode: 'Grocery Store / Supermarket (MCC 5411)',
            codesAsGrocery: 'yes',
            summary: 'Reliably codes as a standalone supermarket across Amex, Visa, and Mastercard.',
        },
        topPicks: [
            {
                slug: 'american-express-cobalt-card',
                badge: 'Best Overall Points (5x MR)',
                why: 'Earns 5x transferable Membership Rewards (Aeroplan, Avios, Flying Blue) on every Save-On-Foods and dining purchase up to $2,500/month.',
            },
            {
                slug: 'scotiabank-gold-american-express-card',
                badge: 'Best 5x Flexible Points',
                why: 'Earns 5x Scene+ (5% back) at Save-On-Foods & Co-op (plus 6x if you also visit Safeway or FreshCo) with 0% FX fees.',
            },
            {
                slug: 'mbna-rewards-world-elite-mastercard',
                badge: 'Best Mastercard (5x)',
                why: 'Earns 5x MBNA Rewards up to $50,000/yr + 10% birthday bonus, and also works at Costco and Walmart Supercentre.',
            },
            {
                slug: 'scotia-momentum-visa-infinite-plus-card',
                badge: 'Best Straight Cash Back (4%)',
                why: 'Earns 4% cash back on groceries and recurring bills up to $25,000/yr.',
            },
            {
                slug: 'bmo-cashback-world-elite-mastercard',
                badge: 'Best 5% Small-Household Cash Back',
                why: 'Earns 5% cash back on the first $500/month in groceries plus 4% transit and 3% gas.',
            },
        ],
        tips: [
            {
                heading: 'Stack More Rewards with a 5x credit card',
                body: 'Scan your More Rewards card at Save-On-Foods checkout before tapping [Amex Cobalt](/card/american-express-cobalt-card/) or [Scotiabank Gold Amex](/card/scotiabank-gold-american-express-card/) — you earn full store points on top of 5x credit card rewards.',
            },
        ],
        faqs: [
            {
                question: 'Does Save-On-Foods accept American Express?',
                answer: 'Yes. Save-On-Foods, Urban Fare, and PriceSmart Foods accept American Express, Visa, and Mastercard.',
            },
            {
                question: 'Does Save-On-Foods earn 5x on Amex Cobalt?',
                answer: 'Yes. Save-On-Foods codes as a standalone grocery store in Canada and earns 5x Membership Rewards on the Amex Cobalt Card.',
            },
        ],
        relatedHubSlugs: ['groceries', 'rewards', 'cash-back'],
        relatedGuideSlugs: ['best-grocery-credit-cards-canada', 'amex-acceptance-canada'],
        relatedMatchupSlugs: [
            'amex-cobalt-vs-scotiabank-gold-amex',
            'amex-cobalt-vs-mbna-rewards-world-elite',
        ],
    },
    {
        slug: 'porter-airlines',
        name: 'Porter Airlines',
        shortName: 'Porter Airlines',
        category: 'Travel & Airlines',
        title: 'Best Credit Cards for Porter Airlines in Canada (2027)',
        h1: 'Best Credit Cards for Porter Airlines (2027)',
        description:
            'Compare the BMO VIPorter World Elite Mastercard against flexible travel cards like Amex Cobalt, Scotiabank Passport VI, and National Bank World Elite for Porter flyers.',
        intro: 'Porter Airlines accepts Visa, Mastercard, and American Express and has rapidly expanded across Canada, the U.S., and Caribbean hubs. With BMO’s dedicated VIPorter co-brand card alongside flexible travel cards that reimburse any Porter ticket, frequent Porter flyers have strong options.',
        acceptance: {
            visa: 'yes',
            mastercard: 'yes',
            amex: 'yes',
            note: 'Porter Airlines accepts Visa, Mastercard, and American Express.',
        },
        mccCoding: {
            primaryCode: 'Airlines / Porter Airlines',
            codesAsGrocery: 'no',
            summary:
                'Triggers VIPorter multipliers, general travel multipliers, and credit card flight delay / trip cancellation coverage.',
        },
        topPicks: [
            {
                slug: 'bmo-viporter-world-elite-mastercard',
                badge: 'Best Dedicated Porter Card',
                why: 'Built directly for VIPorter frequent flyers — earns accelerated VIPorter points, includes checked bag / seat / status perks on Porter, and strong travel insurance.',
            },
            {
                slug: 'national-bank-world-elite-mastercard',
                badge: 'Best Fee-Rebate + Insurance Card',
                why: 'Up to $150/yr in travel fee reimbursements (seat selection, checked bags, lounge passes) that apply cleanly to Porter flights, plus 60-day travel medical.',
            },
            {
                slug: 'scotiabank-passport-visa-infinite-plus-card',
                badge: 'Best No-FX + Lounges',
                why: '6 airport lounge visits/yr, 0% FX fees for U.S./sun destinations Porter serves, and instant 1¢/pt Scene+ redemptions against any Porter ticket.',
            },
            {
                slug: 'td-first-class-travel-visa-infinite-card',
                badge: 'Best Flexible Travel Points',
                why: 'Strong travel insurance and flexible TD Rewards points that can cover any Porter flight or Expedia for TD hotel booking.',
            },
        ],
        tips: [
            {
                heading: 'Compare airline loyalty vs. flexible travel credits',
                body: 'If you fly Porter 4+ times a year (especially out of Toronto Pearson, Billy Bishop, Ottawa, or Halifax), the [BMO VIPorter World Elite Mastercard](/card/bmo-viporter-world-elite-mastercard/) shines. Occasional Porter flyers often get more flexibility from [Scotiabank Passport Visa Infinite +](/card/scotiabank-passport-visa-infinite-plus-card/) or [National Bank World Elite](/card/national-bank-world-elite-mastercard/).',
            },
        ],
        faqs: [
            {
                question: 'Which credit card earns VIPorter points in Canada?',
                answer: 'The BMO VIPorter World Elite Mastercard is Canada’s co-branded Porter Airlines credit card, earning VIPorter points on everyday spend and Porter flights alongside built-in Porter travel perks.',
            },
            {
                question: 'Can I redeem Scene+ or National Bank points on Porter Airlines?',
                answer: 'Yes. Flexible travel currencies like Scene+, National Bank À la carte Rewards, and TD Rewards let you book Porter flights directly and apply points against the travel charge at fixed cent-per-point values.',
            },
        ],
        relatedHubSlugs: ['travel', 'airport-lounge', 'travel-insurance'],
        relatedGuideSlugs: ['how-to-choose-travel-credit-card-canada', 'credit-card-travel-insurance-explained-canada'],
        relatedMatchupSlugs: [
            'westjet-rbc-world-elite-vs-bmo-viporter-world-elite',
            'amex-cobalt-vs-national-bank-world-elite',
        ],
    },
];

export const STORE_GUIDE_BY_SLUG = new Map<string, StoreGuide>(
    STORE_GUIDES.map((guide) => [guide.slug, guide]),
);

export function getStoreGuideSlugs(): string[] {
    return STORE_GUIDES.map((g) => g.slug);
}

export function getStoreGuideBySlug(slug: string): StoreGuide | undefined {
    return STORE_GUIDE_BY_SLUG.get(slug);
}

/**
 * 56-merchant Canadian acceptance & MCC coding lookup directory
 * powering /tools/merchant-acceptance/.
 */
export const MERCHANT_DIRECTORY: MerchantDirectoryEntry[] = [
    // --- Groceries ---
    {
        name: 'Loblaws',
        aliases: ['Loblaw'],
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'no',
        mccBadge: 'Grocery (Visa/MC)',
        codesAsGrocery: 'yes',
        quickTip: 'No Amex. Tap MBNA WE (5x), National Bank WE (5x), or Scotia Momentum VI+ (4%) + scan PC Optimum.',
        topCardSlugs: ['mbna-rewards-world-elite-mastercard', 'scotia-momentum-visa-infinite-plus-card'],
        storeSlug: 'loblaws-no-frills',
    },
    {
        name: 'No Frills',
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'no',
        mccBadge: 'Grocery (Visa/MC)',
        codesAsGrocery: 'yes',
        quickTip: 'No Amex. Codes as grocery on Visa & Mastercard — stack a 4%–5% card with PC Optimum.',
        topCardSlugs: ['mbna-rewards-world-elite-mastercard', 'bmo-cashback-world-elite-mastercard'],
        storeSlug: 'loblaws-no-frills',
    },
    {
        name: 'Real Canadian Superstore',
        aliases: ['Superstore', 'RCSS'],
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'no',
        mccBadge: 'Grocery (Visa/MC)',
        codesAsGrocery: 'yes',
        quickTip: 'No Amex. Unlike Walmart, Superstore codes as grocery on both Visa and Mastercard.',
        topCardSlugs: ['mbna-rewards-world-elite-mastercard', 'scotia-momentum-visa-infinite-plus-card'],
        storeSlug: 'loblaws-no-frills',
    },
    {
        name: 'Maxi & Provigo',
        aliases: ['Maxi', 'Provigo'],
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'no',
        mccBadge: 'Grocery (Visa/MC)',
        codesAsGrocery: 'yes',
        quickTip: 'Quebec Loblaw banners — Visa & Mastercard only, codes as grocery on both.',
        topCardSlugs: ['national-bank-world-elite-mastercard', 'mbna-rewards-world-elite-mastercard'],
        storeSlug: 'loblaws-no-frills',
    },
    {
        name: 'Fortinos, Zehrs & Independent',
        aliases: ['Fortinos', 'Zehrs', 'Your Independent Grocer'],
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'no',
        mccBadge: 'Grocery (Visa/MC)',
        codesAsGrocery: 'yes',
        quickTip: 'Loblaw banners — no Amex. Use a 4%–5% Visa/Mastercard + PC Optimum app.',
        topCardSlugs: ['mbna-rewards-world-elite-mastercard', 'scotia-momentum-visa-infinite-plus-card'],
        storeSlug: 'loblaws-no-frills',
    },
    {
        name: 'T&T Supermarket',
        aliases: ['T&T'],
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'no',
        mccBadge: 'Grocery (Visa/MC)',
        codesAsGrocery: 'yes',
        quickTip: 'Owned by Loblaw — accepts Visa & Mastercard only, reliably codes as grocery.',
        topCardSlugs: ['mbna-rewards-world-elite-mastercard', 'scotia-momentum-visa-infinite-plus-card'],
        storeSlug: 'loblaws-no-frills',
    },
    {
        name: 'Sobeys',
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Grocery + 6x Scene+',
        codesAsGrocery: 'yes',
        quickTip: 'Accepts Amex! Scotiabank Gold Amex earns 6x Scene+; Amex Cobalt earns 5x MR.',
        topCardSlugs: ['scotiabank-gold-american-express-card', 'american-express-cobalt-card'],
        storeSlug: 'sobeys-freshco',
    },
    {
        name: 'FreshCo',
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Grocery + 6x Scene+',
        codesAsGrocery: 'yes',
        quickTip: 'Accepts Amex! Discount grocer that still triggers 6x Scene+ on Scotiabank Gold Amex and 5x on Cobalt.',
        topCardSlugs: ['scotiabank-gold-american-express-card', 'american-express-cobalt-card'],
        storeSlug: 'sobeys-freshco',
    },
    {
        name: 'Safeway',
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Grocery + 6x Scene+',
        codesAsGrocery: 'yes',
        quickTip: 'Empire banner — earns 6x Scene+ on Scotiabank Gold Amex and 5x MR on Amex Cobalt.',
        topCardSlugs: ['scotiabank-gold-american-express-card', 'american-express-cobalt-card'],
        storeSlug: 'sobeys-freshco',
    },
    {
        name: 'Farm Boy',
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Grocery + 6x Scene+',
        codesAsGrocery: 'yes',
        quickTip: 'Empire banner — accepts Amex and earns 6x Scene+ or 5x Amex Cobalt.',
        topCardSlugs: ['scotiabank-gold-american-express-card', 'american-express-cobalt-card'],
        storeSlug: 'sobeys-freshco',
    },
    {
        name: 'Foodland, IGA & Thrifty Foods',
        aliases: ['IGA', 'Foodland', 'Thrifty Foods'],
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Grocery + 6x Scene+',
        codesAsGrocery: 'yes',
        quickTip: 'Empire banners — accept Amex and earn 6x Scene+ on Scotiabank Gold Amex or 5x on Cobalt.',
        topCardSlugs: ['scotiabank-gold-american-express-card', 'american-express-cobalt-card'],
        storeSlug: 'sobeys-freshco',
    },
    {
        name: 'Metro',
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Grocery (All 3)',
        codesAsGrocery: 'yes',
        quickTip: 'Accepts Amex, Visa, MC. Stack Moi Rewards with Amex Cobalt (5x) or BMO CashBack WE (5%).',
        topCardSlugs: ['american-express-cobalt-card', 'scotiabank-gold-american-express-card'],
        storeSlug: 'metro-food-basics',
    },
    {
        name: 'Food Basics & Super C',
        aliases: ['Food Basics', 'Super C'],
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Grocery (All 3)',
        codesAsGrocery: 'yes',
        quickTip: 'Discount grocers that DO accept Amex — full 5x on Amex Cobalt and Scotiabank Gold Amex.',
        topCardSlugs: ['american-express-cobalt-card', 'bmo-cashback-world-elite-mastercard'],
        storeSlug: 'metro-food-basics',
    },
    {
        name: 'Save-On-Foods & Urban Fare',
        aliases: ['Save-On-Foods', 'Urban Fare', 'PriceSmart Foods'],
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Grocery (All 3)',
        codesAsGrocery: 'yes',
        quickTip: 'Accepts Amex, Visa, MC. Stack More Rewards with Amex Cobalt (5x) or MBNA WE (5x).',
        topCardSlugs: ['american-express-cobalt-card', 'mbna-rewards-world-elite-mastercard'],
        storeSlug: 'save-on-foods-co-op',
    },
    {
        name: 'Calgary Co-op / Co-op Food',
        aliases: ['Co-op'],
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Grocery (All 3)',
        codesAsGrocery: 'yes',
        quickTip: 'Accepts Amex, Visa, and Mastercard — triggers 5x grocery multipliers across all networks.',
        topCardSlugs: ['american-express-cobalt-card', 'scotia-momentum-visa-infinite-plus-card'],
        storeSlug: 'save-on-foods-co-op',
    },
    {
        name: 'Whole Foods Market',
        aliases: ['Whole Foods'],
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Grocery (All 3)',
        codesAsGrocery: 'yes',
        quickTip: 'Codes as grocery on all 3 networks — Amex Cobalt (5x) beats the Amazon.ca Mastercard (2.5%) here.',
        topCardSlugs: ['american-express-cobalt-card', 'scotiabank-gold-american-express-card'],
        storeSlug: 'metro-food-basics',
    },
    {
        name: 'Giant Tiger',
        category: 'Groceries',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Discount / Mixed',
        codesAsGrocery: 'no',
        quickTip: 'Usually codes as discount/department store rather than grocery — use a flat-rate card like Rogers Red WE.',
        topCardSlugs: ['rogers-red-world-elite-mastercard', 'simplycash-preferred-card-from-american-express'],
    },

    // --- Warehouse & Retail ---
    {
        name: 'Costco Canada (Warehouse)',
        aliases: ['Costco'],
        category: 'Warehouse & Retail',
        visa: 'no',
        mastercard: 'yes',
        amex: 'no',
        mccBadge: 'Wholesale (MC Only)',
        codesAsGrocery: 'no',
        quickTip: 'Mastercard ONLY in-warehouse, never codes as grocery. Rogers Red WE (2%–3%) beats CIBC Costco MC (1%).',
        topCardSlugs: ['rogers-red-world-elite-mastercard', 'cibc-costco-mastercard'],
        storeSlug: 'costco-canada',
    },
    {
        name: 'Costco.ca (Online)',
        category: 'Warehouse & Retail',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'no',
        mccBadge: 'Wholesale (Visa/MC)',
        codesAsGrocery: 'no',
        quickTip: 'Accepts Visa & Mastercard online (no Amex). Great for buying Costco Shop Cards with a Visa.',
        topCardSlugs: ['rogers-red-world-elite-mastercard', 'cibc-costco-mastercard'],
        storeSlug: 'costco-canada',
    },
    {
        name: 'Walmart Supercentre (In-Store)',
        aliases: ['Walmart'],
        category: 'Warehouse & Retail',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Grocery on MC ONLY',
        codesAsGrocery: 'mastercard-only',
        quickTip: 'Mastercard codes Supercentres as GROCERY (5x MBNA / 5% BMO). Visa & Amex earn only 1% base.',
        topCardSlugs: ['mbna-rewards-world-elite-mastercard', 'bmo-cashback-world-elite-mastercard'],
        storeSlug: 'walmart-canada',
    },
    {
        name: 'Walmart.ca (Online)',
        category: 'Warehouse & Retail',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'General Retail',
        codesAsGrocery: 'no',
        quickTip: 'Online orders often do not code as grocery — use Rogers Red WE (2%–3%) or Walmart Rewards MC.',
        topCardSlugs: ['rogers-red-world-elite-mastercard', 'walmart-rewards-mastercard'],
        storeSlug: 'walmart-canada',
    },
    {
        name: 'Amazon.ca',
        aliases: ['Amazon'],
        category: 'Warehouse & Retail',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Online Retail',
        codesAsGrocery: 'no',
        quickTip: 'Accepts all 3. Use Rogers Red WE (2%–3%), Amazon.ca Rewards MC (2.5% Prime), or SimplyCash Preferred (2%).',
        topCardSlugs: ['rogers-red-world-elite-mastercard', 'amazon-ca-rewards-mastercard'],
        storeSlug: 'amazon-ca',
    },
    {
        name: 'Canadian Tire',
        category: 'Warehouse & Retail',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Hardware / Auto',
        codesAsGrocery: 'no',
        quickTip: 'Accepts all 3. $0 Triangle World Elite MC earns 4% CT Money + free roadside assistance.',
        topCardSlugs: ['triangle-world-elite-mastercard', 'rogers-red-world-elite-mastercard'],
        storeSlug: 'canadian-tire',
    },
    {
        name: 'Sport Chek & Mark’s',
        aliases: ['Sport Chek', 'Marks', 'Atmosphere'],
        category: 'Warehouse & Retail',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Apparel / Sporting',
        codesAsGrocery: 'no',
        quickTip: 'Canadian Tire banners — Triangle World Elite MC earns 4% CT Money for $0/yr.',
        topCardSlugs: ['triangle-world-elite-mastercard', 'rogers-red-world-elite-mastercard'],
        storeSlug: 'canadian-tire',
    },
    {
        name: 'Dollarama',
        category: 'Warehouse & Retail',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Variety Store',
        codesAsGrocery: 'no',
        quickTip: 'Accepts Amex, Visa, MC. Never codes as grocery — tap Rogers Red WE or SimplyCash Preferred.',
        topCardSlugs: ['rogers-red-world-elite-mastercard', 'simplycash-preferred-card-from-american-express'],
        storeSlug: 'dollarama',
    },
    {
        name: 'Winners, HomeSense & Marshalls',
        aliases: ['Winners', 'HomeSense', 'Marshalls'],
        category: 'Warehouse & Retail',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Department / Apparel',
        codesAsGrocery: 'no',
        quickTip: 'Accepts all 3 networks. Use a high flat-rate card (Rogers Red WE 2%–3% or SimplyCash Preferred 2%).',
        topCardSlugs: ['rogers-red-world-elite-mastercard', 'simplycash-preferred-card-from-american-express'],
    },
    {
        name: 'Best Buy Canada',
        aliases: ['Best Buy'],
        category: 'Warehouse & Retail',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Electronics',
        codesAsGrocery: 'no',
        quickTip: 'Accepts all 3. Prioritize a card with strong extended warranty + purchase protection (not gift cards).',
        topCardSlugs: ['rogers-red-world-elite-mastercard', 'simplycash-preferred-card-from-american-express'],
    },
    {
        name: 'Apple Store Canada',
        aliases: ['Apple'],
        category: 'Warehouse & Retail',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Electronics',
        codesAsGrocery: 'no',
        quickTip: 'Buying an iPhone outright? Pay full cost on a card with Mobile Device Insurance (up to $1,000–$1,500).',
        topCardSlugs: ['scotia-momentum-visa-infinite-plus-card', 'american-express-cobalt-card'],
    },
    {
        name: 'LCBO, SAQ & BC Liquor',
        aliases: ['LCBO', 'SAQ', 'BC Liquor', 'NSLC'],
        category: 'Warehouse & Retail',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Liquor Store (Not Grocery)',
        codesAsGrocery: 'no',
        quickTip: 'Does NOT code as grocery. Use Rogers Red WE (2%–3%) or buy beer/wine at a supermarket for 5x.',
        topCardSlugs: ['rogers-red-world-elite-mastercard', 'simplycash-preferred-card-from-american-express'],
        storeSlug: 'lcbo-liquor-stores',
    },
    {
        name: 'Indigo / Chapters',
        aliases: ['Indigo', 'Chapters'],
        category: 'Warehouse & Retail',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Bookstore / Retail',
        codesAsGrocery: 'no',
        quickTip: 'Accepts all 3. Use a 2%–3% flat-rate card or Aeroplan eStore portal for bonus points online.',
        topCardSlugs: ['rogers-red-world-elite-mastercard', 'simplycash-preferred-card-from-american-express'],
    },
    {
        name: 'Lululemon',
        category: 'Warehouse & Retail',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Apparel',
        codesAsGrocery: 'no',
        quickTip: 'Accepts all 3 — stack Aeroplan eStore online promos with a 2%–3% flat-rate card.',
        topCardSlugs: ['rogers-red-world-elite-mastercard', 'simplycash-preferred-card-from-american-express'],
    },

    // --- Home & Pharmacy ---
    {
        name: 'Shoppers Drug Mart & Pharmaprix',
        aliases: ['Shoppers', 'Pharmaprix'],
        category: 'Home & Pharmacy',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Pharmacy (Not Grocery)',
        codesAsGrocery: 'no',
        quickTip: 'Unlike Loblaws, Shoppers DOES accept Amex. PC World Elite MC earns 4.5% in PC Optimum for $0/yr.',
        topCardSlugs: ['pc-world-elite-mastercard', 'tangerine-money-back-credit-card'],
        storeSlug: 'shoppers-drug-mart',
    },
    {
        name: 'Rexall & London Drugs',
        aliases: ['Rexall', 'London Drugs'],
        category: 'Home & Pharmacy',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Pharmacy / Drug Store',
        codesAsGrocery: 'no',
        quickTip: 'Codes as drugstore — Tangerine Money-Back (2% Drug Store) or Rogers Red WE (2%–3%) shine here.',
        topCardSlugs: ['rogers-red-world-elite-mastercard', 'tangerine-money-back-credit-card'],
        storeSlug: 'shoppers-drug-mart',
    },
    {
        name: 'The Home Depot Canada',
        aliases: ['Home Depot'],
        category: 'Home & Pharmacy',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Home Improvement',
        codesAsGrocery: 'no',
        quickTip: 'Accepts all 3. Tangerine Money-Back (2% Home Improvement), Rogers Red WE (2%–3%), or clear a welcome bonus.',
        topCardSlugs: ['rogers-red-world-elite-mastercard', 'tangerine-money-back-credit-card'],
        storeSlug: 'home-depot-ikea',
    },
    {
        name: 'IKEA Canada',
        aliases: ['IKEA'],
        category: 'Home & Pharmacy',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Furniture',
        codesAsGrocery: 'no',
        quickTip: 'Accepts all 3. Tangerine Money-Back offers a 2% Furniture category; big orders easily clear a welcome bonus.',
        topCardSlugs: ['tangerine-money-back-credit-card', 'rogers-red-world-elite-mastercard'],
        storeSlug: 'home-depot-ikea',
    },
    {
        name: 'RONA / RONA+',
        aliases: ['RONA'],
        category: 'Home & Pharmacy',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Home Improvement',
        codesAsGrocery: 'no',
        quickTip: 'Accepts all 3. Triggers Tangerine’s 2% Home Improvement category and 2%–3% flat-rate cards.',
        topCardSlugs: ['tangerine-money-back-credit-card', 'rogers-red-world-elite-mastercard'],
        storeSlug: 'home-depot-ikea',
    },

    // --- Dining & Coffee ---
    {
        name: 'Tim Hortons',
        aliases: ['Tims'],
        category: 'Dining & Coffee',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Coffee / Dining (5x)',
        codesAsGrocery: 'no',
        quickTip: 'Accepts all 3 — Amex Cobalt (5x), Scotiabank Gold Amex (5x), or $0 Simplii Cash Back Visa (4%).',
        topCardSlugs: ['american-express-cobalt-card', 'simplii-financial-cash-back-visa'],
        storeSlug: 'tim-hortons-starbucks',
    },
    {
        name: 'Starbucks Canada',
        aliases: ['Starbucks'],
        category: 'Dining & Coffee',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Coffee / Dining (5x)',
        codesAsGrocery: 'no',
        quickTip: 'Amex Cobalt (5x) or link TD Aeroplan Visa Infinite for 50% more Starbucks Stars + bonus Aeroplan.',
        topCardSlugs: ['american-express-cobalt-card', 'td-aeroplan-visa-infinite-card'],
        storeSlug: 'tim-hortons-starbucks',
    },
    {
        name: 'McDonald’s, A&W & Subway',
        aliases: ['McDonalds', 'A&W', 'Subway'],
        category: 'Dining & Coffee',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Fast Food / Dining (5x)',
        codesAsGrocery: 'no',
        quickTip: 'Accepts all 3 and reliably triggers 4%–5x dining/restaurant multipliers.',
        topCardSlugs: ['american-express-cobalt-card', 'simplii-financial-cash-back-visa'],
        storeSlug: 'tim-hortons-starbucks',
    },
    {
        name: 'Uber Eats',
        category: 'Dining & Coffee',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Food Delivery (5x)',
        codesAsGrocery: 'no',
        quickTip: 'Codes as food delivery/dining — earns 5x on Amex Cobalt, Scotiabank Gold Amex, and MBNA WE.',
        topCardSlugs: ['american-express-cobalt-card', 'scotiabank-gold-american-express-card'],
        storeSlug: 'uber-uber-eats',
    },
    {
        name: 'DoorDash & SkipTheDishes',
        aliases: ['DoorDash', 'SkipTheDishes', 'Skip'],
        category: 'Dining & Coffee',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Food Delivery (5x)',
        codesAsGrocery: 'no',
        quickTip: 'Accepts all 3 — triggers 5x food delivery/dining on Amex Cobalt, Scotiabank Gold Amex, and MBNA WE.',
        topCardSlugs: ['american-express-cobalt-card', 'mbna-rewards-world-elite-mastercard'],
        storeSlug: 'uber-uber-eats',
    },

    // --- Gas & Transit ---
    {
        name: 'Petro-Canada',
        category: 'Gas & Transit',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Gas + RBC 3¢/L Off',
        codesAsGrocery: 'no',
        quickTip: 'Link any RBC card (like RBC ION+ 3x) for 3¢/L instant savings + 20% bonus Petro-Points.',
        topCardSlugs: ['rbc-ion-plus-visa', 'cibc-dividend-visa-infinite-card'],
        storeSlug: 'petro-canada-esso-shell',
    },
    {
        name: 'Esso & Mobil',
        aliases: ['Esso', 'Mobil'],
        category: 'Gas & Transit',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Gas + PC Optimum',
        codesAsGrocery: 'no',
        quickTip: 'Accepts all 3 — stack PC Optimum with CIBC Dividend VI (4%), SimplyCash Preferred (4%), or PC WE MC.',
        topCardSlugs: ['cibc-dividend-visa-infinite-card', 'simplycash-preferred-card-from-american-express'],
        storeSlug: 'petro-canada-esso-shell',
    },
    {
        name: 'Shell Canada',
        aliases: ['Shell'],
        category: 'Gas & Transit',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Gas (All 3)',
        codesAsGrocery: 'no',
        quickTip: 'Accepts all 3 — CAA members save 3¢/L at Shell on top of a 3%–4% gas credit card.',
        topCardSlugs: ['cibc-dividend-visa-infinite-card', 'td-cash-back-visa-infinite-card'],
        storeSlug: 'petro-canada-esso-shell',
    },
    {
        name: 'Costco Gas',
        category: 'Gas & Transit',
        visa: 'no',
        mastercard: 'yes',
        amex: 'no',
        mccBadge: 'Gas (MC Only)',
        codesAsGrocery: 'no',
        quickTip: 'Mastercard ONLY at the pump. CIBC Costco Mastercard (3%) and BMO CashBack WE (3%) are top picks.',
        topCardSlugs: ['cibc-costco-mastercard', 'bmo-cashback-world-elite-mastercard'],
        storeSlug: 'costco-canada',
    },
    {
        name: 'Uber Rides',
        aliases: ['Uber'],
        category: 'Gas & Transit',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Transit / Rideshare',
        codesAsGrocery: 'no',
        quickTip: 'Codes as transit — BMO CashBack WE (4%), Scotiabank Gold Amex (3x, 0% FX abroad), or Amex Cobalt (2x).',
        topCardSlugs: ['scotiabank-gold-american-express-card', 'bmo-cashback-world-elite-mastercard'],
        storeSlug: 'uber-uber-eats',
    },
    {
        name: 'PRESTO, TTC, TransLink & STM',
        aliases: ['PRESTO', 'TTC', 'TransLink', 'STM', 'OC Transpo'],
        category: 'Gas & Transit',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Public Transit',
        codesAsGrocery: 'no',
        quickTip: 'Contactless tap accepts Visa/MC/Amex on major systems. BMO CashBack WE (4%) and Scotiabank Gold Amex (3x) lead.',
        topCardSlugs: ['bmo-cashback-world-elite-mastercard', 'scotiabank-gold-american-express-card'],
    },

    // --- Telecom & Bills ---
    {
        name: 'Rogers, Fido & Shaw',
        aliases: ['Rogers', 'Fido', 'Shaw'],
        category: 'Telecom & Bills',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Recurring Telecom',
        codesAsGrocery: 'no',
        quickTip: 'Scotia Momentum VI+ earns 4% direct; Rogers Red WE unlocks 3% effective value across ALL your spending.',
        topCardSlugs: ['rogers-red-world-elite-mastercard', 'scotia-momentum-visa-infinite-plus-card'],
        storeSlug: 'rogers-fido-shaw',
    },
    {
        name: 'Bell & Virgin Plus',
        aliases: ['Bell', 'Virgin Mobile', 'Virgin Plus'],
        category: 'Telecom & Bills',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Recurring Telecom',
        codesAsGrocery: 'no',
        quickTip: 'Auto-pay triggers 4% on Scotia Momentum VI+ + up to $1,000 Mobile Device Insurance.',
        topCardSlugs: ['scotia-momentum-visa-infinite-plus-card', 'td-cash-back-visa-infinite-card'],
        storeSlug: 'bell-telus-bills',
    },
    {
        name: 'Telus, Koodo & Public Mobile',
        aliases: ['Telus', 'Koodo', 'Public Mobile'],
        category: 'Telecom & Bills',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Recurring Telecom',
        codesAsGrocery: 'no',
        quickTip: 'Watch carrier credit-card fees or bank auto-pay discounts; otherwise Scotia Momentum VI+ (4%) wins.',
        topCardSlugs: ['scotia-momentum-visa-infinite-plus-card', 'mbna-rewards-world-elite-mastercard'],
        storeSlug: 'bell-telus-bills',
    },
    {
        name: 'Hydro, Natural Gas & Municipal Utilities',
        aliases: ['Hydro One', 'Enbridge', 'BC Hydro', 'Hydro-Quebec'],
        category: 'Telecom & Bills',
        visa: 'no',
        mastercard: 'yes',
        amex: 'no',
        mccBadge: 'CT Bank 0%-Fee Bill Pay',
        codesAsGrocery: 'no',
        quickTip: 'Most utilities reject cards directly, but Triangle World Elite MC pays them via CT Bank with 0% fee and 1% back!',
        topCardSlugs: ['triangle-world-elite-mastercard', 'mbna-rewards-world-elite-mastercard'],
        storeSlug: 'canadian-tire',
    },

    // --- Travel & Airlines ---
    {
        name: 'Air Canada',
        category: 'Travel & Airlines',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Airline (All 3)',
        codesAsGrocery: 'no',
        quickTip: 'Use TD/CIBC Aeroplan VI or Amex Aeroplan for free first checked bag + Aeroplan reward flight insurance.',
        topCardSlugs: ['td-aeroplan-visa-infinite-card', 'american-express-aeroplan-reserve-card'],
        storeSlug: 'air-canada',
    },
    {
        name: 'WestJet',
        category: 'Travel & Airlines',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Airline (All 3)',
        codesAsGrocery: 'no',
        quickTip: 'WestJet RBC World Elite MC gives free first checked bag for up to 9 flyers + annual companion voucher.',
        topCardSlugs: ['westjet-rbc-world-elite-mastercard', 'rbc-avion-visa-infinite'],
        storeSlug: 'westjet',
    },
    {
        name: 'Porter Airlines',
        aliases: ['Porter'],
        category: 'Travel & Airlines',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Airline (All 3)',
        codesAsGrocery: 'no',
        quickTip: 'BMO VIPorter World Elite for frequent flyers, or National Bank WE ($150/yr fee rebates) for flexibility.',
        topCardSlugs: ['bmo-viporter-world-elite-mastercard', 'national-bank-world-elite-mastercard'],
        storeSlug: 'porter-airlines',
    },
    {
        name: 'VIA Rail Canada',
        aliases: ['VIA Rail'],
        category: 'Travel & Airlines',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: 'Travel / Rail',
        codesAsGrocery: 'no',
        quickTip: 'Accepts all 3 — triggers travel multipliers & trip delay insurance on travel cards.',
        topCardSlugs: ['scotiabank-passport-visa-infinite-plus-card', 'national-bank-world-elite-mastercard'],
    },

    // --- Rent & Taxes ---
    {
        name: 'Chexy (Rent, Condo Fees & Bills)',
        aliases: ['Chexy', 'Rent'],
        category: 'Rent & Taxes',
        visa: 'yes',
        mastercard: 'no',
        amex: 'yes',
        mccBadge: 'Recurring Visa / 1.75% Fee',
        codesAsGrocery: 'no',
        quickTip: 'Visa & Amex ONLY (no MC). Scotia Momentum VI+ (4% - 1.75% = +2.25% net) or big welcome-bonus clearing.',
        topCardSlugs: ['scotia-momentum-visa-infinite-plus-card', 'the-platinum-card'],
        storeSlug: 'rent-chexy-canada',
    },
    {
        name: 'Property Taxes & CRA (CT Bank / PaySimply)',
        aliases: ['CRA', 'Property Tax', 'Taxes', 'PaySimply'],
        category: 'Rent & Taxes',
        visa: 'yes',
        mastercard: 'yes',
        amex: 'yes',
        mccBadge: '0% Fee (CT Bank) / 1.75%–2.5%',
        codesAsGrocery: 'no',
        quickTip: 'Pay property taxes free on Triangle World Elite MC (1% back), or use PaySimply/Chexy for CRA welcome bonuses.',
        topCardSlugs: ['triangle-world-elite-mastercard', 'the-platinum-card'],
        storeSlug: 'rent-chexy-canada',
    },
];
