import { statedForeignTransactionFee } from './cardIndex';
import {
    isAeroplanCard,
    isAirportLoungeCard,
    isCashBackCard,
    isFirstYearFreeCard,
    isGroceryCard,
    isLowInterestCard,
    isNoAnnualFeeCard,
    isStudentCard,
    isTravelCard,
    isUsDollarCard,
} from './hubs';
import type { IssuerHubSlug } from './issuers';
import type { CreditCard } from './types';

export type IssuerCategorySlug =
    | 'travel'
    | 'cash-back'
    | 'no-annual-fee'
    | 'no-fx'
    | 'aeroplan'
    | 'students'
    | 'first-year-free'
    | 'low-interest'
    | 'groceries'
    | 'airport-lounge';

export interface IssuerCategoryPage {
    issuer: IssuerHubSlug;
    issuerShort: string;
    category: IssuerCategorySlug;
    categoryLabel: string;
    bestHubHref: string;
    title: string;
    h1: string;
    description: string;
    intro: string;
    editorialAngle: string;
    faqs: { question: string; answer: string }[];
}

export const ISSUER_CATEGORY_PAGES: IssuerCategoryPage[] = [
    // --- TD (5) ---
    {
        issuer: 'td',
        issuerShort: 'TD',
        category: 'travel',
        categoryLabel: 'Travel',
        bestHubHref: '/best/travel/',
        title: 'Best TD Travel Credit Cards in Canada (2027) | Credit Card Finder',
        h1: 'Best TD Travel Credit Cards in Canada (2027)',
        description:
            'Compare every TD travel credit card in Canada: TD Aeroplan Visa Infinite & Privilege vs. TD First Class Travel Visa Infinite, live fees, insurance, and welcome bonuses.',
        intro: 'TD splits its Canadian travel lineup across two strong ecosystems: co-branded Aeroplan Visa cards (free Air Canada checked bags and Star Alliance redemptions) and flexible TD Rewards cards (Expedia for TD travel credits and Book Any Way redemptions).',
        editorialAngle:
            'Fly Air Canada even once a year? Start with the [TD Aeroplan Visa Infinite Card](/card/td-aeroplan-visa-infinite-card/). Prefer booking any airline or hotel through Expedia for TD with a $100 annual travel credit? Compare it against [TD First Class Travel Visa Infinite](/card/td-first-class-travel-visa-infinite-card/). Note that TD All-Inclusive Banking Plan holders can receive an annual fee rebate on eligible TD Visa Infinite cards.',
        faqs: [
            {
                question: 'Which TD travel card is better: TD Aeroplan Visa Infinite or TD First Class Travel?',
                answer: 'TD Aeroplan Visa Infinite wins for Air Canada flyers thanks to free first checked bags for up to 9 people, preferred Aeroplan pricing, and insurance on reward flight taxes. TD First Class Travel Visa Infinite wins if you want flexible points across any airline/hotel on Expedia for TD, 4 lounge visits, and a $100 annual travel credit.',
            },
            {
                question: 'Do TD travel credit cards charge foreign transaction fees?',
                answer: 'Yes — TD’s Canadian-dollar travel cards currently charge a 2.5% foreign transaction fee on non-CAD purchases. For 0% FX fees abroad, compare Scotiabank Passport Visa Infinite or Scotiabank Gold Amex.',
            },
        ],
    },
    {
        issuer: 'td',
        issuerShort: 'TD',
        category: 'cash-back',
        categoryLabel: 'Cash Back',
        bestHubHref: '/best/cash-back/',
        title: 'Best TD Cash Back Credit Cards in Canada (2027) | Credit Card Finder',
        h1: 'Best TD Cash Back Credit Cards in Canada (2027)',
        description:
            'Compare TD Cash Back Visa Infinite vs. TD Cash Back Visa Card ($0 fee): earn rates on groceries, gas, transit, and recurring bills, plus Deluxe TD Auto Club.',
        intro: 'TD keeps its cash-back lineup streamlined with two straightforward Visa cards: a $0 everyday starter and a 3% Visa Infinite workhorse that bundles complimentary Deluxe TD Auto Club roadside assistance.',
        editorialAngle:
            'The [TD Cash Back Visa Infinite Card](/card/td-cash-back-visa-infinite-card/) earns 3% on groceries, gas/EV charging, transit, and recurring bills ($15,000 cap per category) plus roadside assistance — and its $139 fee is often rebated in Year 1 or covered by TD’s All-Inclusive Banking Plan. For $0/yr with no income requirement, the [TD Cash Back Visa Card](/card/td-cash-back-visa-card/) offers 1% on groceries, gas, and recurring bills.',
        faqs: [
            {
                question: 'How do TD Cash Back Dollars redeem?',
                answer: 'You can redeem TD Cash Back Dollars on demand directly against your statement balance (starting from $25) or set up automatic annual redemption.',
            },
            {
                question: 'Does TD Cash Back Visa Infinite include roadside assistance?',
                answer: 'Yes — complimentary Deluxe TD Auto Club membership is built into the TD Cash Back Visa Infinite Card, which alone saves ~$100+/year compared to a standalone CAA membership.',
            },
        ],
    },
    {
        issuer: 'td',
        issuerShort: 'TD',
        category: 'no-annual-fee',
        categoryLabel: 'No Annual Fee',
        bestHubHref: '/best/no-annual-fee/',
        title: 'Best No Annual Fee TD Credit Cards in Canada (2027)',
        h1: 'Best No Annual Fee TD Credit Cards in Canada (2027)',
        description:
            'Compare TD’s $0 annual fee credit cards in Canada: TD Cash Back Visa and TD Rewards Visa — live APRs, earn rates, and eligibility.',
        intro: 'If you want a $0 annual fee TD Visa to keep your banking under one login — or a fee-free card to downgrade an older TD Visa Infinite into without closing your credit history — TD offers two simple options.',
        editorialAngle:
            'Choose the [TD Rewards Visa Card](/card/td-rewards-visa-card/) if you want 3x on groceries, dining, and recurring bills (worth 1.5% on Expedia for TD) plus Mobile Device Insurance, or the [TD Cash Back Visa Card](/card/td-cash-back-visa-card/) for simple statement-credit cash back.',
        faqs: [
            {
                question: 'Can I product-switch a paid TD card to a $0 TD card?',
                answer: 'Yes. TD generally allows eligible cardholders to switch between TD Visa cards while keeping the same account history, making TD Cash Back Visa or TD Rewards Visa handy fee-free downgrade targets.',
            },
        ],
    },
    {
        issuer: 'td',
        issuerShort: 'TD',
        category: 'aeroplan',
        categoryLabel: 'Aeroplan',
        bestHubHref: '/best/aeroplan/',
        title: 'Best TD Aeroplan Credit Cards in Canada (2027) | Credit Card Finder',
        h1: 'Best TD Aeroplan Credit Cards in Canada (2027)',
        description:
            'Compare all 3 TD Aeroplan Visa cards in Canada: Visa Platinum ($89), Visa Infinite ($139), and Visa Infinite Privilege ($599) — checked bags, Maple Leaf Lounges & live bonuses.',
        intro: 'TD is Air Canada’s primary co-brand Visa issuer in Canada, offering three tiers of Aeroplan Visa cards scaling from an $89 no-income-requirement starter to a $599 Maple Leaf Lounge flagship.',
        editorialAngle:
            'For 90% of Canadians, the [TD Aeroplan Visa Infinite Card](/card/td-aeroplan-visa-infinite-card/) hits the sweet spot: free first checked bag for up to 9 flyers, NEXUS rebate, comprehensive travel insurance, and frequent First-Year-Free promos. Frequent Air Canada flyers who want unlimited Maple Leaf Lounge access and priority boarding step up to [TD Aeroplan Visa Infinite Privilege](/card/td-aeroplan-visa-infinite-privilege-credit-card/).',
        faqs: [
            {
                question: 'Which TD Aeroplan card has no $60,000 income requirement?',
                answer: 'The TD Aeroplan Visa Platinum Card ($89 annual fee) has no $60,000 personal income threshold, while still earning Aeroplan points on groceries, gas, and Air Canada.',
            },
        ],
    },
    {
        issuer: 'td',
        issuerShort: 'TD',
        category: 'first-year-free',
        categoryLabel: 'First Year Free',
        bestHubHref: '/best/first-year-free/',
        title: 'Best First-Year-Free TD Credit Cards in Canada (2027)',
        h1: 'Best First-Year-Free TD Credit Cards in Canada (2027)',
        description:
            'See which TD credit cards currently waive their first-year annual fee in Canada, alongside active welcome bonuses and Year-1 net value.',
        intro: 'TD routinely waives the first-year annual fee ($89–$139) on its flagship Visa Infinite and Platinum cards, letting you test TD’s travel insurance, Aeroplan checked bags, or 3% cash-back rates risk-free for 12 months.',
        editorialAngle:
            'Always confirm the current apply-by date on the card page before applying — TD’s First-Year-Free waivers rotate periodically, and TD All-Inclusive Banking Plan customers can keep the annual fee rebated every year thereafter.',
        faqs: [
            {
                question: 'Does the TD annual fee rebate apply automatically?',
                answer: 'Typically TD charges the annual fee on your first statement and posts an offsetting rebate credit within 1–2 billing cycles (or after meeting the first-purchase requirement).',
            },
        ],
    },

    // --- RBC (5) ---
    {
        issuer: 'rbc',
        issuerShort: 'RBC',
        category: 'travel',
        categoryLabel: 'Travel',
        bestHubHref: '/best/travel/',
        title: 'Best RBC Travel Credit Cards in Canada (2027) | Credit Card Finder',
        h1: 'Best RBC Travel Credit Cards in Canada (2027)',
        description:
            'Compare RBC’s top travel credit cards: RBC Avion Visa Infinite & Privilege, WestJet RBC World Elite Mastercard, and RBC British Airways Visa Infinite.',
        intro: 'RBC offers Canada’s widest roster of airline and flexible bank travel cards — spanning RBC Avion (convertible to British Airways Avios, Cathay, AA, and WestJet), WestJet co-brand Mastercards, and British Airways Avios.',
        editorialAngle:
            'Want maximum airline transfer flexibility and a strong fixed-points Air Travel Schedule? Pick [RBC Avion Visa Infinite](/card/rbc-avion-visa-infinite/) (and pair it with [RBC ION+ Visa](/card/rbc-ion-plus-visa/) for 3x everyday earning). Fly WestJet primarily? The [WestJet RBC World Elite Mastercard](/card/westjet-rbc-world-elite-mastercard/) delivers free checked bags and an annual companion voucher.',
        faqs: [
            {
                question: 'Which RBC travel card has airport lounge access?',
                answer: 'RBC Avion Visa Infinite Privilege includes 6 Visa Airport Companion (DragonPass) visits per year. The WestJet RBC World Elite Mastercard lets you exchange its annual companion voucher for 4 lounge vouchers.',
            },
        ],
    },
    {
        issuer: 'rbc',
        issuerShort: 'RBC',
        category: 'cash-back',
        categoryLabel: 'Cash Back',
        bestHubHref: '/best/cash-back/',
        title: 'Best RBC Cash Back Credit Cards in Canada (2027)',
        h1: 'Best RBC Cash Back Credit Cards in Canada (2027)',
        description:
            'Compare RBC Cash Back Mastercard ($0 fee) vs. RBC Cash Back Preferred World Elite Mastercard ($99 fee) — Costco acceptance, Petro-Canada 3¢/L savings, and live rates.',
        intro: 'Both of RBC’s Canadian cash-back cards run on the Mastercard network (so they work inside Costco warehouses and Loblaw grocery stores) and link directly to Petro-Canada for 3¢/L instant fuel savings.',
        editorialAngle:
            'The $0 [RBC Cash Back Mastercard](/card/rbc-cash-back-mastercard/) earns 2% on groceries (up to $6,000/yr) with no income requirement, while the $99 [RBC Cash Back Preferred World Elite Mastercard](/card/rbc-cash-back-preferred-world-elite-mastercard/) delivers a clean 1.5% flat rate on up to $25,000/yr of everyday spending.',
        faqs: [
            {
                question: 'Do RBC Cash Back Mastercards work at Costco Canada?',
                answer: 'Yes. Both RBC cash-back cards are Mastercards, so they are accepted inside every Costco Canada warehouse and at Costco Gas.',
            },
        ],
    },
    {
        issuer: 'rbc',
        issuerShort: 'RBC',
        category: 'no-annual-fee',
        categoryLabel: 'No Annual Fee',
        bestHubHref: '/best/no-annual-fee/',
        title: 'Best No Annual Fee RBC Credit Cards in Canada (2027)',
        h1: 'Best No Annual Fee RBC Credit Cards in Canada (2027)',
        description:
            'Compare RBC’s $0 annual fee credit cards: RBC ION Visa, RBC Cash Back Mastercard, and RBC Visa Platinum — plus Petro-Canada 3¢/L fuel savings.',
        intro: 'RBC’s $0 credit cards are popular starter and multi-product rebate cards in Canada, unlocking 3¢/L off at Petro-Canada and DoorDash DashPass perks with zero yearly fee.',
        editorialAngle:
            'Pick [RBC ION Visa](/card/rbc-ion-visa/) for 1.5x Avion points on groceries, rides, gas, and streaming, or [RBC Cash Back Mastercard](/card/rbc-cash-back-mastercard/) for 2% grocery cash back and Costco Mastercard acceptance.',
        faqs: [
            {
                question: 'Can I pair a $0 RBC credit card with an RBC chequing account for fee rebates?',
                answer: 'Yes. Holding an eligible RBC credit card can help qualify for RBC’s Value Program multi-product monthly chequing fee rebate.',
            },
        ],
    },
    {
        issuer: 'rbc',
        issuerShort: 'RBC',
        category: 'groceries',
        categoryLabel: 'Grocery',
        bestHubHref: '/best/groceries/',
        title: 'Best RBC Credit Cards for Groceries in Canada (2027)',
        h1: 'Best RBC Credit Cards for Groceries in Canada (2027)',
        description:
            'Compare the highest-earning RBC credit cards for Canadian grocery stores — led by the 3x RBC ION+ Visa and $0 RBC Cash Back Mastercard.',
        intro: 'If you prefer keeping your rewards inside RBC, one card stands head and shoulders above the rest at Canadian supermarkets: the $48/year RBC ION+ Visa.',
        editorialAngle:
            'The [RBC ION+ Visa](/card/rbc-ion-plus-visa/) earns 3x Avion points on groceries, dining, gas, transit, and streaming — and when paired with [RBC Avion Visa Infinite](/card/rbc-avion-visa-infinite/), those 3x grocery points convert 1:1 into Avion Elite points (worth 4.5%–6%+ on Avios or flight-chart redemptions).',
        faqs: [
            {
                question: 'Does RBC ION+ Visa work at Loblaws and No Frills?',
                answer: 'Yes. Because RBC ION+ is a Visa card, it is accepted at Loblaws, No Frills, Real Canadian Superstore, Sobeys, Metro, and Save-On-Foods (though not inside Costco warehouses).',
            },
        ],
    },

    // --- Scotiabank (5) ---
    {
        issuer: 'scotiabank',
        issuerShort: 'Scotiabank',
        category: 'no-fx',
        categoryLabel: 'No Foreign Transaction Fee',
        bestHubHref: '/no-foreign-transaction-fee-credit-cards/',
        title: 'Best No Foreign Transaction Fee Scotiabank Credit Cards (2027)',
        h1: 'Best No Foreign Transaction Fee Scotiabank Credit Cards (2027)',
        description:
            'Scotiabank is Canada’s #1 bank for 0% FX credit cards: compare Scotiabank Gold Amex, Passport Visa Infinite, Passport Visa Infinite Privilege & Platinum Amex.',
        intro: 'No other Big 6 Canadian bank comes close to Scotiabank on foreign transaction fees: four flagship Scotiabank cards charge 0% FX markup (saving 2.5% on every USD, EUR, GBP, or international purchase) while earning Scene+ points.',
        editorialAngle:
            'For maximum everyday earn in Canada (6x Sobeys/FreshCo, 5x dining/groceries) plus 0% FX abroad, pick [Scotiabank Gold American Express](/card/scotiabank-gold-american-express-card/). For worldwide Visa acceptance plus 6 airport lounge visits/yr, pick [Scotiabank Passport Visa Infinite](/card/scotiabank-passport-visa-infinite-card/).',
        faqs: [
            {
                question: 'Which Scotiabank credit cards have 0% foreign transaction fees?',
                answer: 'Scotiabank Gold American Express, Scotiabank Passport Visa Infinite, Scotiabank Passport Visa Infinite Privilege, and Scotiabank Platinum American Express all charge 0% foreign transaction fees.',
            },
            {
                question: 'Can I waive the annual fee on Scotiabank Passport Visa Infinite?',
                answer: 'Yes — Scotiabank Ultimate Package chequing account holders receive an annual fee waiver of up to $150/year on select Scotiabank cards, including Gold Amex and Passport Visa Infinite.',
            },
        ],
    },
    {
        issuer: 'scotiabank',
        issuerShort: 'Scotiabank',
        category: 'cash-back',
        categoryLabel: 'Cash Back',
        bestHubHref: '/best/cash-back/',
        title: 'Best Scotiabank Cash Back Credit Cards in Canada (2027)',
        h1: 'Best Scotiabank Cash Back Credit Cards in Canada (2027)',
        description:
            'Compare Scotiabank’s Momentum cash-back lineup: Scotia Momentum Visa Infinite (4% groceries & recurring bills) vs. Scotia Momentum No-Fee Visa.',
        intro: 'Scotiabank’s Momentum Visa cards are Canada’s premier recurring-bill and grocery cash-back lineup — headlined by the 4% Scotia Momentum Visa Infinite.',
        editorialAngle:
            'The [Scotia Momentum Visa Infinite Card](/card/scotia-momentum-visa-infinite-card/) earns 4% cash back on groceries and pre-authorized recurring bill payments (including Chexy rent payments!) up to $25,000/yr plus 2% on gas & transit. For $0 annual fee, the [Scotia Momentum No-Fee Visa](/card/scotia-momentum-no-fee-visa-card/) is a simple starter.',
        faqs: [
            {
                question: 'When does Scotia Momentum cash back pay out?',
                answer: 'Scotia Momentum Visa cards pay out accumulated cash back once per year on your November statement as a statement credit (or into an eligible Scotiabank account).',
            },
        ],
    },
    {
        issuer: 'scotiabank',
        issuerShort: 'Scotiabank',
        category: 'no-annual-fee',
        categoryLabel: 'No Annual Fee',
        bestHubHref: '/best/no-annual-fee/',
        title: 'Best No Annual Fee Scotiabank Credit Cards in Canada (2027)',
        h1: 'Best No Annual Fee Scotiabank Credit Cards in Canada (2027)',
        description:
            'Compare every $0 annual fee Scotiabank credit card: Scotiabank American Express, Scene+ Visa, Momentum No-Fee Visa, and student options.',
        intro: 'Scotiabank offers strong $0 cards across both Scene+ rewards and straight cash back — including dedicated student and newcomer-friendly versions with no minimum income hurdles.',
        editorialAngle:
            'For pure earn rate at $0/yr, the [Scotiabank American Express Card](/card/scotiabank-american-express-card/) earns 3x Scene+ at Sobeys/FreshCo/Farm Boy and 2x on other groceries, dining, and transit. Prefer Visa acceptance everywhere? Pick [Scotiabank Scene+ Visa](/card/scotiabank-scene-plus-visa-card/) or [Scotia Momentum No-Fee Visa](/card/scotia-momentum-no-fee-visa-card/).',
        faqs: [
            {
                question: 'Do $0 Scotiabank cards qualify for the StartRight newcomer program?',
                answer: 'Yes. Scotiabank’s StartRight program for newcomers to Canada commonly pairs a free chequing year with an unsecured $0 Scotiabank Scene+ Visa or Momentum No-Fee Visa.',
            },
        ],
    },
    {
        issuer: 'scotiabank',
        issuerShort: 'Scotiabank',
        category: 'students',
        categoryLabel: 'Student',
        bestHubHref: '/best/students/',
        title: 'Best Scotiabank Student Credit Cards in Canada (2027)',
        h1: 'Best Scotiabank Student Credit Cards in Canada (2027)',
        description:
            'Compare all 5 Scotiabank student credit cards: Scene+ Visa for Students, Scotiabank Amex for Students, Momentum No-Fee Student Visa & Value Visa for Students.',
        intro: 'Scotiabank has Canada’s deepest student credit card roster — giving post-secondary students five distinct choices across Scene+ points, cash back, and low-interest rates.',
        editorialAngle:
            'Most students choose [Scotiabank Scene+ Visa for Students](/card/scotiabank-scene-plus-visa-card-for-students/) (Visa acceptance everywhere + 2x at Sobeys/FreshCo/Cineplex) or [Scotiabank American Express for Students](/card/scotiabank-american-express-card-for-students/) (up to 3x Scene+ and Mobile Device Insurance).',
        faqs: [
            {
                question: 'Do Scotiabank student credit cards require Canadian credit history?',
                answer: 'Scotiabank student cards are specifically designed for enrolled post-secondary students with limited or no prior Canadian credit history (approval still depends on student status and eligibility).',
            },
        ],
    },
    {
        issuer: 'scotiabank',
        issuerShort: 'Scotiabank',
        category: 'airport-lounge',
        categoryLabel: 'Airport Lounge',
        bestHubHref: '/best/airport-lounge/',
        title: 'Best Scotiabank Airport Lounge Credit Cards in Canada (2027)',
        h1: 'Best Scotiabank Airport Lounge Credit Cards in Canada (2027)',
        description:
            'Compare Scotiabank credit cards with airport lounge access: Passport Visa Infinite (6 visits), Passport Visa Infinite Privilege (10 visits), and Platinum Amex (10 visits).',
        intro: 'Scotiabank pairs generous DragonPass / Priority Pass lounge access with 0% foreign transaction fees — an unmatched combination for international Canadian travellers.',
        editorialAngle:
            '[Scotiabank Passport Visa Infinite](/card/scotiabank-passport-visa-infinite-card/) includes 6 complimentary Visa Airport Companion (DragonPass) visits per year plus 0% FX fees for $150/yr (waivable with Ultimate Package). Frequent flyers step up to 10 visits on [Passport Visa Infinite Privilege](/card/scotiabank-passport-visa-infinite-privilege-card/) or [Scotiabank Platinum Amex](/card/scotiabank-platinum-american-express-card/).',
        faqs: [
            {
                question: 'Can guests use my Scotiabank Passport Visa Infinite lounge passes?',
                answer: 'Yes. Your 6 annual Visa Airport Companion visits can be shared with travelling companions (each guest entry uses 1 of your 6 annual complimentary visits).',
            },
        ],
    },

    // --- CIBC (5) ---
    {
        issuer: 'cibc',
        issuerShort: 'CIBC',
        category: 'aeroplan',
        categoryLabel: 'Aeroplan',
        bestHubHref: '/best/aeroplan/',
        title: 'Best CIBC Aeroplan Credit Cards in Canada (2027) | Credit Card Finder',
        h1: 'Best CIBC Aeroplan Credit Cards in Canada (2027)',
        description:
            'Compare all 4 CIBC Aeroplan Visa cards: $0 CIBC Aeroplan Visa, Student Aeroplan Visa, Visa Infinite ($139, FYF), and Visa Infinite Privilege ($599).',
        intro: 'CIBC is the only Canadian issuer offering a true $0 annual fee Aeroplan credit card (and a dedicated student version) alongside full Visa Infinite and Privilege tiers.',
        editorialAngle:
            'Want free Air Canada checked bags and strong travel insurance with a First-Year-Free waiver? Start with [CIBC Aeroplan Visa Infinite](/card/cibc-aeroplan-visa-infinite-card/). Want to keep Aeroplan points alive forever with $0 annual fee (or downgrade later)? The $0 [CIBC Aeroplan Visa Card](/card/cibc-aeroplan-visa-card/) is essential.',
        faqs: [
            {
                question: 'Does the $0 CIBC Aeroplan Visa include free Air Canada checked bags?',
                answer: 'No — free first checked bags start at the CIBC Aeroplan Visa Infinite ($139) tier. The $0 CIBC Aeroplan Visa still unlocks Aeroplan Preferred Pricing and prevents point expiry.',
            },
        ],
    },
    {
        issuer: 'cibc',
        issuerShort: 'CIBC',
        category: 'cash-back',
        categoryLabel: 'Cash Back',
        bestHubHref: '/best/cash-back/',
        title: 'Best CIBC Cash Back Credit Cards in Canada (2027)',
        h1: 'Best CIBC Cash Back Credit Cards in Canada (2027)',
        description:
            'Compare CIBC’s cash-back lineup: CIBC Dividend Visa Infinite (4% groceries & gas), Dividend Platinum, $0 Dividend Visa, and CIBC Costco Mastercard.',
        intro: 'CIBC pairs Canada’s strongest gas-and-grocery cash-back Visa (4% Dividend Visa Infinite + Journie Rewards fuel savings) with the exclusive CIBC Costco Mastercard.',
        editorialAngle:
            'For drivers and families, [CIBC Dividend Visa Infinite](/card/cibc-dividend-visa-infinite-card/) earns 4% on groceries, gas, and EV charging (plus 2% dining/transit/recurring) and lets you redeem cash back on demand from $25. Costco members also get $0 fee access to [CIBC Costco Mastercard](/card/cibc-costco-mastercard/) for 3% Costco Gas and restaurants.',
        faqs: [
            {
                question: 'Can I redeem CIBC Dividend cash back anytime?',
                answer: 'Yes — unlike cards that only pay out once a year in November, CIBC Dividend cards let you redeem cash back on demand via the CIBC app once you reach $25.',
            },
        ],
    },
    {
        issuer: 'cibc',
        issuerShort: 'CIBC',
        category: 'no-annual-fee',
        categoryLabel: 'No Annual Fee',
        bestHubHref: '/best/no-annual-fee/',
        title: 'Best No Annual Fee CIBC Credit Cards in Canada (2027)',
        h1: 'Best No Annual Fee CIBC Credit Cards in Canada (2027)',
        description:
            'Compare all 7 $0 annual fee CIBC credit cards: CIBC Costco Mastercard, CIBC Dividend Visa, CIBC Aeroplan Visa, CIBC Aventura Visa, and student editions.',
        intro: 'CIBC has the largest $0 annual fee card lineup among Canada’s Big 6 banks — covering cash back, Costco, Aeroplan points, and Aventura flexible travel.',
        editorialAngle:
            'Standout $0 CIBC picks include [CIBC Costco Mastercard](/card/cibc-costco-mastercard/) (3% restaurants & Costco Gas), [CIBC Aeroplan Visa Card](/card/cibc-aeroplan-visa-card/) (only $0 Aeroplan card in Canada), and [CIBC Dividend Visa](/card/cibc-dividend-visa-card/) (2% groceries).',
        faqs: [
            {
                question: 'Do $0 CIBC cards link to Journie Rewards for gas discounts?',
                answer: 'Yes — eligible CIBC credit cards link to Journie Rewards to save up to 3¢–10¢/L at Pioneer, Fas Gas, Ultramar, and Chevron.',
            },
        ],
    },
    {
        issuer: 'cibc',
        issuerShort: 'CIBC',
        category: 'travel',
        categoryLabel: 'Travel',
        bestHubHref: '/best/travel/',
        title: 'Best CIBC Travel Credit Cards in Canada (2027)',
        h1: 'Best CIBC Travel Credit Cards in Canada (2027)',
        description:
            'Compare CIBC’s top travel cards: CIBC Aventura Visa Infinite & Privilege (4–6 lounge visits + NEXUS credit) vs. CIBC Aeroplan Visa Infinite & Privilege.',
        intro: 'CIBC gives Canadian travellers a choice between Aeroplan (Air Canada & Star Alliance) and CIBC Aventura (fixed flight chart + 4 DragonPass lounge visits + NEXUS credit).',
        editorialAngle:
            'Both [CIBC Aventura Visa Infinite](/card/cibc-aventura-visa-infinite-card/) and [CIBC Aeroplan Visa Infinite](/card/cibc-aeroplan-visa-infinite-card/) frequently feature First-Year-Free waivers and can be rebated ongoing with a CIBC Smart Plus Account.',
        faqs: [
            {
                question: 'Which CIBC travel card includes free airport lounge passes?',
                answer: 'CIBC Aventura Visa Infinite and Aventura Gold include 4 Visa Airport Companion (DragonPass) visits/year; Aventura Visa Infinite Privilege and Aeroplan Visa Infinite Privilege include 6 visits (plus Maple Leaf Lounges on Aeroplan Privilege).',
            },
        ],
    },
    {
        issuer: 'cibc',
        issuerShort: 'CIBC',
        category: 'students',
        categoryLabel: 'Student',
        bestHubHref: '/best/students/',
        title: 'Best CIBC Student Credit Cards in Canada (2027)',
        h1: 'Best CIBC Student Credit Cards in Canada (2027)',
        description:
            'Compare all 3 $0 CIBC student credit cards: CIBC Dividend Visa for Students, CIBC Aeroplan Visa for Students, and CIBC Aventura Visa for Students.',
        intro: 'CIBC lets Canadian students start building credit at $0/yr in whichever rewards track they prefer — cash back, Aeroplan points, or Aventura travel points — with SPC membership perks.',
        editorialAngle:
            'Start with [CIBC Dividend Visa for Students](/card/cibc-dividend-visa-card-for-students/) for 2% cash back on groceries, or [CIBC Aeroplan Visa for Students](/card/cibc-aeroplan-visa-card-for-students/) if you already fly Air Canada home for the holidays.',
        faqs: [
            {
                question: 'Can international students get a CIBC student credit card?',
                answer: 'Yes. CIBC offers student credit cards to eligible Canadian and international post-secondary students without requiring prior Canadian credit history.',
            },
        ],
    },

    // --- BMO (4) ---
    {
        issuer: 'bmo',
        issuerShort: 'BMO',
        category: 'cash-back',
        categoryLabel: 'Cash Back',
        bestHubHref: '/best/cash-back/',
        title: 'Best BMO Cash Back Credit Cards in Canada (2027)',
        h1: 'Best BMO Cash Back Credit Cards in Canada (2027)',
        description:
            'Compare BMO CashBack World Elite Mastercard (5% groceries, 4% transit, 3% gas) vs. $0 BMO CashBack Mastercard (3% groceries) — Costco & Walmart Mastercard winners.',
        intro: 'BMO’s cash-back Mastercards deliver Canada’s highest grocery cash-back headline rates — AND because they run on Mastercard, they work at Loblaws, No Frills, Walmart Supercentres (coded as grocery!), and Costco.',
        editorialAngle:
            'The [BMO CashBack World Elite Mastercard](/card/bmo-cashback-world-elite-mastercard/) earns 5% groceries (up to $500/mo), 4% transit, 3% gas, and 2% recurring bills plus roadside assistance (often First Year Free). For $0/yr with no income threshold, [BMO CashBack Mastercard](/card/bmo-cashback-mastercard/) earns 3% on groceries (up to $500/mo).',
        faqs: [
            {
                question: 'Do BMO CashBack Mastercards earn 5% / 3% at Walmart Supercentre?',
                answer: 'Yes — because Mastercard codes most Canadian Walmart Supercentres as grocery stores, BMO CashBack World Elite (5%) and BMO CashBack Mastercard (3%) trigger their grocery rates in-store at Walmart Supercentre.',
            },
        ],
    },
    {
        issuer: 'bmo',
        issuerShort: 'BMO',
        category: 'travel',
        categoryLabel: 'Travel',
        bestHubHref: '/best/travel/',
        title: 'Best BMO Travel Credit Cards in Canada (2027)',
        h1: 'Best BMO Travel Credit Cards in Canada (2027)',
        description:
            'Compare BMO’s top travel cards: BMO Ascend World Elite Mastercard, BMO eclipse Visa Infinite & Privilege, and BMO VIPorter World Elite Mastercard.',
        intro: 'BMO’s travel lineup spans flexible BMO Rewards cards (redeemable on travel OR BMO investment accounts at 0.67¢/pt) plus Canada’s dedicated Porter Airlines VIPorter co-brand card.',
        editorialAngle:
            'Pick [BMO Ascend World Elite Mastercard](/card/bmo-ascend-world-elite-mastercard/) for 4 airport lounge visits, strong travel insurance, and Mastercard acceptance; pick [BMO eclipse Visa Infinite](/card/bmo-eclipse-visa-infinite-card/) for 5x groceries/dining/gas/transit + a $50 lifestyle credit; or [BMO VIPorter World Elite](/card/bmo-viporter-world-elite-mastercard/) if you fly Porter regularly.',
        faqs: [
            {
                question: 'Does the BMO Performance Plan waive credit card annual fees?',
                answer: 'BMO’s Performance Chequing Plan rebates up to $40/year on select cards, while the Premium Plan rebates up to $150/year — covering the entire annual fee of BMO CashBack World Elite, eclipse Visa Infinite, or Ascend World Elite.',
            },
        ],
    },
    {
        issuer: 'bmo',
        issuerShort: 'BMO',
        category: 'no-annual-fee',
        categoryLabel: 'No Annual Fee',
        bestHubHref: '/best/no-annual-fee/',
        title: 'Best No Annual Fee BMO Credit Cards in Canada (2027)',
        h1: 'Best No Annual Fee BMO Credit Cards in Canada (2027)',
        description:
            'Compare BMO’s $0 annual fee credit cards: BMO CashBack Mastercard (3% groceries), BMO eclipse rise Visa, Student BMO CashBack & BMO Blue Rewards.',
        intro: 'BMO offers two of Canada’s strongest $0 grocery & everyday cards with zero income requirements — covering both Mastercard and Visa.',
        editorialAngle:
            '[BMO CashBack Mastercard](/card/bmo-cashback-mastercard/) leads at 3% cash back on groceries (up to $500/mo) and 1% on recurring bills, while [BMO eclipse rise Visa](/card/bmo-eclipse-rise-visa-card/) adds 5x BMO Rewards on groceries/dining/recurring plus Mobile Device Insurance.',
        faqs: [
            {
                question: 'Does BMO CashBack Mastercard have a minimum income requirement?',
                answer: 'No — unlike the World Elite tier ($80k personal / $150k household), the $0 BMO CashBack Mastercard has no published high-income threshold.',
            },
        ],
    },
    {
        issuer: 'bmo',
        issuerShort: 'BMO',
        category: 'first-year-free',
        categoryLabel: 'First Year Free',
        bestHubHref: '/best/first-year-free/',
        title: 'Best First-Year-Free BMO Credit Cards in Canada (2027)',
        h1: 'Best First-Year-Free BMO Credit Cards in Canada (2027)',
        description:
            'See all BMO credit cards currently offering a First-Year-Free annual fee waiver in Canada, including CashBack World Elite and Ascend World Elite.',
        intro: 'BMO is one of the most consistent Big 6 banks for First-Year-Free promotions, regularly waiving $120–$150 Year-1 fees on its top World Elite and Visa Infinite cards.',
        editorialAngle:
            'Pair a First-Year-Free welcome offer on [BMO CashBack World Elite](/card/bmo-cashback-world-elite-mastercard/) or [BMO Ascend World Elite](/card/bmo-ascend-world-elite-mastercard/) with zero Year-1 fee drag to maximize net Year-1 CAD value.',
        faqs: [
            {
                question: 'Can I cancel or switch my BMO card before Year 2 if I don’t want to pay the renewal fee?',
                answer: 'Yes — before your Year-2 fee posts, you can evaluate whether ongoing perks justify the fee or ask BMO about switching to a $0 BMO Mastercard/Visa.',
            },
        ],
    },

    // --- American Express (4) ---
    {
        issuer: 'american-express',
        issuerShort: 'Amex',
        category: 'travel',
        categoryLabel: 'Travel',
        bestHubHref: '/best/travel/',
        title: 'Best American Express Travel Credit Cards in Canada (2027)',
        h1: 'Best American Express Travel Credit Cards in Canada (2027)',
        description:
            'Compare Canada’s best Amex travel cards: Amex Cobalt, Amex Gold Rewards, The Platinum Card, Amex Aeroplan Reserve, and Marriott Bonvoy Amex — all with no published income minimums.',
        intro: 'American Express dominates Canadian travel rewards: 1:1 Membership Rewards transfers to Aeroplan/Avios/Flying Blue, industry-leading airport lounge access on Platinum & Aeroplan Reserve, and no published $60k/$80k income thresholds.',
        editorialAngle:
            'Earn your points fastest with [Amex Cobalt](/card/american-express-cobalt-card/) (5x food/groceries → 1:1 Aeroplan); add [Amex Gold Rewards](/card/american-express-gold-rewards-card/) ($100 travel credit + 4 Plaza Premium visits) or [The Platinum Card](/card/the-platinum-card/) (unlimited Centurion lounges + limited Priority Pass visits from January 1, 2027 unless the $20,000 spend unlock applies + $400 annual credits) for luxury airport perks.',
        faqs: [
            {
                question: 'Do Canadian American Express cards have a minimum income requirement?',
                answer: 'No — unlike Visa Infinite ($60k) and World Elite Mastercard ($80k), Canadian American Express personal cards do not publish a fixed personal or household minimum income cutoff.',
            },
        ],
    },
    {
        issuer: 'american-express',
        issuerShort: 'Amex',
        category: 'cash-back',
        categoryLabel: 'Cash Back',
        bestHubHref: '/best/cash-back/',
        title: 'Best American Express Cash Back Credit Cards in Canada (2027)',
        h1: 'Best American Express Cash Back Credit Cards in Canada (2027)',
        description:
            'Compare SimplyCash Preferred ($119.88/yr: 4% gas & groceries, 2% everything) vs. $0 SimplyCash Card from Amex (2% gas & groceries, 1.25% everything).',
        intro: 'American Express SimplyCash cards offer some of the cleanest flat-rate cash back in Canada — with zero spending caps on their 2% and 1.25% everyday base rates.',
        editorialAngle:
            'Spend over ~$1,350/month total (or heavy gas + Amex-accepting groceries)? [SimplyCash Preferred](/card/simplycash-preferred-card-from-american-express/) (4% groceries & gas, 2% everything else) easily beats the $0 [SimplyCash Card](/card/simplycash-card-from-american-express/) (2% groceries & gas, 1.25% everywhere).',
        faqs: [
            {
                question: 'When does Amex SimplyCash cash back pay out?',
                answer: 'Both SimplyCash cards credit your accumulated cash back automatically once per year on your September statement.',
            },
        ],
    },
    {
        issuer: 'american-express',
        issuerShort: 'Amex',
        category: 'no-annual-fee',
        categoryLabel: 'No Annual Fee',
        bestHubHref: '/best/no-annual-fee/',
        title: 'Best No Annual Fee American Express Credit Cards in Canada (2027)',
        h1: 'Best No Annual Fee American Express Credit Cards in Canada (2027)',
        description:
            'Compare Canada’s $0 annual fee American Express cards: Amex Green Card (1x Membership Rewards) and SimplyCash Card from Amex (2% groceries/gas, 1.25% base).',
        intro: 'American Express Canada offers two standout $0 cards — one for straightforward everyday cash back and one for keeping transferable Membership Rewards points alive for free.',
        editorialAngle:
            'Pick [SimplyCash Card from American Express](/card/simplycash-card-from-american-express/) for 2% groceries & gas and 1.25% everywhere. Pick the [American Express Green Card](/card/american-express-green-card/) if you want a $0 keeper card that holds your Membership Rewards balance indefinitely.',
        faqs: [
            {
                question: 'Can the $0 Amex Green Card transfer points 1:1 to Aeroplan?',
                answer: 'Yes. Points earned on the $0 American Express Green Card sit in the same Membership Rewards program and transfer 1:1 to Aeroplan, Avios, and Flying Blue.',
            },
        ],
    },
    {
        issuer: 'american-express',
        issuerShort: 'Amex',
        category: 'groceries',
        categoryLabel: 'Grocery',
        bestHubHref: '/best/groceries/',
        title: 'Best American Express Grocery Credit Cards in Canada (2027)',
        h1: 'Best American Express Grocery Credit Cards in Canada (2027)',
        description:
            'Compare Amex Cobalt (5x MR), SimplyCash Preferred (4% cash back), Amex Gold (2x), and SimplyCash ($0, 2%) at Sobeys, FreshCo, Metro, Food Basics & Save-On-Foods.',
        intro: 'At Amex-accepting Canadian supermarkets (Sobeys, Safeway, FreshCo, Farm Boy, Metro, Food Basics, Save-On-Foods, Whole Foods), American Express earns higher multipliers than almost any bank card in Canada.',
        editorialAngle:
            '[American Express Cobalt](/card/american-express-cobalt-card/) leads Canada at 5x Membership Rewards on groceries and dining (up to $2,500/mo), while [SimplyCash Preferred](/card/simplycash-preferred-card-from-american-express/) delivers a clean 4% straight cash back. Just remember Loblaw grocers and Costco do not take Amex — carry a $0 Mastercard backup.',
        faqs: [
            {
                question: 'Which Canadian grocery stores accept American Express?',
                answer: 'Sobeys, Safeway, FreshCo, Foodland, IGA, Farm Boy, Metro, Food Basics, Super C, Save-On-Foods, Calgary Co-op, Whole Foods, and Walmart all accept Amex (note Walmart does not code as grocery on Amex). Loblaws, No Frills, Real Canadian Superstore, and Costco do not accept Amex.',
            },
        ],
    },

    // --- National Bank, Desjardins & MBNA (5) ---
    {
        issuer: 'national-bank',
        issuerShort: 'National Bank',
        category: 'travel',
        categoryLabel: 'Travel',
        bestHubHref: '/best/travel/',
        title: 'Best National Bank Travel Credit Cards in Canada (2027)',
        h1: 'Best National Bank Travel Credit Cards in Canada (2027)',
        description:
            'Compare National Bank World Elite Mastercard (5x groceries/dining, 60-day travel medical, $150/yr travel fee refunds) vs. National Bank Platinum Mastercard.',
        intro: 'National Bank punches far above its weight in Canadian travel cards — offering up to 60 days of emergency travel medical insurance (one of Canada’s longest) plus annual travel-fee reimbursements on Mastercard.',
        editorialAngle:
            'The [National Bank World Elite Mastercard](/card/national-bank-world-elite-mastercard/) is a Canadian powerhouse: 5x on groceries & dining (works at Loblaws, No Frills, and Costco 1x!), up to $150/yr in travel fee rebates (checked bags, seat selection, parking, lounges), unlimited National Bank Lounge access in Montreal (YUL), and up to 60-day travel medical.',
        faqs: [
            {
                question: 'Do I have to live in Quebec to get a National Bank credit card?',
                answer: 'No. National Bank credit cards (including National Bank World Elite Mastercard) are available to eligible Canadian residents across Canada, not just in Quebec.',
            },
        ],
    },
    {
        issuer: 'national-bank',
        issuerShort: 'National Bank',
        category: 'no-annual-fee',
        categoryLabel: 'No Annual Fee',
        bestHubHref: '/best/no-annual-fee/',
        title: 'Best No Annual Fee National Bank Credit Cards (2027)',
        h1: 'Best No Annual Fee National Bank Credit Cards in Canada (2027)',
        description:
            'Compare National Bank’s $0 annual fee Mastercards: mycredit Mastercard, MC1 Mastercard, and Allure Mastercard — plus newcomer eligibility.',
        intro: 'National Bank’s $0 Mastercards offer simple everyday cash back, low-rate options, and accessible entry cards for newcomers and students across Canada.',
        editorialAngle:
            'The [National Bank mycredit Mastercard](/card/national-bank-mycredit-mastercard/) adds cash back on dining and recurring bills at $0/yr, while [National Bank MC1 Mastercard](/card/national-bank-mc1-mastercard/) provides a straightforward $0 everyday Mastercard.',
        faqs: [
            {
                question: 'Do National Bank $0 cards work at Costco Canada?',
                answer: 'Yes — every National Bank personal credit card is a Mastercard, so all of them are accepted inside Costco Canada warehouses.',
            },
        ],
    },
    {
        issuer: 'desjardins',
        issuerShort: 'Desjardins',
        category: 'travel',
        categoryLabel: 'Travel',
        bestHubHref: '/best/travel/',
        title: 'Best Desjardins Travel Credit Cards in Canada (2027)',
        h1: 'Best Desjardins Travel Credit Cards in Canada (2027)',
        description:
            'Compare Desjardins Odyssey World Elite Mastercard, Odyssey Visa Infinite Privilege, and Odyssey Gold Visa — 60-day travel medical insurance and BONUSDOLLARS.',
        intro: 'Desjardins Odyssey cards are favourites across Quebec and Ontario for one huge reason: industry-leading 60-day travel medical insurance (even extended coverage options for older travellers) paired with flexible BONUSDOLLARS.',
        editorialAngle:
            'The [Desjardins Odyssey World Elite Mastercard](/card/desjardins-odyssey-world-elite-mastercard/) pairs 3% on groceries and 2% on dining/transit/entertainment with 60-day travel medical and Montreal YUL lounge access — all for $130/yr.',
        faqs: [
            {
                question: 'How much is 1 Desjardins BONUSDOLLAR worth?',
                answer: '1 BONUSDOLLAR equals $1.00 CAD toward travel, Desjardins financial products, or partner redemptions — simple and transparent.',
            },
        ],
    },
    {
        issuer: 'desjardins',
        issuerShort: 'Desjardins',
        category: 'cash-back',
        categoryLabel: 'Cash Back',
        bestHubHref: '/best/cash-back/',
        title: 'Best Desjardins Cash Back Credit Cards in Canada (2027)',
        h1: 'Best Desjardins Cash Back Credit Cards in Canada (2027)',
        description:
            'Compare Desjardins Cash Back World Elite Mastercard (4% groceries, 3% dining/transit) vs. $0 Desjardins Cash Back Mastercard & Visa.',
        intro: 'Desjardins offers strong cash-back cards in both Visa and Mastercard flavours — led by a 4% grocery World Elite Mastercard that works at Maxi, Provigo, Loblaws, and Costco.',
        editorialAngle:
            'The [Desjardins Cash Back World Elite Mastercard](/card/desjardins-cash-back-world-elite-mastercard/) earns 4% on groceries and 3% on dining, entertainment, and public transit for $100/yr, while the $0 [Desjardins Cash Back Mastercard](/card/desjardins-cash-back-mastercard/) earns 2% on restaurants, entertainment, and pre-authorized payments.',
        faqs: [
            {
                question: 'Do I need to be a Desjardins caisse member to apply?',
                answer: 'Desjardins credit cards are primarily targeted at Quebec and Ontario residents; you do not always need an existing chequing account beforehand, though membership streamlines approval and online management.',
            },
        ],
    },
    {
        issuer: 'mbna',
        issuerShort: 'MBNA',
        category: 'low-interest',
        categoryLabel: 'Low Interest & Balance Transfer',
        bestHubHref: '/best/balance-transfer/',
        title: 'Best MBNA Low Interest & Balance Transfer Cards in Canada (2027)',
        h1: 'Best MBNA Low Interest & Balance Transfer Credit Cards (2027)',
        description:
            'Compare MBNA True Line Mastercard ($0 fee, 0% promo balance transfer) vs. MBNA True Line Gold Mastercard ($39 fee, 8.99% ongoing APR) for paying off Canadian credit card debt.',
        intro: 'MBNA is Canada’s undisputed leader for balance transfers and low-interest debt payoff — offering both a famous $0 0%-intro balance transfer card and one of Canada’s lowest ongoing purchase APRs.',
        editorialAngle:
            'Need a 12-month 0% promotional runway to wipe out high-interest 20.99% debt? Use [MBNA True Line Mastercard](/card/mbna-true-line-mastercard/) ($0 fee, 3% transfer fee) and model your exact savings in our [Balance Transfer Calculator](/tools/balance-transfer-calculator/). Carry an ongoing balance longer than a year? Compare [MBNA True Line Gold](/card/mbna-true-line-gold-mastercard/) (8.99% purchase APR, $39 fee).',
        faqs: [
            {
                question: 'Can I transfer a TD credit card balance to an MBNA True Line Mastercard?',
                answer: 'Generally no — because MBNA is a division of TD Bank, MBNA balance transfers usually cannot be used to pay off existing TD-issued credit cards. Always confirm issuer eligibility before applying.',
            },
        ],
    },
];

export function getIssuerCategoryPagesForIssuer(issuer: IssuerHubSlug): IssuerCategoryPage[] {
    return ISSUER_CATEGORY_PAGES.filter((p) => p.issuer === issuer);
}

export function getIssuerCategoryPage(
    issuer: string,
    category: string,
): IssuerCategoryPage | undefined {
    return ISSUER_CATEGORY_PAGES.find((p) => p.issuer === issuer && p.category === category);
}

export function filterCardsForIssuerCategory(
    issuerCards: CreditCard[],
    category: IssuerCategorySlug,
): CreditCard[] {
    switch (category) {
        case 'travel':
            return issuerCards.filter(isTravelCard);
        case 'cash-back':
            return issuerCards.filter(isCashBackCard);
        case 'no-annual-fee':
            return issuerCards.filter(isNoAnnualFeeCard);
        case 'no-fx':
            return issuerCards.filter((c) => {
                if (isUsDollarCard(c)) return false;
                const fx = statedForeignTransactionFee(c);
                return fx.percent !== null && fx.percent === 0;
            });
        case 'aeroplan':
            return issuerCards.filter(isAeroplanCard);
        case 'students':
            return issuerCards.filter(isStudentCard);
        case 'first-year-free':
            return issuerCards.filter(isFirstYearFreeCard);
        case 'low-interest':
            return issuerCards.filter(isLowInterestCard);
        case 'groceries':
            return issuerCards.filter(isGroceryCard);
        case 'airport-lounge':
            return issuerCards.filter(isAirportLoungeCard);
    }
}
