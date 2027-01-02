import type { CreditCard } from './types';
import type { IssuerHubSlug } from './issuers';

/**
 * Editorial content for the bank pages that are indexable (/issuer/{slug}/).
 * Card names, fees and rates always render from the current card record; notes here are short
 * descriptions of each card's published earn or perk, so keep them in step with the card pages.
 * Issuers without an entry stay noindex.
 */
export interface IssuerPick {
    need: string;
    cards: { slug: string; note: string }[];
}

export interface IssuerFaq {
    question: string;
    answer: string;
}

export interface IssuerGuide {
    /** Extra lineup paragraphs under the intro. Inline markdown links allowed. */
    lineup: string[];
    picks: IssuerPick[];
    /** Bank-specific questions. Return null to skip a question when the cards it needs aren't listed. */
    faqs: ((cards: CreditCard[]) => IssuerFaq | null)[];
}

const link = (card: CreditCard) => `[${card.creditCardName}](/card/${card.slug}/)`;

function listNames(cards: CreditCard[]): string {
    const names = cards.map(link);
    if (names.length <= 1) return names.join('');
    return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

function cardsEarning(program: RegExp, question: string, intro: string) {
    return (cards: CreditCard[]): IssuerFaq | null => {
        const matches = cards.filter((card) => program.test(card.rewardsProgram));
        if (matches.length === 0) return null;
        return { question, answer: `${intro} ${listNames(matches)}.` };
    };
}

export const ISSUER_GUIDES: Partial<Record<IssuerHubSlug, IssuerGuide>> = {
    bmo: {
        lineup: [
            'BMO’s cards fall into a few families. **CashBack** cards pay a statement credit, led by a high grocery rate, including a **CashBack World Elite Business** Mastercard for business spending. **Eclipse** cards earn BMO Rewards points with bonus categories for groceries, dining and gas, and **Ascend** is the travel-focused BMO Rewards card. **Blue Rewards** is the program that replaced AIR MILES at BMO, and **VIPorter** covers Porter Airlines with World Elite and Mastercard versions. A low-rate Mastercard, a U.S. dollar Mastercard and a student CashBack card round out the lineup.',
        ],
        picks: [
            {
                need: 'Groceries and cash back',
                cards: [
                    { slug: 'bmo-cashback-world-elite-mastercard', note: '5% on groceries on the first $500 each statement, then 1%' },
                    { slug: 'bmo-cashback-mastercard', note: 'no annual fee, 3% on groceries up to $500 each statement' },
                ],
            },
            {
                need: 'Flexible points on everyday spending',
                cards: [
                    { slug: 'bmo-eclipse-visa-infinite-card', note: '5 points per $1 on groceries, dining, gas and transit, up to annual caps' },
                    { slug: 'bmo-eclipse-rise-visa-card', note: 'no annual fee, 5 points per $2 on groceries, dining and recurring bills' },
                ],
            },
            {
                need: 'Travel',
                cards: [
                    { slug: 'bmo-ascend-world-elite-mastercard', note: '5 points per $1 on eligible travel' },
                    { slug: 'bmo-viporter-world-elite-mastercard', note: 'Porter flyers: first checked bag and seat selection on Porter flights' },
                    { slug: 'bmo-viporter-mastercard', note: 'lower-fee Porter card with dedicated check-in and early boarding' },
                ],
            },
            {
                need: 'Former AIR MILES collectors',
                cards: [
                    { slug: 'bmo-blue-rewards-mastercard', note: 'no annual fee, extra points at Blue Rewards partners' },
                    { slug: 'bmo-blue-rewards-world-elite-mastercard', note: 'higher earn at partners and on groceries and gas' },
                ],
            },
            {
                need: 'Carrying a balance',
                cards: [{ slug: 'bmo-preferred-rate-mastercard', note: 'BMO’s lowest purchase rate, plus a balance transfer offer' }],
            },
            {
                need: 'U.S. dollar spending',
                cards: [{ slug: 'bmo-u-s-dollar-mastercard', note: 'billed in U.S. dollars, fee rebated after U.S. $3,000 in a year' }],
            },
            {
                need: 'Students',
                cards: [{ slug: 'student-bmo-cashback-mastercard', note: '3% cash back on groceries, for students aged 18 to 24' }],
            },
            {
                need: 'Business cash back',
                cards: [{ slug: 'bmo-cashback-world-elite-business-mastercard', note: 'business Mastercard with higher cash back on gas, recurring expenses and business purchases' }],
            },
        ],
        faqs: [
            (cards) => {
                const blue = cards.find((card) => card.slug === 'bmo-blue-rewards-mastercard');
                if (!blue) return null;
                const worldElite = cards.find((card) => card.slug === 'bmo-blue-rewards-world-elite-mastercard');
                return {
                    question: 'What happened to the BMO AIR MILES Mastercard?',
                    answer: `BMO’s AIR MILES cards became Blue Rewards cards. The no-fee card is now the ${link(blue)}, which earns Blue Rewards points instead of AIR MILES.${worldElite ? ` The ${link(worldElite)} is the higher-earning version with an annual fee.` : ''}`,
                };
            },
            cardsEarning(/bmo rewards/i, 'Which BMO cards earn BMO Rewards points?', 'BMO Rewards points are earned on the'),
        ],
    },
    td: {
        lineup: [
            'TD splits its cards between **Aeroplan** cobrands for Air Canada flyers, **TD Rewards** cards that earn the most when you book travel through Expedia For TD, and **Cash Back** Visas that pay Cash Back Dollars on groceries, gas, transit and recurring bills. A low-rate Visa and a U.S. dollar Visa complete the lineup.',
        ],
        picks: [
            {
                need: 'Air Canada flyers',
                cards: [
                    { slug: 'td-aeroplan-visa-infinite-card', note: '1.5 Aeroplan points per $1 on gas, EV charging, groceries and Air Canada' },
                    { slug: 'td-aeroplan-visa-platinum-credit-card', note: 'lower fee, 1 point per $1 in the same categories' },
                ],
            },
            {
                need: 'Cash back',
                cards: [
                    { slug: 'td-cash-back-visa-infinite-card', note: '3% on groceries, gas and EV, transit, and bills and streaming, up to $15,000 a year each' },
                    { slug: 'td-cash-back-visa-card', note: 'no annual fee, 1% in the same categories' },
                ],
            },
            {
                need: 'Flexible TD Rewards points',
                cards: [
                    { slug: 'td-first-class-travel-visa-infinite-card', note: '8 points per $1 on Expedia For TD travel, 6 on groceries, dining and transit' },
                    { slug: 'td-rewards-visa-card', note: 'no annual fee, 3 points per $1 on groceries, dining and transit' },
                ],
            },
            {
                need: 'Premium Aeroplan perks',
                cards: [{ slug: 'td-aeroplan-visa-infinite-privilege-credit-card', note: '2 points per $1 with Air Canada' }],
            },
            {
                need: 'Carrying a balance',
                cards: [{ slug: 'td-low-rate-visa-card', note: 'low ongoing purchase rate, with a 0% purchase offer for new accounts' }],
            },
            {
                need: 'U.S. dollar spending',
                cards: [{ slug: 'td-u-s-dollar-visa-card', note: 'no conversion on purchases and bills paid in U.S. dollars' }],
            },
        ],
        faqs: [
            cardsEarning(/aeroplan/i, 'Which TD credit cards earn Aeroplan points?', 'TD’s Aeroplan cards are the'),
            cardsEarning(/td rewards/i, 'Which TD cards earn TD Rewards points?', 'TD Rewards points are earned on the'),
        ],
    },
    scotiabank: {
        lineup: [
            'Many Scotiabank cards earn **Scene+**, the points program shared with Sobeys-family grocers and Cineplex. That includes the **Passport** travel Visas, **ScotiaGold Passport Visa**, and the American Express cards Scotiabank issues. **Momentum** cards pay cash back instead. Scotiabank also lists more student cards than the other big banks, plus a low-rate Value Visa and a U.S. dollar Visa.',
        ],
        picks: [
            {
                need: 'Scene+ on groceries',
                cards: [
                    { slug: 'scotiabank-gold-american-express-card', note: 'up to 6x Scene+ points and no foreign transaction fees' },
                    { slug: 'scotiabank-american-express-card', note: 'no annual fee, 3x at Sobeys, Safeway, FreshCo and Foodland' },
                ],
            },
            {
                need: 'Travel and spending abroad',
                cards: [
                    { slug: 'scotiabank-passport-visa-infinite-plus-card', note: 'no foreign transaction fees and six airport lounge passes' },
                    { slug: 'scotiabank-passport-visa-infinite-privilege-card', note: '10 lounge visits and a $250 annual Scene+ Travel credit' },
                    { slug: 'scotiagold-passport-visa', note: 'Scene+ on everyday spend, with no surcharge on eligible housing bills through Casa' },
                ],
            },
            {
                need: 'Cash back',
                cards: [
                    { slug: 'scotia-momentum-visa-infinite-plus-card', note: '4% cash back on groceries and recurring payments' },
                    { slug: 'scotia-momentum-mastercard-credit-card', note: 'no annual fee, 1% on gas, groceries, drugstores and recurring payments' },
                ],
            },
            {
                need: 'Carrying a balance',
                cards: [{ slug: 'scotiabank-value-visa-card', note: 'Scotiabank’s low-rate Visa' }],
            },
            {
                need: 'Students',
                cards: [
                    { slug: 'scotiabank-scene-plus-visa-card-for-students', note: '2x Scene+ at Sobeys-family grocers and Cineplex' },
                    { slug: 'scotiabank-american-express-card-for-students', note: '3x Scene+ at Sobeys, Safeway, FreshCo and Foodland' },
                ],
            },
            {
                need: 'U.S. dollar spending',
                cards: [{ slug: 'scotiabank-u-s-dollar-visa-card', note: 'billed in U.S. dollars' }],
            },
        ],
        faqs: [
            (cards) => {
                const noFx = cards.filter((card) =>
                    /no foreign transaction fee/i.test(`${card.features} ${card.featuresDetailed}`)
                );
                if (noFx.length === 0) return null;
                return {
                    question: 'Which Scotiabank cards have no foreign transaction fees?',
                    answer: `The ${listNames(noFx)} list no foreign transaction fees, so purchases in other currencies aren’t marked up by the usual conversion fee. Check the card page for the current terms.`,
                };
            },
            cardsEarning(/scene\+/i, 'Which Scotiabank cards earn Scene+ points?', 'Scene+ points are earned on the'),
        ],
    },
    cibc: {
        lineup: [
            'CIBC’s lineup has several families. **Aeroplan** Visas are for Air Canada flyers. **Aventura** Visas earn flexible points with the most going to travel booked through the CIBC Rewards Centre. **Dividend** Visas pay cash back, led by groceries and gas. **Adapta** is a no-fee Mastercard that boosts your top spend categories each month. The **Costco** Mastercard is for Costco members. CIBC also sells student versions of its Aeroplan, Aventura and Dividend cards, a low-rate Select Visa and a U.S. dollar Aventura card.',
        ],
        picks: [
            {
                need: 'Cash back on groceries and gas',
                cards: [
                    { slug: 'cibc-dividend-visa-infinite-card', note: '4% on gas, EV charging and groceries, up to annual caps' },
                    { slug: 'cibc-dividend-visa-card', note: 'no annual fee, 2% on groceries' },
                ],
            },
            {
                need: 'Air Canada flyers',
                cards: [
                    { slug: 'cibc-aeroplan-visa-infinite-card', note: '1.5 Aeroplan points per $1 on gas, EV charging, groceries and Air Canada' },
                    { slug: 'cibc-aeroplan-visa-card', note: 'no annual fee, 1 point per $1 in the same categories' },
                ],
            },
            {
                need: 'Costco members',
                cards: [{ slug: 'cibc-costco-mastercard', note: 'no annual fee, 3% at restaurants and Costco gas' }],
            },
            {
                need: 'Automatic category boosts',
                cards: [{ slug: 'cibc-adapta-mastercard', note: 'no annual fee, extra Adapta Points in your top spend categories each month' }],
            },
            {
                need: 'Flexible travel points',
                cards: [
                    { slug: 'cibc-aventura-visa-infinite-card', note: '2 points per $1 on travel through the CIBC Rewards Centre, 1.5 on gas, groceries and drugstores' },
                ],
            },
            {
                need: 'Carrying a balance',
                cards: [{ slug: 'cibc-select-visa-card', note: 'low-rate Visa with a balance transfer offer' }],
            },
            {
                need: 'Students',
                cards: [
                    { slug: 'cibc-dividend-visa-card-for-students', note: '2% cash back on groceries, no minimum income' },
                    { slug: 'cibc-aeroplan-visa-card-for-students', note: 'Aeroplan points, no minimum income' },
                ],
            },
            {
                need: 'U.S. dollar spending',
                cards: [{ slug: 'cibc-u-s-dollar-aventura-gold-visa-card', note: 'no conversion fees on U.S. dollar purchases, earns Aventura points' }],
            },
        ],
        faqs: [
            (cards) => {
                const mastercards = cards.filter((card) => /mastercard/i.test(card.creditCardName));
                if (mastercards.length === 0) return null;
                return {
                    question: 'Which CIBC card can I use at Costco?',
                    answer: `Costco warehouses in Canada take Mastercard, not Visa. Among CIBC’s cards, the ${listNames(mastercards)} ${mastercards.length === 1 ? 'is the Mastercard' : 'are the Mastercards'}; the rest are Visa cards.`,
                };
            },
            cardsEarning(/aeroplan/i, 'Which CIBC cards earn Aeroplan points?', 'CIBC’s Aeroplan cards are the'),
        ],
    },
    rbc: {
        lineup: [
            'Many RBC cards earn **Avion** points. That includes the Avion Visas for travel and the **ION** Visas for everyday spending such as groceries, gas and streaming. RBC also has **Cash Back** Mastercards, **WestJet** cobrands that earn WestJet points, and a British Airways Visa that earns Avios. Low-rate and U.S. dollar Visas round out the lineup.',
        ],
        picks: [
            {
                need: 'Flexible travel points',
                cards: [
                    { slug: 'rbc-avion-visa-infinite', note: 'Avion points, 1.25 per $1 on travel' },
                    { slug: 'rbc-avion-visa-infinite-privilege', note: '1.25 points per $1 on everything and six lounge visits a year' },
                ],
            },
            {
                need: 'Everyday Avion points',
                cards: [
                    { slug: 'rbc-ion-plus-visa', note: '3x on groceries, dining, food delivery, rides, gas and streaming' },
                    { slug: 'rbc-ion-visa', note: 'no annual fee, 1.5x on groceries, rides, gas and streaming' },
                ],
            },
            {
                need: 'Cash back',
                cards: [
                    { slug: 'rbc-cash-back-preferred-world-elite-mastercard', note: '3% on groceries, dining, food delivery, gas, transit and streaming' },
                    { slug: 'rbc-cash-back-mastercard', note: 'no annual fee, 2% on groceries' },
                ],
            },
            {
                need: 'WestJet flyers',
                cards: [
                    { slug: 'westjet-rbc-world-elite-mastercard', note: '2 points per $1 on WestJet, groceries and transportation' },
                    { slug: 'westjet-rbc-mastercard', note: 'lower fee, 1.5 points per $1 on WestJet and restaurants' },
                ],
            },
            {
                need: 'Carrying a balance',
                cards: [
                    { slug: 'rbc-visa-classic-low-rate-option', note: 'printed low purchase rate, plus a balance-transfer teaser' },
                ],
            },
            {
                need: 'U.S. dollar spending',
                cards: [{ slug: 'rbc-u-s-dollar-visa-gold', note: '1 Avion point per U.S. $1' }],
            },
        ],
        faqs: [
            cardsEarning(/^avion$/i, 'Which RBC cards earn Avion points?', 'Avion points are earned on the'),
            (cards) => {
                const ion = cards.filter((card) => /\bion\b/i.test(card.creditCardName));
                const avion = cards.filter((card) => /\bavion\b/i.test(card.creditCardName));
                if (ion.length === 0 || avion.length === 0) return null;
                return {
                    question: 'What is the difference between RBC Avion and RBC ION cards?',
                    answer: `Both earn Avion points. The ION cards (${listNames(ion)}) pay extra points on everyday categories such as groceries, gas and streaming. The Avion cards (${listNames(avion)}) are RBC’s travel rewards cards.`,
                };
            },
        ],
    },
    'american-express': {
        lineup: [
            'American Express Canada’s lineup centres on a few tracks: **Membership Rewards** cards (**Cobalt**, **Gold Rewards**, **The Platinum Card** and the no-fee **Green** card) that can redeem for statement credits or transfer to airline and hotel partners; **Aeroplan**, **Marriott Bonvoy** and **Hilton Honors** cobrands; **SimplyCash** cards for straightforward cash back; and the **Essential** card for a lower purchase rate. Marriott Bonvoy Bright is announced as a no-fee Bonvoy card launching in February 2027. Most Amex cards in Canada do not list a strict minimum personal income requirement, which separates them from Visa Infinite and World Elite cards.',
        ],
        picks: [
            {
                need: 'Dining and stand-alone groceries',
                cards: [
                    { slug: 'american-express-cobalt-card', note: '5x Membership Rewards on eats & drinks up to $2,500/month combined, billed monthly' },
                ],
            },
            {
                need: 'Flexible travel and lounge perks',
                cards: [
                    { slug: 'american-express-gold-rewards-card', note: '2x on travel, gas, groceries and drugstores, plus a $100 annual travel credit and 4 Plaza Premium visits' },
                    { slug: 'the-platinum-card', note: 'Global Lounge Collection access (limited Plaza Premium and Priority Pass visits from January 1, 2027), dining and travel credits, and hotel status for frequent flyers' },
                ],
            },
            {
                need: 'Simple flat-rate cash back',
                cards: [
                    { slug: 'simplycash-preferred-card-from-american-express', note: '4% on stand-alone gas and groceries up to $30,000/yr, 2% on everything else' },
                    { slug: 'simplycash-card-from-american-express', note: 'no annual fee, 2% on stand-alone gas and groceries up to $15,000/yr, 1.25% elsewhere' },
                ],
            },
            {
                need: 'Air Canada and Marriott loyalists',
                cards: [
                    { slug: 'american-express-aeroplan-card', note: '2x direct with Air Canada, 1.5x dining, free first checked bag' },
                    { slug: 'american-express-aeroplan-reserve-card', note: '3x Air Canada, Maple Leaf Lounge access, companion pass after $25,000 spend' },
                    { slug: 'marriott-bonvoy-american-express-card', note: '5x at Marriott properties, 2x everywhere else, annual Free Night Award after year one' },
                    { slug: 'hilton-honors-american-express-card', note: 'Hilton Honors points, complimentary Gold status, and annual bonus-point thresholds' },
                ],
            },
            {
                need: 'No-fee Membership Rewards keeper',
                cards: [{ slug: 'american-express-green-card', note: 'no annual fee, 1x Membership Rewards on everyday spending' }],
            },
        ],
        faqs: [
            cardsEarning(/membership rewards/i, 'Which American Express cards in Canada earn Membership Rewards?', 'Membership Rewards points are earned on the'),
            () => ({
                question: 'Where is American Express not accepted in Canada?',
                answer: 'Most major chains, gas stations, restaurants, airlines and online retailers in Canada take Amex, including Sobeys, Safeway, FreshCo and Metro. The biggest everyday exceptions are Costco warehouses (Mastercard only), Loblaws, No Frills, Real Canadian Superstore and some smaller independent merchants — see our [Amex acceptance guide](/guides/amex-acceptance-canada/) and plan to carry a Visa or Mastercard backup.',
            }),
            () => ({
                question: 'Do American Express cards in Canada have a minimum income requirement?',
                answer: 'American Express Canada generally does not publish a fixed minimum personal or household income for its personal cards, unlike Visa Infinite ($60,000 personal) or World Elite Mastercard ($80,000 personal) cards. Approval still depends on your Canadian credit file and overall profile.',
            }),
        ],
    },
    'rogers-bank': {
        lineup: [
            'Rogers Bank issues the **Rogers Red Mastercard** family, built around flat-rate cash back that works everywhere Mastercard is accepted — including Costco Canada. The standout detail is the relationship bonus: cardholders with an eligible Rogers, Fido, Shaw or Comwave service earn a higher flat rate (2% on eligible CAD purchases on the Red, World, World Elite and World Legend cards) and can stretch redemptions further when applying cash back toward Rogers-brand bills.',
        ],
        picks: [
            {
                need: 'Everyday flat-rate cash back (World Elite tier)',
                cards: [
                    { slug: 'rogers-red-world-elite-mastercard', note: 'no annual fee, 2% with an eligible Rogers/Fido/Shaw service (1.5% without), 3% on U.S. dollar purchases' },
                ],
            },
            {
                need: 'No-fee Mastercard without World Elite income',
                cards: [
                    { slug: 'rogers-red-mastercard', note: 'no annual fee, 2% with an eligible Rogers/Fido/Shaw service (1% CAD / 2% USD without)' },
                    { slug: 'rogers-red-world-mastercard', note: 'no annual fee, World tier perks with the same 2% Rogers-customer earn rate' },
                ],
            },
            {
                need: 'Premium travel perks and high flat earn',
                cards: [
                    { slug: 'rogers-red-world-legend-mastercard', note: '2% globally with Rogers/Fido/Shaw (1.5% without) and premium World Legend travel perks' },
                ],
            },
        ],
        faqs: [
            () => ({
                question: 'Do I need to be a Rogers, Fido or Shaw customer to get a Rogers credit card?',
                answer: 'No. Any eligible Canadian resident can apply for a Rogers Bank Mastercard. However, having an eligible Rogers, Fido, Shaw or Comwave service unlocks the higher 2% everyday cash-back rate and the 1.5x redemption bonus when redeeming toward Rogers-brand bills.',
            }),
            () => ({
                question: 'Are Rogers Bank credit cards accepted at Costco Canada?',
                answer: 'Yes. All Rogers Bank cards run on the Mastercard network, so they work in-store at Costco warehouses across Canada as well as on Costco.ca — making the [Rogers Red World Elite Mastercard](/card/rogers-red-world-elite-mastercard/) one of the strongest everyday Costco cards in Canada.',
            }),
        ],
    },
    'national-bank': {
        lineup: [
            'National Bank of Canada offers **À la carte Rewards** cards led by its **World Elite Mastercard** (popular for 5x groceries and dining plus annual travel-fee refunds and strong 60-day travel medical insurance), alongside **cash-back** Mastercards (**ECHO**, **mycredit**, **Allure**) and low-rate cards (**Syncro**, **MC1**). Every National Bank personal card is a Mastercard, so the entire lineup works at Costco Canada.',
        ],
        picks: [
            {
                need: 'Groceries, dining and travel perks',
                cards: [
                    { slug: 'national-bank-world-elite-mastercard', note: '5x À la carte points on groceries and dining up to $2,500/month total spend, plus annual travel-fee refunds' },
                    { slug: 'national-bank-platinum-mastercard', note: 'lower annual fee, 2x on groceries and dining up to $1,000/month' },
                ],
            },
            {
                need: 'Simple cash back on groceries, gas and online shopping',
                cards: [
                    { slug: 'national-bank-echo-cashback-mastercard', note: '1.5% on groceries, gas and online purchases up to $25,000/yr, 1% elsewhere' },
                    { slug: 'national-bank-mycredit-mastercard', note: 'no annual fee, 1% on restaurants and recurring bills, mobile device insurance' },
                ],
            },
            {
                need: 'Carrying a balance at a lower rate',
                cards: [
                    { slug: 'national-bank-syncro-mastercard', note: 'variable low purchase rate tied to prime' },
                    { slug: 'national-bank-mc1-mastercard', note: 'no annual fee, basic everyday Mastercard' },
                ],
            },
        ],
        faqs: [
            cardsEarning(/à la carte/i, 'Which National Bank cards earn À la carte Rewards?', 'À la carte Rewards points are earned on the'),
            () => ({
                question: 'Can Canadians outside Quebec apply for National Bank credit cards?',
                answer: 'Yes. While National Bank’s branch footprint is largest in Quebec, eligible Canadian residents across the country can apply online for its personal Mastercards. Check each card’s current eligibility terms before applying.',
            }),
        ],
    },
    desjardins: {
        lineup: [
            'Desjardins — Canada’s largest cooperative financial group — offers two main rewards lines: **Odyssey** cards earning **BONUSDOLLARS** (1 BONUSDOLLAR = $1 CAD) with comprehensive travel insurance (up to 60 days on World Elite and Privilege tiers), and **Cash Back** Visa and Mastercard options for everyday spending. A low-rate **Flexi Visa** rounds out the lineup. Some cards offer lower fees or extra perks for Desjardins members.',
        ],
        picks: [
            {
                need: 'Travel rewards and long-trip insurance',
                cards: [
                    { slug: 'desjardins-odyssey-world-elite-mastercard', note: '3% BONUSDOLLARS on groceries and restaurants, 2% travel, up to 60-day travel medical and Odyssey Lounge access' },
                    { slug: 'desjardins-odyssey-gold-visa', note: '2% BONUSDOLLARS on restaurants, pre-authorized bills and travel' },
                    { slug: 'desjardins-odyssey-visa-infinite-privilege', note: '4% on dining, entertainment and transit, 3% groceries and travel, lower purchase rate' },
                ],
            },
            {
                need: 'Cash back on groceries and dining',
                cards: [
                    { slug: 'desjardins-cash-back-world-elite-mastercard', note: '4% groceries (first $10,000/yr), 3% restaurants (first $6,000/yr), 1% elsewhere' },
                    { slug: 'desjardins-cash-back-mastercard', note: 'no annual fee, 2% on restaurants, bills, entertainment and transit (capped)' },
                    { slug: 'desjardins-cash-back-visa', note: 'no annual fee Visa version with 2% category caps and mobile device insurance' },
                ],
            },
            {
                need: 'Low interest rate',
                cards: [{ slug: 'desjardins-flexi-visa', note: 'no annual fee with a lower ongoing purchase interest rate' }],
            },
        ],
        faqs: [
            cardsEarning(/bonusdollars/i, 'Which Desjardins cards earn BONUSDOLLARS?', 'BONUSDOLLARS (worth $1 each) are earned on the'),
            () => ({
                question: 'Do I have to live in Quebec to get a Desjardins credit card?',
                answer: 'Desjardins primarily serves Quebec and Ontario residents, though eligibility rules vary by product. Confirm residency and membership requirements on Desjardins’ application page before applying.',
            }),
        ],
    },
    mbna: {
        lineup: [
            'MBNA (a division of TD Bank) focuses on three distinct niches in Canada: **MBNA Rewards** Mastercards with standout 5x earn on groceries, dining and household bills; **True Line** Mastercards that are among Canada’s most popular low-interest and 0% balance-transfer cards; and **Smart Cash** plus the **Amazon.ca Rewards Mastercard** for cash back and Prime shoppers. Every MBNA card is a Mastercard.',
        ],
        picks: [
            {
                need: 'High rewards on groceries, dining and bills',
                cards: [
                    { slug: 'mbna-rewards-world-elite-mastercard', note: '5x MBNA Rewards on groceries, dining, digital media, memberships and household utilities up to $50,000/yr per category' },
                    { slug: 'mbna-rewards-platinum-plus-mastercard', note: 'no annual fee, 2x in the same categories up to $10,000/yr each' },
                ],
            },
            {
                need: 'Balance transfers and low ongoing interest',
                cards: [
                    { slug: 'mbna-true-line-mastercard', note: 'no annual fee, low purchase rate and frequent 0% balance-transfer intro offers' },
                    { slug: 'mbna-true-line-gold-mastercard', note: 'low ongoing purchase rate for balances carried longer term' },
                ],
            },
            {
                need: 'Amazon.ca and simple cash back',
                cards: [
                    { slug: 'amazon-ca-rewards-mastercard', note: 'no annual fee, 2.5% back at Amazon.ca and Whole Foods (and foreign currency) with Prime' },
                    { slug: 'mbna-smart-cash-platinum-plus-mastercard', note: 'no annual fee, 2% on gas and groceries up to $500/month combined' },
                ],
            },
        ],
        faqs: [
            cardsEarning(/mbna rewards/i, 'Which MBNA cards earn MBNA Rewards points?', 'MBNA Rewards points are earned on the'),
            () => ({
                question: 'Are MBNA credit cards available in Quebec?',
                answer: 'Most MBNA personal Mastercards are available across Canada, though promotional balance-transfer offers and terms can differ for Quebec residents (and some cobrands like the Amazon.ca Rewards Mastercard have historically excluded Quebec). Always check provincial availability on MBNA’s application page.',
            }),
        ],
    },
    tangerine: {
        lineup: [
            'Tangerine’s lineup has two tracks. The **Money-Back** Mastercards list a **$0 annual fee** and let you choose **two 2% cash-back categories** from everyday spending buckets, unlocking a **third 2% category** when you deposit cash back into a Tangerine Savings account. The **Rewards World Elite Mastercard** is a paid Scene+ card with chosen Accelerator Categories, lounge passes, and Shell fuel value.',
        ],
        picks: [
            {
                need: 'Pick-your-own 2% cash back with no income requirement',
                cards: [
                    { slug: 'tangerine-money-back-credit-card', note: 'no annual fee, 2% in 2 chosen categories (3 with Tangerine Savings), 0.5% elsewhere' },
                ],
            },
            {
                need: 'Same 2% categories plus rental car and mobile insurance',
                cards: [
                    { slug: 'tangerine-money-back-world-mastercard', note: 'no annual fee, adds rental car collision, mobile device insurance and Mastercard Travel Pass membership ($60k+ income)' },
                ],
            },
            {
                need: 'Scene+ points with chosen accelerator categories',
                cards: [
                    { slug: 'tangerine-rewards-world-elite-mastercard', note: 'Scene+ points, three Accelerator Categories, lounge passes and Shell fuel value' },
                ],
            },
        ],
        faqs: [
            () => ({
                question: 'What is the difference between the Tangerine Money-Back and Tangerine World Mastercard?',
                answer: 'Both have a $0 annual fee and the exact same 2% chosen-category cash-back structure (0.5% on other purchases). The [Tangerine Money-Back World Mastercard](/card/tangerine-money-back-world-mastercard/) requires higher personal or household income ($60,000 personal / $100,000 household) and adds rental car insurance, mobile device insurance and paid Mastercard Travel Pass airport lounge access.',
            }),
            () => ({
                question: 'How do I get the third 2% category on a Tangerine card?',
                answer: 'Open a free Tangerine Savings account and set your monthly credit card cash back to deposit automatically into that savings account instead of as a statement credit. That unlocks a third 2% category at no extra fee.',
            }),
        ],
    },
    'simplii-financial': {
        lineup: [
            'Simplii Financial (CIBC’s no-fee digital banking arm) offers one credit card: the **$0 annual fee Simplii Financial Cash Back Visa**. It stands out among no-fee Canadian cards for its **4% cash back on restaurants, bars and coffee shops** (up to $5,000/yr), paired with 1.5% on gas, groceries, drugstores and pre-authorized payments (up to $15,000/yr combined) and 0.5% everywhere else.',
        ],
        picks: [
            {
                need: 'No-fee dining and everyday cash back',
                cards: [
                    { slug: 'simplii-financial-cash-back-visa', note: 'no annual fee, 4% on restaurants, bars and coffee shops (up to $5,000/yr), 1.5% on groceries, gas, drugstores and bills' },
                ],
            },
        ],
        faqs: [
            () => ({
                question: 'Do I need a Simplii bank account to get the Simplii Financial Cash Back Visa?',
                answer: 'Yes. You must hold an eligible Simplii Financial banking product (such as a No Fee Chequing Account) to apply for the [Simplii Financial Cash Back Visa](/card/simplii-financial-cash-back-visa/), and Simplii Financial is not currently available to Quebec residents.',
            }),
        ],
    },
    'pc-financial': {
        lineup: [
            'President’s Choice Financial issues three **$0 annual fee Mastercards** that earn **PC Optimum points** (10,000 points = $10 in free groceries or pharmacy items at Loblaw-banner stores and Shoppers Drug Mart). Higher tiers (**World** and **World Elite**) require higher income but raise your earn rate at PC grocery stores and Shoppers Drug Mart without adding an annual fee — and all three work at Costco Canada at the base 1% (10 points/$1) rate.',
        ],
        picks: [
            {
                need: 'Loblaws, No Frills, Real Canadian Superstore and Shoppers regulars ($80k+ income)',
                cards: [
                    { slug: 'pc-world-elite-mastercard', note: 'no annual fee, 30 pts/$1 (3%) at PC grocery stores, 45 pts/$1 (4.5%) at Shoppers Drug Mart, 10 pts/$1 elsewhere' },
                ],
            },
            {
                need: 'Mid-tier PC Optimum earn ($50k–$60k+ income)',
                cards: [
                    { slug: 'pc-world-mastercard', note: 'no annual fee, 20 pts/$1 (2%) at PC grocery stores, 35 pts/$1 (3.5%) at Shoppers Drug Mart' },
                ],
            },
            {
                need: 'Starter PC Optimum card with no high income hurdle',
                cards: [
                    { slug: 'pc-mastercard', note: 'no annual fee, 25 pts/$1 (2.5%) at Shoppers Drug Mart, 10 pts/$1 (1%) everywhere else' },
                ],
            },
        ],
        faqs: [
            () => ({
                question: 'How much are PC Optimum points worth?',
                answer: 'PC Optimum points have a fixed redemption value of **0.1 cents per point** (10,000 points = $10 CAD) at Loblaws, No Frills, Real Canadian Superstore, Independent, Shoppers Drug Mart and Esso. That means 30 points per $1 equals 3% back and 45 points per $1 equals 4.5% back. See our [PC Optimum guide](/guides/pc-optimum-explained/) and [points value calculator](/tools/points-value-calculator/).',
            }),
            () => ({
                question: 'Does the PC Financial Mastercard have an annual fee or minimum spend?',
                answer: 'All three PC Financial Mastercards list a $0 annual fee. The World and World Elite tiers carry higher income requirements (and periodic annual spend thresholds to retain World Elite status — confirm current terms on pcfinancial.ca).',
            }),
        ],
    },
    'capital-one': {
        lineup: [
            'Capital One Canada’s cards split into **Quicksilver** cash-back Mastercards with no foreign-transaction fees, **Smart Rewards** for people who want points for paying down the balance, and **Guaranteed** cards for building or rebuilding credit. World and World Elite Quicksilver versions share a similar earn story with different income rules.',
        ],
        picks: [
            {
                need: 'No-fee cash back with no FX fees',
                cards: [
                    { slug: 'capital-one-quicksilver-world-elite-mastercard', note: 'no annual fee, higher grocery and gas cash back, World Elite income rules' },
                    { slug: 'capital-one-quicksilver-world-mastercard', note: 'same core cash-back mix with lower World-tier income requirements' },
                ],
            },
            {
                need: 'Rewards for paying the balance',
                cards: [{ slug: 'capital-one-smart-rewards-mastercard', note: 'no annual fee, points earned when you make payments toward the balance' }],
            },
            {
                need: 'Building or rebuilding credit',
                cards: [
                    { slug: 'capital-one-guaranteed-mastercard', note: 'guaranteed approval if you meet Capital One’s basic conditions' },
                    { slug: 'capital-one-guaranteed-secured-mastercard', note: 'secured version that requires refundable security funds' },
                ],
            },
        ],
        faqs: [
            () => ({
                question: 'Do Capital One Quicksilver cards charge foreign-transaction fees?',
                answer: 'Capital One currently advertises 0% foreign-transaction fees on the Quicksilver World and World Elite Mastercards. Confirm the live product page before a trip.',
            }),
            () => ({
                question: 'What is the difference between Capital One Guaranteed and Guaranteed Secured?',
                answer: 'Both are credit-building Mastercards. Guaranteed Secured requires refundable security funds. Guaranteed may or may not require security funds depending on your profile. Confirm current approval conditions on Capital One’s site.',
            }),
        ],
    },
    'neo-financial': {
        lineup: [
            'Neo Financial issues everyday **cash-back Mastercards** with selectable earn styles, plus airline cobrands: **United MileagePlus** and **Cathay Pacific Asia Miles**. Several Neo cards also offer a secured credit option for people building a Canadian file.',
        ],
        picks: [
            {
                need: 'Everyday cash back',
                cards: [
                    { slug: 'neo-world-elite-mastercard', note: 'flagship cash-back card with selectable Gas & Grocery, Shop & Dine, or Everywhere styles' },
                    { slug: 'neo-world-mastercard', note: 'no annual fee World Mastercard with the same selectable cash-back styles at lower rates' },
                    { slug: 'neo-mastercard', note: 'entry card with partner cash-back offers and a secured option' },
                ],
            },
            {
                need: 'Airline miles',
                cards: [
                    { slug: 'united-mileageplus-neo-world-elite-mastercard', note: 'United MileagePlus miles, free first checked bag and Group 2 boarding on eligible United flights' },
                    { slug: 'cathay-world-elite-mastercard-powered-by-neo', note: 'Asia Miles with extra earn on Cathay Pacific and foreign-currency purchases' },
                ],
            },
        ],
        faqs: [
            () => ({
                question: 'Can I get a Neo card with limited credit history?',
                answer: 'Several Neo cards offer a secured credit-limit option backed by refundable security funds. The entry Neo Mastercard is also marketed for applicants with any credit history or income. Confirm current options in the Neo app or on Neo’s site.',
            }),
            cardsEarning(/mileageplus/i, 'Which Neo card earns United MileagePlus miles?', 'United MileagePlus miles are earned on the'),
            cardsEarning(/asia miles/i, 'Which Neo card earns Asia Miles?', 'Asia Miles are earned on the'),
        ],
    },
    wealthsimple: {
        lineup: [
            'Wealthsimple currently lists **Visa Infinite cash-back cards** rather than a points program. The **1% card is an invite-only beta**. **Visa Infinite +** and **Visa Infinite Privilege** currently use a waitlist. Privilege adds lounge passes and stronger travel insurance on top of the Infinite + cash-back card.',
        ],
        picks: [
            {
                need: 'Invite-only beta cash back',
                cards: [{ slug: 'wealthsimple-visa-infinite-1-credit-card-beta', note: 'invite-only beta, no annual fee, 1% cash back on CAD purchases' }],
            },
            {
                need: 'Flat cash back with a waitlist',
                cards: [
                    { slug: 'wealthsimple-visa-infinite-plus-credit-card', note: 'waitlist card, unlimited 2% cash back on CAD purchases and 0% FX fees' },
                    { slug: 'wealthsimple-visa-infinite-privilege-credit-card', note: 'waitlist Privilege card with lounge passes and stronger travel coverage' },
                ],
            },
        ],
        faqs: [
            () => ({
                question: 'Can anyone apply for a Wealthsimple credit card right now?',
                answer: 'Not through a normal public application. The Visa Infinite 1% card is an invite-only beta with no public waitlist. Visa Infinite + and Visa Infinite Privilege currently use a waitlist. Confirm access on Wealthsimple’s site.',
            }),
            () => ({
                question: 'What is the difference between Wealthsimple Visa Infinite + and Privilege?',
                answer: 'Both currently earn cash back on Canadian-dollar purchases and waive foreign-transaction fees. Privilege adds Visa Infinite Privilege extras such as complimentary lounge passes, car-rental insurance, and higher travel coverage. Confirm live benefits on Wealthsimple’s card page.',
            }),
        ],
    },
};

export function getIssuerGuide(slug: IssuerHubSlug): IssuerGuide | null {
    return ISSUER_GUIDES[slug] ?? null;
}

export function isIndexableIssuer(slug: IssuerHubSlug): boolean {
    return slug in ISSUER_GUIDES;
}
