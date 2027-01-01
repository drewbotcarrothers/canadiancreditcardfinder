import type { CreditCard } from './types';
import { statedForeignTransactionFee } from './cardIndex';
import { cardNetwork, offerDollarValue, welcomeOfferText } from './networkAndOffers';
import { estimateWelcomeFeeMath } from './reviewMath';
import {
    calculateCardValue,
    defaultSpendCalcInputs,
    effectiveFxFeePercent,
    hasFirstYearFeeWaiver,
    minPersonalIncomeForCard,
    SPEND_PRESETS,
    type CalculatedCardResult,
} from './spendCalculator';
import { formatCurrency } from './utils';

export type ComparisonCategory =
    | 'Rewards & Points'
    | 'Cash Back'
    | 'No-Fee & Everyday'
    | 'Travel & Airline'
    | 'Premium & Lounges'
    | 'Low Interest & Students';

export interface CuratedMatchup {
    /** Clean URL slug under /compare/<slug>/. */
    slug: string;
    cardA: string;
    cardB: string;
    shortA: string;
    shortB: string;
    category: ComparisonCategory;
    /** One-sentence framing of the core decision between the two cards. */
    angle: string;
    chooseA: string[];
    chooseB: string[];
}

export const COMPARISON_CATEGORIES: readonly ComparisonCategory[] = [
    'Rewards & Points',
    'Cash Back',
    'No-Fee & Everyday',
    'Travel & Airline',
    'Premium & Lounges',
    'Low Interest & Students',
];

/**
 * Curated high-intent Canadian head-to-head credit card comparisons.
 * Note: Amex Cobalt vs Amex Gold Rewards already has a dedicated long-form guide at
 * /guides/amex-cobalt-vs-gold-rewards/, so it is intentionally omitted here to avoid cannibalization.
 */
export const CURATED_MATCHUPS: readonly CuratedMatchup[] = [
    // --- Rewards & Points ---
    {
        slug: 'amex-cobalt-vs-scotiabank-gold-amex',
        cardA: 'american-express-cobalt-card',
        cardB: 'scotiabank-gold-american-express-card',
        shortA: 'Amex Cobalt',
        shortB: 'Scotiabank Gold Amex',
        category: 'Rewards & Points',
        angle: 'Two of Canada’s top 5x food-and-grocery American Express cards: transferable Aeroplan/airline points versus 0% FX fees, 6x at Sobeys/FreshCo, and a lower annual fee.',
        chooseA: [
            'You transfer Membership Rewards 1:1 to Aeroplan or airline partners for flights worth more than 1¢/point.',
            'You want a monthly fee structure you can cancel anytime without losing an entire annual fee upfront.',
            'Your biggest spend is dining and stand-alone groceries in Canada (up to $2,500/month).',
        ],
        chooseB: [
            'You travel abroad or shop in foreign currencies and want 0% foreign transaction fees (saving 2.5%).',
            'You shop at Sobeys, Safeway, FreshCo or Foodland (6x Scene+) and prefer simple 1¢/point redemptions.',
            'You want a lower annual fee ($120 vs $191.88/yr) plus trip cancellation and interruption insurance.',
        ],
    },
    {
        slug: 'amex-cobalt-vs-mbna-rewards-world-elite',
        cardA: 'american-express-cobalt-card',
        cardB: 'mbna-rewards-world-elite-mastercard',
        shortA: 'Amex Cobalt',
        shortB: 'MBNA Rewards World Elite',
        category: 'Rewards & Points',
        angle: 'Transferable Amex 5x Membership Rewards versus a 5x Mastercard that works at Loblaws, No Frills, and Costco (1x) and covers recurring household bills.',
        chooseA: [
            'You transfer Membership Rewards to Aeroplan or airline partners rather than redeeming at fixed 1¢ floors.',
            'You do not meet the $80,000 personal / $150,000 household World Elite income threshold.',
            'Your primary grocers and restaurants already accept American Express.',
        ],
        chooseB: [
            'You shop at Loblaws, No Frills, Superstore or Walmart Supercentre where Mastercard works reliably.',
            'You have high monthly household utilities, memberships, and bills that earn 5x on MBNA.',
            'You want a lower annual fee ($120) and a $50,000/yr cap per bonus category instead of $2,500/mo.',
        ],
    },
    {
        slug: 'amex-cobalt-vs-national-bank-world-elite',
        cardA: 'american-express-cobalt-card',
        cardB: 'national-bank-world-elite-mastercard',
        shortA: 'Amex Cobalt',
        shortB: 'National Bank World Elite',
        category: 'Rewards & Points',
        angle: 'Both earn 5x on groceries and dining up to $2,500/month — Cobalt wins on transferable points, while National Bank wins on Mastercard acceptance, 60-day travel medical, and travel-fee refunds.',
        chooseA: [
            'You want transferable Membership Rewards points (Aeroplan, Avios, Flying Blue, Bonvoy).',
            'You do not meet World Elite income requirements ($80k personal / $150k household).',
            'You prefer paying a monthly fee without committing to a full annual travel-credit cycle.',
        ],
        chooseB: [
            'You need Mastercard acceptance at Loblaws, No Frills, and Costco (1x base).',
            'You travel for longer trips and value up to 60 days of emergency medical insurance plus annual travel-fee refunds.',
            'You want a lower annual fee ($150) than Cobalt’s annualized $191.88.',
        ],
    },
    {
        slug: 'mbna-rewards-world-elite-vs-national-bank-world-elite',
        cardA: 'mbna-rewards-world-elite-mastercard',
        cardB: 'national-bank-world-elite-mastercard',
        shortA: 'MBNA Rewards World Elite',
        shortB: 'National Bank World Elite',
        category: 'Rewards & Points',
        angle: 'Two 5x grocery-and-dining World Elite Mastercards: MBNA’s massive $50k category caps and 5x household bills versus National Bank’s travel-fee refunds and stronger travel insurance.',
        chooseA: [
            'You spend more than $2,500/month total or have large household utility and membership bills to put at 5x.',
            'You want a lower annual fee ($120 vs $150) and the 10% annual birthday points bonus.',
            'You redeem points for e-gift cards or travel without needing airline fee reimbursements.',
        ],
        chooseB: [
            'You will reliably use up to $150/year in travel-fee refunds (baggage, seat selection, parking, lounges).',
            'You want National Bank’s comprehensive travel insurance including longer emergency medical coverage.',
            'You prefer a single Mastercard built for both everyday food spend and trips.',
        ],
    },
    {
        slug: 'bmo-eclipse-visa-infinite-vs-rbc-ion-plus-visa',
        cardA: 'bmo-eclipse-visa-infinite-card',
        cardB: 'rbc-ion-plus-visa',
        shortA: 'BMO Eclipse Visa Infinite',
        shortB: 'RBC ION+ Visa',
        category: 'Rewards & Points',
        angle: 'Everyday points earners on Visa: BMO’s 5x rate and $50 lifestyle credit versus RBC ION+’s low $48 annual fee, no $60k income hurdle, and Avion transfer upside.',
        chooseA: [
            'You meet the $60k/$100k Visa Infinite income requirement and will use the $50 annual lifestyle credit.',
            'Your annual grocery, dining, and gas spend fits comfortably inside BMO’s $6,000/yr per-category caps.',
            'You want Visa Infinite travel perks and mobile device insurance.',
        ],
        chooseB: [
            'You want a much lower $48/year fee with no Visa Infinite income requirement.',
            'You already hold (or plan to add) an RBC Avion Visa Infinite card so ION+ points convert at higher flight-chart rates.',
            'Your food and transit spend exceeds $6,000/year per category and you want uncapped 3x earning.',
        ],
    },
    {
        slug: 'rbc-avion-visa-infinite-vs-td-first-class-travel-visa-infinite',
        cardA: 'rbc-avion-visa-infinite',
        cardB: 'td-first-class-travel-visa-infinite-card',
        shortA: 'RBC Avion Visa Infinite',
        shortB: 'TD First Class Travel VI',
        category: 'Rewards & Points',
        angle: 'Two flagship Big-Bank flexible travel Visas: RBC Avion’s airline transfer partners and fixed flight chart versus TD’s higher everyday grocery/dining multipliers and Expedia For TD credit.',
        chooseA: [
            'You want to transfer points to British Airways Avios, WestJet, or American Airlines, or use Avion’s fixed flight chart.',
            'You spend evenly across non-bonus categories (flat 1x base worth 1¢+ on flights).',
            'You already bank with RBC or pair it with an RBC ION+ Visa.',
        ],
        chooseB: [
            'You spend heavily on groceries, dining, and recurring bills (6x/4x TD Rewards = 3%/2% on Expedia For TD).',
            'You book hotels or flights through Expedia For TD and can use the annual $100 TD Travel Credit.',
            'You want a stronger everyday earn rate without holding a second card.',
        ],
    },
    {
        slug: 'rbc-avion-visa-infinite-vs-cibc-aventura-visa-infinite',
        cardA: 'rbc-avion-visa-infinite',
        cardB: 'cibc-aventura-visa-infinite-card',
        shortA: 'RBC Avion Visa Infinite',
        shortB: 'CIBC Aventura Visa Infinite',
        category: 'Rewards & Points',
        angle: 'RBC Avion’s transfer partners and lower $120 fee versus CIBC Aventura’s 1.5x groceries/gas/drugstores, 4 airport lounge passes, and NEXUS credit.',
        chooseA: [
            'You transfer points to airline partners (Avios, AAdvantage, WestJet) for maximum flight value.',
            'You want a lower $120 annual fee and pair with an RBC ION+ for everyday multipliers.',
            'You prefer RBC’s banking ecosystem.',
        ],
        chooseB: [
            'You want 4 complimentary airport lounge visits per year plus a NEXUS fee rebate built into a mid-tier Visa.',
            'You want 1.5x everyday multipliers on groceries, gas, and drugstores on a single card.',
            'You can take advantage of a first-year annual fee rebate.',
        ],
    },
    {
        slug: 'amex-cobalt-vs-td-first-class-travel-visa-infinite',
        cardA: 'american-express-cobalt-card',
        cardB: 'td-first-class-travel-visa-infinite-card',
        shortA: 'Amex Cobalt',
        shortB: 'TD First Class Travel VI',
        category: 'Rewards & Points',
        angle: 'Canada’s top food-spending Amex (5x MR) versus TD’s flexible Visa Infinite (6x groceries/dining on Expedia For TD, plus trip cancellation insurance).',
        chooseA: [
            'You redeem Membership Rewards via Aeroplan or airline transfers for higher cents-per-point value.',
            'Your dining and stand-alone grocery spend is high enough to clear the $191.88 annual cost.',
            'You do not qualify for Visa Infinite ($60k personal / $100k household).',
        ],
        chooseB: [
            'You need Visa acceptance at Loblaws, No Frills, and merchants that decline Amex.',
            'You want full trip cancellation/interruption insurance and an annual Expedia For TD travel credit.',
            'You prefer a lower $139 annual fee (often rebated in year one).',
        ],
    },
    {
        slug: 'amex-cobalt-vs-rbc-ion-plus-visa',
        cardA: 'american-express-cobalt-card',
        cardB: 'rbc-ion-plus-visa',
        shortA: 'Amex Cobalt',
        shortB: 'RBC ION+ Visa',
        category: 'Rewards & Points',
        angle: 'High-powered 5x Membership Rewards at $191.88/yr versus RBC’s budget-friendly $48/yr 3x Visa.',
        chooseA: [
            'You spend enough on dining and groceries ($600+/mo) for 5x Membership Rewards to outpace the extra $144/yr fee.',
            'You want Aeroplan transferability directly from one card without holding a second RBC Avion card.',
            'You value Cobalt’s travel medical and mobile device insurance.',
        ],
        chooseB: [
            'You want a low $48/yr fee ($4/mo) with broad Visa acceptance everywhere including Loblaws and No Frills.',
            'You already carry an RBC Avion Visa Infinite to unlock higher Avion flight redemptions.',
            'Your monthly food budget is modest and a ~$192 fee would eat too much of your rewards.',
        ],
    },
    {
        slug: 'scotiabank-gold-amex-vs-mbna-rewards-world-elite',
        cardA: 'scotiabank-gold-american-express-card',
        cardB: 'mbna-rewards-world-elite-mastercard',
        shortA: 'Scotiabank Gold Amex',
        shortB: 'MBNA Rewards World Elite',
        category: 'Rewards & Points',
        angle: 'Both cost $120/yr and earn 5x on groceries and dining — Scotiabank Gold adds 0% FX fees and 6x Sobeys, while MBNA adds Mastercard acceptance and 5x on recurring bills.',
        chooseA: [
            'You travel abroad or pay in USD/EUR and want 0% foreign transaction fees.',
            'You shop at Sobeys, Safeway, FreshCo or Foodland (6x Scene+) and want flat 1¢ redemptions on travel/groceries.',
            'You want travel medical and trip cancellation insurance without needing $80k World Elite income.',
        ],
        chooseB: [
            'You shop at Loblaws, No Frills, or Costco (1x) where Amex is declined.',
            'You have large monthly utility, internet, and membership bills that earn 5x on MBNA.',
            'You meet World Elite income ($80k personal / $150k household) and want a 10% birthday bonus.',
        ],
    },
    {
        slug: 'bmo-eclipse-visa-infinite-vs-amex-cobalt',
        cardA: 'bmo-eclipse-visa-infinite-card',
        cardB: 'american-express-cobalt-card',
        shortA: 'BMO Eclipse Visa Infinite',
        shortB: 'Amex Cobalt',
        category: 'Rewards & Points',
        angle: 'Both advertise 5x on groceries and dining, but BMO Rewards points are worth 0.67¢ on travel (3.33% effective) versus Amex Membership Rewards at 1¢+ (5%+ effective).',
        chooseA: [
            'You need Visa acceptance at Loblaws/No Frills and will use BMO’s $50 annual lifestyle credit to cut the effective fee to $70.',
            'You spend heavily on gas and transit (5x BMO vs 2x Cobalt).',
            'You already bank with BMO and want one straightforward Visa.',
        ],
        chooseB: [
            'You want true 5%+ effective return on groceries and restaurants (up to $30,000/yr vs BMO’s $6,000/yr caps).',
            'You transfer points to Aeroplan or airline partners for outsized travel value.',
            'You want higher value per point (1¢ floor vs 0.67¢ on BMO Rewards).',
        ],
    },
    {
        slug: 'rbc-ion-visa-vs-rbc-ion-plus-visa',
        cardA: 'rbc-ion-visa',
        cardB: 'rbc-ion-plus-visa',
        shortA: 'RBC ION Visa',
        shortB: 'RBC ION+ Visa',
        category: 'Rewards & Points',
        angle: 'Free 1.5x everyday Avion earning versus $48/year for double the multiplier (3x) plus dining and food delivery.',
        chooseA: [
            'You want a $0 annual fee starter or student card with no ongoing fee math.',
            'Your combined monthly grocery, dining, gas, and streaming spend is under ~$270/month.',
            'You rarely dine out or order food delivery.',
        ],
        chooseB: [
            'You spend more than ~$270/month on groceries, dining, gas, rides, and streaming (where 3x clears the $48 fee).',
            'You eat out regularly — ION+ adds 3x dining/delivery, which the base ION Visa drops to 1x.',
            'You pair with RBC Avion Visa Infinite to multiply those 3x points on flight redemptions.',
        ],
    },
    {
        slug: 'desjardins-odyssey-world-elite-vs-national-bank-world-elite',
        cardA: 'desjardins-odyssey-world-elite-mastercard',
        cardB: 'national-bank-world-elite-mastercard',
        shortA: 'Desjardins Odyssey World Elite',
        shortB: 'National Bank World Elite',
        category: 'Rewards & Points',
        angle: 'Quebec’s two powerhouse 60-day travel-insurance World Elite Mastercards: Desjardins’ 8 Odyssey Lounge visits and simple BONUSDOLLARS versus National Bank’s 5x food earn and $150 travel refunds.',
        chooseA: [
            'You fly out of Montréal-Trudeau (YUL) and want 8 free visits per year to the Desjardins Odyssey Lounge.',
            'You prefer straightforward 1 BONUSDOLLAR = $1 redemptions with a lower $130 annual fee.',
            'You already bank with Desjardins.',
        ],
        chooseB: [
            'You spend heavily on groceries and restaurants (5x À la carte vs 3% BONUSDOLLARS).',
            'You will use up to $150/year in travel-fee reimbursements (effectively offsetting the $150 annual fee).',
            'You live outside Quebec and want broad online application access.',
        ],
    },

    // --- Cash Back ---
    {
        slug: 'scotia-momentum-visa-infinite-vs-cibc-dividend-visa-infinite',
        cardA: 'scotia-momentum-visa-infinite-plus-card',
        cardB: 'cibc-dividend-visa-infinite-card',
        shortA: 'Scotia Momentum Visa Infinite +',
        shortB: 'CIBC Dividend Visa Infinite',
        category: 'Cash Back',
        angle: 'Canada’s two top 4% grocery cash-back Visa Infinites: Scotiabank’s 4% on recurring bills versus CIBC’s 4% on gas/EV charging and flexible on-demand cash-back redemption.',
        chooseA: [
            'You have large recurring pre-authorized bills (phone, internet, streaming, insurance, gym) that earn 4% instead of CIBC’s 2%.',
            'You want mobile device insurance and trip cancellation/interruption coverage included.',
            'You don’t mind cash back paying out once a year in November.',
        ],
        chooseB: [
            'You drive regularly and want 4% on gas & EV charging (plus Journie gas discounts) alongside 4% groceries.',
            'You eat out often (2% dining vs 1% dine-in on Momentum) and want to redeem cash back anytime from $25.',
            'You already bank with CIBC.',
        ],
    },
    {
        slug: 'td-cash-back-visa-infinite-vs-cibc-dividend-visa-infinite',
        cardA: 'td-cash-back-visa-infinite-card',
        cardB: 'cibc-dividend-visa-infinite-card',
        shortA: 'TD Cash Back Visa Infinite',
        shortB: 'CIBC Dividend Visa Infinite',
        category: 'Cash Back',
        angle: 'TD’s 3% across groceries, gas, transit & recurring bills + Deluxe TD Auto Club roadside assistance versus CIBC’s higher 4% on groceries and gas at a lower $120 fee.',
        chooseA: [
            'You want free Deluxe TD Auto Club roadside assistance (often worth $80–$120/yr on its own) and 3% on recurring bills.',
            'You hold a TD All-Inclusive Chequing Account that waives the $139 annual fee.',
            'Your grocery, gas, and bill spend exceeds $20k/yr combined (TD gives $15k caps per category).',
        ],
        chooseB: [
            'You pay the annual fee out of pocket ($120 vs $139) and want the higher 4% earn rate on groceries and gas/EV.',
            'You dine out regularly (2% dining vs 1% on TD).',
            'You want Journie Rewards fuel savings on top of 4% gas cash back.',
        ],
    },
    {
        slug: 'scotia-momentum-visa-infinite-vs-td-cash-back-visa-infinite',
        cardA: 'scotia-momentum-visa-infinite-plus-card',
        cardB: 'td-cash-back-visa-infinite-card',
        shortA: 'Scotia Momentum Visa Infinite +',
        shortB: 'TD Cash Back Visa Infinite',
        category: 'Cash Back',
        angle: '4% on groceries and recurring bills for $120/yr versus 3% on groceries, gas, and recurring bills plus free roadside assistance for $139/yr.',
        chooseA: [
            'Groceries and recurring bills are your biggest expenses — 4% beats 3% across up to $25,000/yr at a lower $120 fee.',
            'You want mobile device insurance and trip cancellation coverage.',
            'You can qualify for a Scotiabank Ultimate Package annual fee waiver.',
        ],
        chooseB: [
            'You want built-in roadside assistance (Deluxe TD Auto Club) and 3% on gas (vs 2% on Momentum).',
            'You already have a TD All-Inclusive account waiving the $139 fee.',
            'You want to redeem cash back on demand rather than waiting until November.',
        ],
    },
    {
        slug: 'simplycash-preferred-vs-scotia-momentum-visa-infinite',
        cardA: 'simplycash-preferred-card-from-american-express',
        cardB: 'scotia-momentum-visa-infinite-plus-card',
        shortA: 'Amex SimplyCash Preferred',
        shortB: 'Scotia Momentum Visa Infinite +',
        category: 'Cash Back',
        angle: 'Both cost ~$120/yr and pay 4% on groceries — Amex SimplyCash Preferred gives an unbeatable 2% flat base rate and no income minimum, while Scotia Momentum gives Visa acceptance and 4% on recurring bills.',
        chooseA: [
            'You have high general / non-category spending (2% flat everywhere doubles Momentum’s 1% base rate).',
            'You spend heavily on gas (4% vs 2%) or do not meet the $60k Visa Infinite income requirement.',
            'Your regular grocery stores accept American Express.',
        ],
        chooseB: [
            'You shop at Loblaws, No Frills, or Superstore where Amex is not accepted.',
            'You pay large recurring bills (4% on Momentum vs 2% on SimplyCash Preferred).',
            'You want stronger travel medical and trip cancellation insurance.',
        ],
    },
    {
        slug: 'simplycash-preferred-vs-rogers-red-world-elite',
        cardA: 'simplycash-preferred-card-from-american-express',
        cardB: 'rogers-red-world-elite-mastercard',
        shortA: 'Amex SimplyCash Preferred',
        shortB: 'Rogers Red World Elite',
        category: 'Cash Back',
        angle: 'Canada’s top 2% flat-rate cash-back battle: Amex’s 4% grocery/gas boost for $119.88/yr versus Rogers’ $0-fee 2% Mastercard (for Rogers/Fido/Shaw customers) that works at Costco.',
        chooseA: [
            'You are NOT a Rogers, Fido, Shaw or Comwave customer (Rogers drops to 1.5% flat without an eligible service).',
            'You spend $500+/month at stand-alone groceries and gas stations that take Amex, covering the $119.88 fee via 4%.',
            'You do not meet the $80k personal / $150k household World Elite income tier.',
        ],
        chooseB: [
            'You have a Rogers, Fido, Shaw or Comwave service — getting 2% flat (3% effective toward Rogers bills) for $0 annual fee.',
            'You shop at Costco, Loblaws, or No Frills where Mastercard works everywhere.',
            'You spend in U.S. dollars (3% USD earn offsets the 2.5% FX fee).',
        ],
    },
    {
        slug: 'scotia-momentum-visa-infinite-vs-bmo-cashback-world-elite',
        cardA: 'scotia-momentum-visa-infinite-plus-card',
        cardB: 'bmo-cashback-world-elite-mastercard',
        shortA: 'Scotia Momentum Visa Infinite +',
        shortB: 'BMO CashBack World Elite',
        category: 'Cash Back',
        angle: '4% groceries & recurring bills with a generous $25k cap versus BMO’s headline 5% groceries capped tightly at $500/month plus roadside assistance.',
        chooseA: [
            'Your household spends well over $500/month on groceries or has large recurring bills (4% up to $25k/yr vs BMO’s 2% capped at $500/mo).',
            'You want a lower $120 fee and lower $60k Visa Infinite income requirement.',
            'You value mobile device insurance and trip cancellation coverage.',
        ],
        chooseB: [
            'Your grocery bill is around $500/month or less (maximizing 5%) and you also commute by transit (4%) or drive (3%).',
            'You want Mastercard acceptance at Costco (1%) and built-in BMO Roadside Assistance.',
            'You want on-demand cash-back redemption starting at $1.',
        ],
    },
    {
        slug: 'cibc-dividend-visa-infinite-vs-bmo-cashback-world-elite',
        cardA: 'cibc-dividend-visa-infinite-card',
        cardB: 'bmo-cashback-world-elite-mastercard',
        shortA: 'CIBC Dividend Visa Infinite',
        shortB: 'BMO CashBack World Elite',
        category: 'Cash Back',
        angle: 'High-cap 4% groceries & gas on Visa ($120 fee) versus tight-cap 5% groceries & 4% transit on Mastercard ($139 fee + roadside assistance).',
        chooseA: [
            'Your monthly grocery spend exceeds $500/month — CIBC’s $20,000/yr bonus cap beats BMO’s $500/month ($6,000/yr) grocery cap.',
            'You spend heavily on gas (4% vs 3%) and dining (2% vs 1%), and prefer a lower $120 fee.',
            'You qualify for Visa Infinite ($60k) rather than World Elite ($80k).',
        ],
        chooseB: [
            'You spend right around $500/month on groceries and rely on public transit (4%).',
            'You want Mastercard acceptance at Costco plus free roadside assistance.',
            'You want to redeem cash back for as little as $1 anytime.',
        ],
    },
    {
        slug: 'bmo-cashback-world-elite-vs-rbc-cash-back-preferred-world-elite',
        cardA: 'bmo-cashback-world-elite-mastercard',
        cardB: 'rbc-cash-back-preferred-world-elite-mastercard',
        shortA: 'BMO CashBack World Elite',
        shortB: 'RBC Cash Back Preferred WE',
        category: 'Cash Back',
        angle: 'Two World Elite cash-back Mastercards: BMO’s capped 5% groceries & roadside assistance versus RBC’s uncapped 3% across groceries, dining, gas, transit, and streaming.',
        chooseA: [
            'Your grocery spend stays near $500/month and you value free BMO Roadside Assistance and travel medical insurance.',
            'You have moderate recurring bills (2% on BMO vs 1% on RBC).',
            'You want a larger first-year welcome offer when available.',
        ],
        chooseB: [
            'You spend well over $500/month on groceries and restaurants — RBC’s uncapped 3% on groceries, dining, gas, transit & streaming has no monthly ceiling.',
            'You want a lower $120 annual fee ($19 less than BMO).',
            'You prefer simple uncapped category rates you never have to track.',
        ],
    },
    {
        slug: 'bmo-cashback-world-elite-vs-rogers-red-world-elite',
        cardA: 'bmo-cashback-world-elite-mastercard',
        cardB: 'rogers-red-world-elite-mastercard',
        shortA: 'BMO CashBack World Elite',
        shortB: 'Rogers Red World Elite',
        category: 'Cash Back',
        angle: 'Category-boosted World Elite Mastercard ($139/yr, 5% groceries up to $500/mo) versus $0-fee flat-rate powerhouse (2% with Rogers/Fido/Shaw, 1.5% without).',
        chooseA: [
            'You are not a Rogers/Fido/Shaw customer and your spend fits neatly inside BMO’s 5% grocery, 4% transit, and 3% gas caps.',
            'You will use BMO’s roadside assistance and higher welcome bonus.',
        ],
        chooseB: [
            'You want $0 annual fee forever and strong flat-rate cash back everywhere — especially at Costco and on general retail.',
            'You have a Rogers, Fido, Shaw or Comwave bill (unlocking 2% flat and 3% effective bill redemption).',
            'You make U.S. dollar purchases (3% USD cash back).',
        ],
    },
    {
        slug: 'simplycash-preferred-vs-amex-cobalt',
        cardA: 'simplycash-preferred-card-from-american-express',
        cardB: 'american-express-cobalt-card',
        shortA: 'Amex SimplyCash Preferred',
        shortB: 'Amex Cobalt',
        category: 'Cash Back',
        angle: 'Pure cash back (4% groceries & gas, 2% everything else for $119.88/yr) versus Membership Rewards (5x groceries & dining, 1x base for $191.88/yr).',
        chooseA: [
            'You want automatic cash back with zero points portals and a flat 2% rate on all non-category spending.',
            'You drive a lot (4% gas vs 2x on Cobalt) and want a lower ~$120 annual fee.',
            'You rarely transfer points to airlines.',
        ],
        chooseB: [
            'You spend heavily on restaurants, bars, cafés, and food delivery (5x vs 2% cash back).',
            'You transfer Membership Rewards to Aeroplan or airline partners for 1.5¢–2¢+ per point.',
            'You want emergency travel medical insurance included.',
        ],
    },
    {
        slug: 'cibc-dividend-visa-infinite-vs-cibc-dividend-platinum',
        cardA: 'cibc-dividend-visa-infinite-card',
        cardB: 'cibc-dividend-platinum-visa-card',
        shortA: 'CIBC Dividend Visa Infinite',
        shortB: 'CIBC Dividend Platinum',
        category: 'Cash Back',
        angle: 'Only $21 separates their annual fees ($120 vs $99), making Dividend Visa Infinite an easy upgrade if you meet the $60k income requirement.',
        chooseA: [
            'You meet the $60k personal / $100k household income requirement — spending just $175/month on groceries and gas earns back the extra $21 fee via 4% vs 3%.',
            'You want stronger travel medical, trip interruption, and mobile device insurance.',
        ],
        chooseB: [
            'You do not meet Visa Infinite income requirements ($15,000 household income minimum on Platinum).',
            'You still want 3% groceries/gas and 2% dining/transit/bills within CIBC.',
        ],
    },
    {
        slug: 'desjardins-cash-back-world-elite-vs-scotia-momentum-visa-infinite',
        cardA: 'desjardins-cash-back-world-elite-mastercard',
        cardB: 'scotia-momentum-visa-infinite-plus-card',
        shortA: 'Desjardins Cash Back WE',
        shortB: 'Scotia Momentum Visa Infinite +',
        category: 'Cash Back',
        angle: 'Two 4% grocery cash-back leaders: Desjardins’ lower $100 fee, Mastercard acceptance, and 3% dining versus Scotiabank’s higher $25k cap and 4% recurring bills.',
        chooseA: [
            'You want Mastercard acceptance (works at Costco at 1%), 3% dining, and a lower $100 annual fee.',
            'Your annual grocery spend is around $10,000 or less and you already bank with Desjardins.',
        ],
        chooseB: [
            'You spend heavily on recurring pre-authorized bills (4% on Momentum vs 1% on Desjardins).',
            'Your household grocery spend exceeds $10,000/yr (Momentum caps groceries + bills at $25,000/yr).',
            'You qualify for Visa Infinite ($60k) rather than World Elite ($80k).',
        ],
    },

    // --- No-Fee & Everyday ---
    {
        slug: 'rogers-red-world-elite-vs-tangerine-world-mastercard',
        cardA: 'rogers-red-world-elite-mastercard',
        cardB: 'tangerine-money-back-world-mastercard',
        shortA: 'Rogers Red World Elite',
        shortB: 'Tangerine World Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'Canada’s two most-debated $0-fee Mastercards: Rogers’ high flat rate everywhere (1.5%–2%) versus Tangerine’s customizable 2% categories (0.5% base) at a lower $60k income bar.',
        chooseA: [
            'You meet the $80k/$150k World Elite income tier — even without Rogers service, 1.5% flat beats Tangerine’s 0.5% base on mixed and Costco spend.',
            'You have a Rogers, Fido, Shaw or Comwave service (unlocking 2% everywhere and 3% effective toward Rogers bills).',
            'You shop in U.S. dollars (3% USD cash back) and want zero category management.',
        ],
        chooseB: [
            'Your income is between $60k and $80k (Tangerine World requires $60k personal / $100k household).',
            'Almost all of your spending sits in 2–3 Tangerine bonus categories and you aren’t a Rogers customer.',
            'You want monthly automatic cash-back deposits into a Tangerine Savings account.',
        ],
    },
    {
        slug: 'rogers-red-world-elite-vs-rogers-red-mastercard',
        cardA: 'rogers-red-world-elite-mastercard',
        cardB: 'rogers-red-mastercard',
        shortA: 'Rogers Red World Elite',
        shortB: 'Rogers Red Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'Both are $0 annual fee and pay 2% for Rogers/Fido/Shaw customers — World Elite adds 1.5% non-Rogers base, 3% USD earn, travel medical insurance, and DragonPass membership.',
        chooseA: [
            'You meet the $80,000 personal or $150,000 household income requirement — it is a strict free upgrade.',
            'You want travel medical, trip interruption, rental car insurance, and 3% USD earn for $0 fee.',
            'You might ever leave Rogers/Fido/Shaw (base rate stays 1.5% instead of dropping to 1%).',
        ],
        chooseB: [
            'You do not meet the $80k/$150k World Elite income threshold but still have an eligible Rogers/Fido/Shaw service for 2% cash back.',
            'You want a simple $0 Costco-compatible Mastercard right away.',
        ],
    },
    {
        slug: 'rogers-red-world-elite-vs-simplii-financial-cash-back-visa',
        cardA: 'rogers-red-world-elite-mastercard',
        cardB: 'simplii-financial-cash-back-visa',
        shortA: 'Rogers Red World Elite',
        shortB: 'Simplii Cash Back Visa',
        category: 'No-Fee & Everyday',
        angle: 'Two $0-fee fan favourites: Rogers’ all-around flat-rate Mastercard versus Simplii’s 4% dining Visa (great as a pair, too!).',
        chooseA: [
            'You want one all-purpose Mastercard that works at Costco and earns 1.5%–2% on everything else (vs 0.5% on Simplii).',
            'You want travel and rental car insurance included for $0 annual fee.',
            'You live in Quebec (Simplii Financial is unavailable in Quebec).',
        ],
        chooseB: [
            'Restaurants, bars, and coffee shops are your #1 expense (4% up to $5,000/yr for $0 fee).',
            'You do not meet the $80k World Elite income requirement and already bank with Simplii.',
            'You want a dedicated $0 dining Visa to pair alongside a Mastercard.',
        ],
    },
    {
        slug: 'rogers-red-world-elite-vs-cibc-costco-mastercard',
        cardA: 'rogers-red-world-elite-mastercard',
        cardB: 'cibc-costco-mastercard',
        shortA: 'Rogers Red World Elite',
        shortB: 'CIBC Costco Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'Which $0 Mastercard actually earns more at Costco Canada? Rogers wins inside the warehouse (1.5%–2% vs 1%), while CIBC Costco wins on restaurants (3%) and Costco gas (3%).',
        chooseA: [
            'Most of your Costco spending is inside the warehouse — Rogers earns 1.5% (or 2%–3% with Rogers/Fido/Shaw) vs just 1% on CIBC Costco.',
            'You want cash back redeemable anytime instead of a once-a-year Costco certificate.',
            'You want travel and rental car insurance included.',
        ],
        chooseB: [
            'You fill up regularly at Costco Gas (3%), dine out often (3%), and shop on Costco.ca (2%).',
            'You do not meet the $80k/$150k World Elite income requirement.',
            'You want your credit card to double as your Costco membership card.',
        ],
    },
    {
        slug: 'rogers-red-world-elite-vs-pc-world-elite',
        cardA: 'rogers-red-world-elite-mastercard',
        cardB: 'pc-world-elite-mastercard',
        shortA: 'Rogers Red World Elite',
        shortB: 'PC World Elite Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'Two $0 World Elite Mastercards: flexible 1.5%–2% cash back everywhere versus 3%–4.5% in PC Optimum points at Loblaws, No Frills, Superstore, and Shoppers Drug Mart.',
        chooseA: [
            'You want flexible cash back you can spend anywhere, with a higher everyday rate outside Loblaw stores (1.5%–2% vs 1%).',
            'You shop at Costco, Sobeys, Metro, or Walmart rather than Loblaw banners.',
            'You have a Rogers/Fido/Shaw service or spend in USD.',
        ],
        chooseB: [
            'You do most of your grocery shopping at Loblaws, No Frills, or Real Canadian Superstore (3%) and pharmacy runs at Shoppers Drug Mart (4.5%).',
            'You already stack PC Optimum app offers and redeem points easily on groceries.',
            'You want travel medical and rental car insurance with $0 fee.',
        ],
    },
    {
        slug: 'rogers-red-world-elite-vs-simplycash-amex',
        cardA: 'rogers-red-world-elite-mastercard',
        cardB: 'simplycash-card-from-american-express',
        shortA: 'Rogers Red World Elite',
        shortB: 'Amex SimplyCash ($0)',
        category: 'No-Fee & Everyday',
        angle: 'Two top $0 flat-rate cash-back cards: Rogers’ Mastercard acceptance and 1.5%–2% base versus Amex SimplyCash’s 2% groceries/gas and no income minimum.',
        chooseA: [
            'You meet the $80k/$150k World Elite income bar — 1.5%–2% flat on Mastercard works at Costco, Loblaws, and everywhere else.',
            'You want travel insurance and flexible cash-back redemptions anytime (instead of once a year in September).',
        ],
        chooseB: [
            'You do not meet World Elite income requirements and want 1.25% flat + 2% on stand-alone groceries and gas for $0.',
            'You want Amex Front Of The Line access and Amex Offers.',
        ],
    },
    {
        slug: 'tangerine-money-back-vs-tangerine-world-mastercard',
        cardA: 'tangerine-money-back-credit-card',
        cardB: 'tangerine-money-back-world-mastercard',
        shortA: 'Tangerine Money-Back',
        shortB: 'Tangerine World Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'Identical $0 annual fee and identical 2% chosen categories — the World Mastercard is a free perk upgrade if you earn $60,000+ personal or $100,000+ household.',
        chooseA: [
            'Your income is under $60,000 personal / $100,000 household — you get the exact same 2% cash-back earn rates.',
            'You are building credit or want the easier approval tier.',
        ],
        chooseB: [
            'You meet the $60k personal / $100k household income requirement — you get free rental car insurance, mobile device insurance, and Mastercard Travel Pass membership for the same $0 fee.',
        ],
    },
    {
        slug: 'tangerine-money-back-vs-simplii-financial-cash-back-visa',
        cardA: 'tangerine-money-back-credit-card',
        cardB: 'simplii-financial-cash-back-visa',
        shortA: 'Tangerine Money-Back',
        shortB: 'Simplii Cash Back Visa',
        category: 'No-Fee & Everyday',
        angle: 'Canada’s two classic $0 digital-bank cash-back cards: customizable 2% categories on Mastercard versus automatic 4% dining & 1.5% essentials on Visa.',
        chooseA: [
            'You want to pick your own 2% categories (including furniture, home improvement, hotels, or recurring bills) on Mastercard.',
            'You live in Quebec (Simplii is not offered in Quebec) or shop at Costco (0.5% Mastercard vs not accepted on Visa).',
            'You don’t want to open a Simplii chequing account.',
        ],
        chooseB: [
            'You spend heavily on restaurants, bars, and coffee shops (4% up to $5,000/yr doubles Tangerine’s 2%).',
            'You want 1.5% automatically across groceries, gas, drugstores, and recurring bills without picking only 2–3 categories.',
            'You already bank with Simplii Financial.',
        ],
    },
    {
        slug: 'tangerine-money-back-vs-bmo-cashback-mastercard',
        cardA: 'tangerine-money-back-credit-card',
        cardB: 'bmo-cashback-mastercard',
        shortA: 'Tangerine Money-Back',
        shortB: 'BMO CashBack Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'Two $0 no-income-minimum Mastercards: Tangerine’s flexible 2% categories with no caps versus BMO’s higher 3% groceries capped at $500/month.',
        chooseA: [
            'You spend more than $500/month on groceries or want 2% across 2–3 categories (like gas, dining, and recurring bills) with no monthly cap.',
            'You want monthly automatic cash-back payouts.',
        ],
        chooseB: [
            'Your grocery bill is around $500/month or less (3% beats Tangerine’s 2% by $60/yr on $6,000 of groceries).',
            'You want a Big-Five bank $0 Mastercard with on-demand $1 cash-back redemption.',
        ],
    },
    {
        slug: 'tangerine-money-back-vs-pc-world-elite',
        cardA: 'tangerine-money-back-credit-card',
        cardB: 'pc-world-elite-mastercard',
        shortA: 'Tangerine Money-Back',
        shortB: 'PC World Elite Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'Uncapped 2% cash back at any grocery store (no income hurdle) versus 3%–4.5% PC Optimum points at Loblaw stores and Shoppers Drug Mart ($80k+ income).',
        chooseA: [
            'You shop at multiple grocery chains (Metro, Sobeys, independent grocers, Walmart) and want flexible cash instead of store points.',
            'You do not meet the $80k/$150k World Elite income tier.',
            'You want 2% on recurring bills, gas, or dining too.',
        ],
        chooseB: [
            'You regularly buy groceries at Loblaws, No Frills, or Real Canadian Superstore (3%) and shop at Shoppers Drug Mart (4.5%).',
            'You meet World Elite income requirements and want 1% base everywhere (double Tangerine’s 0.5%) plus travel insurance.',
        ],
    },
    {
        slug: 'tangerine-money-back-vs-rbc-cash-back-mastercard',
        cardA: 'tangerine-money-back-credit-card',
        cardB: 'rbc-cash-back-mastercard',
        shortA: 'Tangerine Money-Back',
        shortB: 'RBC Cash Back Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'Both are $0 Mastercards paying 2% on groceries — Tangerine lets you pick 1–2 extra 2% categories with no cap, while RBC caps 2% groceries at $6,000/yr and adds Petro-Canada savings.',
        chooseA: [
            'You spend over $6,000/yr on groceries or want 2% on dining, recurring bills, or gas as well.',
            'You prefer monthly cash-back credits.',
        ],
        chooseB: [
            'You already bank with RBC and want Petro-Canada fuel discounts (3¢/L) linked to your card.',
            'You prefer keeping all your accounts inside one Big-Five banking app.',
        ],
    },
    {
        slug: 'simplii-financial-cash-back-visa-vs-bmo-cashback-mastercard',
        cardA: 'simplii-financial-cash-back-visa',
        cardB: 'bmo-cashback-mastercard',
        shortA: 'Simplii Cash Back Visa',
        shortB: 'BMO CashBack Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'No-fee 4% dining specialist on Visa versus no-fee 3% grocery specialist on Mastercard.',
        chooseA: [
            'Dining, takeout, and coffee shops make up a large chunk of your monthly spending (4% up to $5,000/yr).',
            'You also want 1.5% on gas, drugstores, and recurring bills and already bank with Simplii.',
        ],
        chooseB: [
            'Groceries (up to $500/month) are your biggest expense and you rarely eat out (3% vs 1.5%).',
            'You live in Quebec, don’t want a Simplii bank account, or want a Mastercard.',
        ],
    },
    {
        slug: 'pc-world-elite-vs-triangle-world-elite',
        cardA: 'pc-world-elite-mastercard',
        cardB: 'triangle-world-elite-mastercard',
        shortA: 'PC World Elite Mastercard',
        shortB: 'Triangle World Elite Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'Canada’s two standout $0 store-loyalty World Elite Mastercards: 3% Loblaws & 4.5% Shoppers Drug Mart versus 3% at ANY grocery store (up to $12k/yr), free roadside assistance, and bill-pay rewards.',
        chooseA: [
            'You shop heavily at Loblaws, No Frills, Superstore, and Shoppers Drug Mart (4.5%) with no $12,000 grocery cap.',
            'You want travel medical insurance included on a $0 card.',
        ],
        chooseB: [
            'You buy groceries outside Loblaw banners (Metro, Sobeys, FreshCo, Save-On-Foods) and want 3% CT Money up to $12,000/yr.',
            'You want free Gold Roadside Assistance (worth ~$100+/yr) and 4% at Canadian Tire, Sport Chek, and Mark’s.',
            'You want to pay property taxes, tuition, or hydro bills via Triangle’s online bill-pay feature for 1% CT Money.',
        ],
    },
    {
        slug: 'pc-world-elite-vs-pc-world-mastercard',
        cardA: 'pc-world-elite-mastercard',
        cardB: 'pc-world-mastercard',
        shortA: 'PC World Elite Mastercard',
        shortB: 'PC World Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'Both cost $0/year — World Elite bumps your earn rate by a full 1% at Loblaw grocers (3% vs 2%) and Shoppers Drug Mart (4.5% vs 3.5%) plus adds travel medical insurance.',
        chooseA: [
            'You meet the $80,000 personal or $150,000 household income threshold — it’s a pure free upgrade in both points and insurance.',
        ],
        chooseB: [
            'Your income sits between $50k–$60k personal / $80k–$100k household — you still earn 2% at PC stores and 3.5% at Shoppers for $0.',
        ],
    },
    {
        slug: 'pc-world-elite-vs-cibc-costco-mastercard',
        cardA: 'pc-world-elite-mastercard',
        cardB: 'cibc-costco-mastercard',
        shortA: 'PC World Elite Mastercard',
        shortB: 'CIBC Costco Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'Both are $0 Mastercards earning 1% inside Costco warehouses — PC wins at Loblaws/Shoppers + travel insurance, while CIBC Costco wins on restaurants (3%) and gas (2%–3%).',
        chooseA: [
            'You split groceries between Costco (1%) and Loblaws/No Frills (3%) or Shoppers Drug Mart (4.5%).',
            'You meet World Elite income requirements and want travel medical and rental car insurance for $0.',
        ],
        chooseB: [
            'You rarely shop at Loblaw stores, dine out regularly (3%), and buy Costco Gas (3%) or Costco.ca (2%).',
            'You want direct cash back (via annual Costco certificate) without World Elite income hurdles.',
        ],
    },
    {
        slug: 'triangle-world-elite-vs-cibc-costco-mastercard',
        cardA: 'triangle-world-elite-mastercard',
        cardB: 'cibc-costco-mastercard',
        shortA: 'Triangle World Elite',
        shortB: 'CIBC Costco Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'Two $0 Mastercards earning 1% at Costco warehouses: Triangle brings 3% groceries, free roadside assistance, and bill-pay rewards; Costco brings 3% dining and 3% Costco gas.',
        chooseA: [
            'You want free Gold Roadside Assistance, 3% at standard grocery stores (up to $12k/yr), and 4% at Canadian Tire / Sport Chek / Mark’s.',
            'You pay municipal property taxes or utility bills through Triangle’s online bill-pay portal.',
        ],
        chooseB: [
            'You want 3% cash back at restaurants and Costco gas stations and 2% at other gas stations and Costco.ca.',
            'You do not meet the $80k/$150k World Elite income threshold.',
        ],
    },
    {
        slug: 'triangle-world-elite-vs-triangle-mastercard',
        cardA: 'triangle-world-elite-mastercard',
        cardB: 'triangle-mastercard',
        shortA: 'Triangle World Elite',
        shortB: 'Triangle Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'Both cost $0/year — World Elite doubles your grocery rate (3% vs 1.5%), doubles your base rate (1% vs 0.5%), and adds free Gold Roadside Assistance.',
        chooseA: [
            'You meet the $80,000 personal or $150,000 household income requirement — it is one of Canada’s best no-fee upgrades.',
        ],
        chooseB: [
            'You do not meet World Elite income requirements and want 4% at Canadian Tire family stores plus no-fee financing options.',
        ],
    },
    {
        slug: 'amazon-ca-rewards-mastercard-vs-rogers-red-world-elite',
        cardA: 'amazon-ca-rewards-mastercard',
        cardB: 'rogers-red-world-elite-mastercard',
        shortA: 'Amazon.ca Rewards MC',
        shortB: 'Rogers Red World Elite',
        category: 'No-Fee & Everyday',
        angle: 'Prime shoppers get 2.5% at Amazon.ca and on foreign currency (net 0% FX with Prime) versus Rogers’ stronger everyday 1.5%–2% flat rate everywhere else.',
        chooseA: [
            'You are an Amazon Prime member outside Quebec who spends heavily at Amazon.ca and Whole Foods (2.5%) or in non-USD foreign currencies.',
            'You do not meet the $80k/$150k World Elite income requirement.',
        ],
        chooseB: [
            'Your everyday spending goes far beyond Amazon (1.5%–2% everywhere beats Amazon’s 1% base rate).',
            'You are a Rogers/Fido/Shaw customer, live in Quebec, or want travel & rental car insurance included.',
        ],
    },

    // --- Travel & Airline ---
    {
        slug: 'td-aeroplan-visa-infinite-vs-cibc-aeroplan-visa-infinite',
        cardA: 'td-aeroplan-visa-infinite-card',
        cardB: 'cibc-aeroplan-visa-infinite-card',
        shortA: 'TD Aeroplan Visa Infinite',
        shortB: 'CIBC Aeroplan Visa Infinite',
        category: 'Travel & Airline',
        angle: 'Near-twin $139 Air Canada Visas with the exact same 1.5x earn rates and free checked bag — the real tiebreakers are TD’s NEXUS credit & longer travel medical versus CIBC’s Journie gas discount and current welcome offer.',
        chooseA: [
            'You want a $100 NEXUS fee rebate every 48 months and 21-day emergency travel medical (vs 15 days on CIBC).',
            'You hold a TD All-Inclusive Chequing Account that waives the $139 annual fee every year.',
            'TD currently has the stronger welcome bonus or first-year fee rebate.',
        ],
        chooseB: [
            'You drive regularly and want up to 10¢/L fuel savings with Journie Rewards linked to your card.',
            'You hold a CIBC Smart Plus Account that waives the annual fee, or CIBC’s current welcome offer is stronger.',
            'You already had a TD Aeroplan card recently and want a fresh issuer bonus.',
        ],
    },
    {
        slug: 'td-aeroplan-visa-infinite-vs-amex-aeroplan-card',
        cardA: 'td-aeroplan-visa-infinite-card',
        cardB: 'american-express-aeroplan-card',
        shortA: 'TD Aeroplan Visa Infinite',
        shortB: 'Amex Aeroplan Card',
        category: 'Travel & Airline',
        angle: 'Visa Infinite (1.5x groceries & gas + full travel insurance + NEXUS credit) versus Amex (2x Air Canada & 1.5x dining with no minimum income requirement).',
        chooseA: [
            'You spend heavily on groceries and gas (1.5x vs 1x on Amex) and need broad Visa acceptance.',
            'You want comprehensive travel medical, trip cancellation, and mobile device insurance plus a NEXUS credit.',
            'You meet the $60k/$100k Visa Infinite income bar.',
        ],
        chooseB: [
            'You do not meet Visa Infinite income requirements and still want a free Air Canada checked bag and preferred Aeroplan pricing.',
            'You spend more on Air Canada flights (2x) and dining (1.5x) than on groceries and gas.',
        ],
    },
    {
        slug: 'cibc-aeroplan-visa-infinite-vs-amex-aeroplan-card',
        cardA: 'cibc-aeroplan-visa-infinite-card',
        cardB: 'american-express-aeroplan-card',
        shortA: 'CIBC Aeroplan Visa Infinite',
        shortB: 'Amex Aeroplan Card',
        category: 'Travel & Airline',
        angle: 'CIBC’s Visa Infinite grocery/gas earn, travel insurance, and Journie fuel savings versus Amex’s 2x Air Canada, 1.5x dining, and no income requirement.',
        chooseA: [
            'You meet the $60k/$100k income threshold and want full travel insurance, Visa acceptance, and 1.5x on groceries & gas.',
            'You want Journie gas discounts or a first-year annual fee rebate.',
        ],
        chooseB: [
            'You want Air Canada checked-bag perks without a Visa Infinite income minimum.',
            'Dining and direct Air Canada bookings are larger categories for you than groceries.',
        ],
    },
    {
        slug: 'td-aeroplan-visa-infinite-vs-rbc-avion-visa-infinite',
        cardA: 'td-aeroplan-visa-infinite-card',
        cardB: 'rbc-avion-visa-infinite',
        shortA: 'TD Aeroplan Visa Infinite',
        shortB: 'RBC Avion Visa Infinite',
        category: 'Travel & Airline',
        angle: 'Air Canada loyalty & free checked bags (Aeroplan) versus multi-airline flexibility (Avion fixed flight chart + Avios/WestJet transfers).',
        chooseA: [
            'You fly Air Canada at least 1–2 times a year (a free checked bag for you + companions quickly offsets the $139 fee).',
            'You want 1.5x on groceries and gas on a single card plus a NEXUS rebate.',
        ],
        chooseB: [
            'You fly multiple airlines (WestJet, Porter, British Airways, US carriers) and don’t want to be locked into Air Canada.',
            'You want a slightly lower $120 fee and Avion’s flexible fixed-points flight chart.',
        ],
    },
    {
        slug: 'td-aeroplan-visa-infinite-vs-westjet-rbc-world-elite',
        cardA: 'td-aeroplan-visa-infinite-card',
        cardB: 'westjet-rbc-world-elite-mastercard',
        shortA: 'TD Aeroplan Visa Infinite',
        shortB: 'WestJet RBC World Elite',
        category: 'Travel & Airline',
        angle: 'Canada’s classic airline showdown — both cost $139/yr and include a free first checked bag, split cleanly by Air Canada vs WestJet routes and Visa vs Mastercard.',
        chooseA: [
            'You live near an Air Canada hub (Toronto, Montreal, Vancouver) or fly internationally on Star Alliance partners.',
            'You want outsized Aeroplan points value and a $100 NEXUS rebate.',
        ],
        chooseB: [
            'You live in Western Canada (Calgary, Edmonton, Winnipeg) or fly WestJet regularly and will use the annual companion voucher.',
            'You want a stronger flat base rate (1.5x everywhere vs 1x) on a Mastercard that works at Costco.',
        ],
    },
    {
        slug: 'westjet-rbc-world-elite-vs-bmo-viporter-world-elite',
        cardA: 'westjet-rbc-world-elite-mastercard',
        cardB: 'bmo-viporter-world-elite-mastercard',
        shortA: 'WestJet RBC World Elite',
        shortB: 'BMO VIPorter World Elite',
        category: 'Travel & Airline',
        angle: 'Two Canadian airline World Elite Mastercards: WestJet’s $139 fee & companion voucher versus Porter’s $199 fee, instant Venture status, seat selection, and 2x dining/hotels.',
        chooseA: [
            'You fly WestJet across Canada, the U.S., or sun destinations and get big value from the annual companion voucher.',
            'You want a lower $139 annual fee and a higher 1.5% base rate on everyday spending.',
        ],
        chooseB: [
            'You fly Porter out of Toronto (Billy Bishop/Pearson), Ottawa, Halifax, or Montreal and value free checked bags, seat selection, and VIPorter status.',
            'You spend more on dining and hotels (2x on VIPorter) and want a large welcome bonus.',
        ],
    },
    {
        slug: 'scotiabank-passport-visa-infinite-vs-scotiabank-gold-amex',
        cardA: 'scotiabank-passport-visa-infinite-plus-card',
        cardB: 'scotiabank-gold-american-express-card',
        shortA: 'Scotiabank Passport VI',
        shortB: 'Scotiabank Gold Amex',
        category: 'Travel & Airline',
        angle: 'Both are 0% FX Scene+ cards — Passport Visa Infinite + wins abroad (Visa acceptance + 6 airport lounge passes), while Gold Amex dominates everyday Canadian earning (5x–6x food & groceries).',
        chooseA: [
            'You travel internationally and want worldwide Visa acceptance plus 6 complimentary Airport Companion lounge passes per year.',
            'You shop at Loblaws/No Frills or merchants abroad that rarely take American Express.',
        ],
        chooseB: [
            'You want massive everyday earning in Canada (6x Sobeys/FreshCo, 5x groceries/dining/entertainment, 3x gas/transit) at a lower $120 fee.',
            'You don’t need airport lounge passes and don’t meet the $60k Visa Infinite income bar.',
        ],
    },
    {
        slug: 'scotiabank-passport-visa-infinite-vs-rbc-avion-visa-infinite',
        cardA: 'scotiabank-passport-visa-infinite-plus-card',
        cardB: 'rbc-avion-visa-infinite',
        shortA: 'Scotiabank Passport VI',
        shortB: 'RBC Avion Visa Infinite',
        category: 'Travel & Airline',
        angle: 'No foreign transaction fees + 6 lounge passes + 2x/3x everyday Scene+ earn versus Avion’s airline transfers, lower $120 fee, and higher flight redemption ceiling.',
        chooseA: [
            'You spend $1,200+/year in foreign currencies (saving 2.5% FX fee covers the $30 fee difference on its own) and use airport lounges.',
            'You want simple 1¢/point travel redemptions plus 2x–3x grocery and dining multipliers.',
        ],
        chooseB: [
            'You mostly spend in CAD and want to transfer Avion points to airline partners or book high-value fixed-chart flights.',
            'You want a lower $120 annual fee and already bank with RBC.',
        ],
    },
    {
        slug: 'scotiabank-passport-visa-infinite-vs-bmo-ascend-world-elite',
        cardA: 'scotiabank-passport-visa-infinite-plus-card',
        cardB: 'bmo-ascend-world-elite-mastercard',
        shortA: 'Scotiabank Passport VI',
        shortB: 'BMO Ascend World Elite',
        category: 'Travel & Airline',
        angle: 'Same $150 annual fee: Passport brings 0% FX fees, 6 lounge visits, and $60k income tier; Ascend brings Mastercard acceptance, 4 lounge visits, and 5x on travel bookings.',
        chooseA: [
            'You travel outside Canada — 0% FX fees plus 6 lounge passes beat Ascend’s 2.5% FX fee and 4 passes.',
            'Your everyday grocery and dining spend (2x–3x Scene+ worth 1¢) beats BMO’s 1x grocery rate.',
            'You qualify for $60k Visa Infinite rather than $80k World Elite.',
        ],
        chooseB: [
            'You book large CAD travel purchases (5x BMO Rewards = 3.33%) and dine/stream heavily (3x = 2%).',
            'You want Mastercard acceptance at Costco and 21-day emergency travel medical insurance.',
        ],
    },
    {
        slug: 'scotiabank-passport-visa-infinite-vs-home-trust-preferred-visa',
        cardA: 'scotiabank-passport-visa-infinite-plus-card',
        cardB: 'home-trust-preferred-visa',
        shortA: 'Scotiabank Passport VI',
        shortB: 'Home Trust Preferred Visa',
        category: 'Travel & Airline',
        angle: 'Canada’s best paid no-FX travel Visa ($150/yr) versus Canada’s simplest $0-fee no-FX Visa.',
        chooseA: [
            'You travel at least 1–2 times a year and want 6 lounge passes, comprehensive travel medical/cancellation insurance, and 1x–3x points even on foreign spend.',
            'You live in Quebec (Home Trust Preferred Visa is unavailable in Quebec).',
        ],
        chooseB: [
            'You just want a $0 backup Visa strictly to dodge the 2.5% FX fee on occasional trips or foreign websites without paying $150/yr.',
            'You do not need travel insurance, lounge access, or rewards on foreign purchases (0% earn abroad).',
        ],
    },
    {
        slug: 'scotiabank-passport-visa-infinite-vs-brim-world-elite',
        cardA: 'scotiabank-passport-visa-infinite-plus-card',
        cardB: 'brim-world-elite-mastercard',
        shortA: 'Scotiabank Passport VI',
        shortB: 'Brim World Elite Mastercard',
        category: 'Travel & Airline',
        angle: 'True 0% FX fee + 6 free lounge passes ($150/yr) versus Brim’s reduced 1.5% FX fee + lower $89 fee on Mastercard.',
        chooseA: [
            'You spend abroad regularly — Passport charges 0% FX (vs Brim’s 1.5%) and includes 6 free lounge visits (Brim charges US$32/visit).',
            'You earn 2x–3x on groceries, dining, and transit (vs Brim’s flat 1x).',
        ],
        chooseB: [
            'You want a lower $89 fee with trip cancellation, mobile device insurance ($1,500), and free global Wi-Fi on Mastercard.',
        ],
    },
    {
        slug: 'amex-cobalt-vs-td-aeroplan-visa-infinite',
        cardA: 'american-express-cobalt-card',
        cardB: 'td-aeroplan-visa-infinite-card',
        shortA: 'Amex Cobalt',
        shortB: 'TD Aeroplan Visa Infinite',
        category: 'Travel & Airline',
        angle: 'The ultimate Aeroplan debate: earn 5x Aeroplan-transferable points on food with Cobalt, or get Air Canada checked bags, NEXUS credit, and Visa acceptance with TD (many Canadians hold both!).',
        chooseA: [
            'Your priority is earning maximum Aeroplan points fast through 5x dining and grocery spending.',
            'You want flexible points that also transfer to Avios, Flying Blue, and Marriott Bonvoy.',
        ],
        chooseB: [
            'You fly Air Canada regularly and want free checked bags, preferred Aeroplan flight pricing, and a NEXUS rebate.',
            'You need a Visa that works at Loblaws/No Frills and includes full trip cancellation insurance.',
        ],
    },
    {
        slug: 'td-aeroplan-visa-infinite-vs-td-aeroplan-platinum',
        cardA: 'td-aeroplan-visa-infinite-card',
        cardB: 'td-aeroplan-visa-platinum-credit-card',
        shortA: 'TD Aeroplan Visa Infinite',
        shortB: 'TD Aeroplan Visa Platinum',
        category: 'Travel & Airline',
        angle: '$139/yr for 1.5x earn, free Air Canada checked bags, NEXUS credit, and full travel insurance versus $89/yr for 1x/0.67x earn with no free checked bag.',
        chooseA: [
            'You meet the $60k/$100k income bar — one single Air Canada round trip with a checked bag more than pays back the $50 fee gap.',
            'You want 50% more points on every purchase (1.5x/1x vs 1x/0.67x) and travel medical insurance.',
        ],
        chooseB: [
            'You do not meet Visa Infinite income requirements and want an entry-level TD Aeroplan card (especially with a first-year fee rebate).',
        ],
    },
    {
        slug: 'cibc-aeroplan-visa-infinite-vs-cibc-aeroplan-visa',
        cardA: 'cibc-aeroplan-visa-infinite-card',
        cardB: 'cibc-aeroplan-visa-card',
        shortA: 'CIBC Aeroplan Visa Infinite',
        shortB: 'CIBC Aeroplan Visa ($0)',
        category: 'Travel & Airline',
        angle: 'Paid $139 Air Canada perks + 1.5x earn versus a $0-fee keeper card that keeps Aeroplan points from expiring and unlocks preferred flight pricing.',
        chooseA: [
            'You fly Air Canada at least once a year with checked bags, meet the $60k income bar, and want 1.5x/1x earn + travel insurance.',
        ],
        chooseB: [
            'You want a $0 annual fee card strictly to prevent Aeroplan points expiry, get preferred Aeroplan pricing, and earn Journie gas discounts.',
        ],
    },

    // --- Premium & Lounges ---
    {
        slug: 'amex-platinum-vs-scotiabank-passport-visa-infinite-privilege',
        cardA: 'the-platinum-card',
        cardB: 'scotiabank-passport-visa-infinite-privilege-card',
        shortA: 'Amex Platinum',
        shortB: 'Scotiabank Passport VIP',
        category: 'Premium & Lounges',
        angle: 'Canada’s top luxury lounge cards: Amex’s Global Lounge Collection (limited Plaza Premium visits from January 1, 2027 unless the $20,000 spend unlock applies) and hotel elite status ($799/yr) versus Scotiabank’s $250 travel credit, 0% FX fees, and Visa acceptance ($599/yr).',
        chooseA: [
            'You want access to Centurion, Priority Pass, Plaza Premium and Delta Sky Club lounges (limited Plaza Premium and Priority Pass visits from January 1, 2027 unless the $20,000 spend unlock applies) plus Marriott & Hilton Gold status.',
            'You will easily use Amex’s annual travel and dining credits and value transferable Membership Rewards.',
            'You do not meet the $150k personal / $200k household Privilege income requirement.',
        ],
        chooseB: [
            'You spend heavily abroad and want 0% FX fees (Amex Platinum charges 2.5% FX) on a Visa accepted worldwide.',
            'You want a lower $599 annual fee offset by a simple $250 Scene+ Travel credit and 10 lounge visits/year.',
        ],
    },
    {
        slug: 'amex-platinum-vs-rbc-avion-visa-infinite-privilege',
        cardA: 'the-platinum-card',
        cardB: 'rbc-avion-visa-infinite-privilege',
        shortA: 'Amex Platinum',
        shortB: 'RBC Avion VIP',
        category: 'Premium & Lounges',
        angle: 'Luxury travel perks and Global Lounge Collection access ($799/yr) versus RBC’s $399/yr Privilege Visa with 1.25x flat Avion earn and double-value business-class redemptions.',
        chooseA: [
            'You fly frequently enough to maximize Global Lounge Collection access, Centurion Lounges, hotel Gold status, and annual dining/travel credits.',
            'You do not meet the $200k household income requirement for Privilege.',
        ],
        chooseB: [
            'You want a much lower $399 annual fee, 1.25x flat earn on Visa everywhere, 6 lounge passes, and fast-track airport security.',
            'You redeem Avion points for business/first-class flights or airline transfers.',
        ],
    },
    {
        slug: 'amex-platinum-vs-amex-gold-rewards',
        cardA: 'the-platinum-card',
        cardB: 'american-express-gold-rewards-card',
        shortA: 'Amex Platinum',
        shortB: 'Amex Gold Rewards',
        category: 'Premium & Lounges',
        angle: 'The $799 premium-lounge flagship versus the $250 everyday travel workhorse (2x on groceries, gas, drugstores & travel + $100 travel credit + 4 Plaza Premium visits).',
        chooseA: [
            'You fly 6+ times per year, want Global Lounge Collection access + hotel Gold status, and will spend both annual dining and travel credits.',
        ],
        chooseB: [
            'You want a much lower net fee ($150 after the $100 Amex Travel credit), better everyday 2x multipliers on groceries/gas/drugstores, and 4 lounge visits a year.',
        ],
    },
    {
        slug: 'td-aeroplan-visa-infinite-privilege-vs-amex-aeroplan-reserve',
        cardA: 'td-aeroplan-visa-infinite-privilege-credit-card',
        cardB: 'american-express-aeroplan-reserve-card',
        shortA: 'TD Aeroplan VIP',
        shortB: 'Amex Aeroplan Reserve',
        category: 'Premium & Lounges',
        angle: 'Both cost $599/yr with Maple Leaf Lounge access, priority airport services, and an Annual Worldwide Companion Pass — TD adds Visa acceptance, 6 DragonPass visits, and 1.5x groceries/gas; Amex adds 3x Air Canada, 2x dining, and no income minimum.',
        chooseA: [
            'You meet the $150k/$200k Privilege income requirement and want Visa acceptance, 6 global DragonPass visits (on top of Maple Leaf Lounges), and 1.5x on groceries & gas.',
        ],
        chooseB: [
            'You want Maple Leaf Lounge access and the companion pass without a $150k/$200k income minimum.',
            'You spend heavily directly with Air Canada (3x vs 2x) and on dining (2x vs 1.5x).',
        ],
    },
    {
        slug: 'td-aeroplan-visa-infinite-privilege-vs-cibc-aeroplan-visa-infinite-privilege',
        cardA: 'td-aeroplan-visa-infinite-privilege-credit-card',
        cardB: 'cibc-aeroplan-visa-infinite-privilege-card',
        shortA: 'TD Aeroplan VIP',
        shortB: 'CIBC Aeroplan VIP',
        category: 'Premium & Lounges',
        angle: 'Nearly identical $599 premium Air Canada Visas — pick based on your banking relationship, current welcome bonus, and TD’s 31-day travel medical vs CIBC’s Journie gas perks.',
        chooseA: [
            'You want 31 days of emergency travel medical coverage (vs 15 days on CIBC) or already bank with TD.',
            'TD is offering the stronger current welcome bonus.',
        ],
        chooseB: [
            'You want Journie fuel discounts or already bank with CIBC.',
            'CIBC is offering the stronger current welcome bonus or you recently held a TD Aeroplan card.',
        ],
    },
    {
        slug: 'scotiabank-passport-visa-infinite-vs-scotiabank-passport-visa-infinite-privilege',
        cardA: 'scotiabank-passport-visa-infinite-plus-card',
        cardB: 'scotiabank-passport-visa-infinite-privilege-card',
        shortA: 'Scotiabank Passport VI',
        shortB: 'Scotiabank Passport VIP',
        category: 'Premium & Lounges',
        angle: 'Both offer 0% FX fees — $150/yr with 6 lounge passes versus $599/yr ($349 net after the $250 travel credit) with 10 lounge passes, 3x travel, and Privilege airport perks.',
        chooseA: [
            'You want 0% FX fees and 6 lounge passes for $150/yr without committing to a $599 upfront fee or $150k/$200k income bar.',
        ],
        chooseB: [
            'You meet Privilege income requirements, will reliably spend the $250 Scene+ Travel credit, and want 10 lounge visits, 3x travel earn, and priority airport security.',
        ],
    },
    {
        slug: 'scotiabank-platinum-amex-vs-scotiabank-gold-amex',
        cardA: 'scotiabank-platinum-american-express-card',
        cardB: 'scotiabank-gold-american-express-card',
        shortA: 'Scotiabank Platinum Amex',
        shortB: 'Scotiabank Gold Amex',
        category: 'Premium & Lounges',
        angle: 'Both have 0% FX fees and earn Scene+ — Platinum gives a low 9.99% APR, 2x flat everywhere, and 10 lounge visits for $399/yr; Gold gives 5x–6x groceries & dining for $120/yr.',
        chooseA: [
            'You want 10 airport lounge visits/year, a flat 2x Scene+ earn rate on non-category spend, or a rare 9.99% interest rate alongside travel perks.',
        ],
        chooseB: [
            'You pay your balance in full, spend heavily on groceries, dining, and gas (3x–6x), and prefer a $120 annual fee.',
        ],
    },

    // --- Low Interest & Students ---
    {
        slug: 'mbna-true-line-vs-td-low-rate-visa',
        cardA: 'mbna-true-line-mastercard',
        cardB: 'td-low-rate-visa-card',
        shortA: 'MBNA True Line',
        shortB: 'TD Low Rate Visa',
        category: 'Low Interest & Students',
        angle: 'Canada’s top low-interest showdown: MBNA’s $0 fee and 0% balance-transfer promos versus TD’s $25 fee, 12.90% ongoing rate on purchases & cash advances, and 0% intro purchase offer.',
        chooseA: [
            'You want a $0 annual fee card primarily to transfer an existing high-interest balance at 0% intro APR and pay it off aggressively.',
            'You want Mastercard acceptance with no ongoing annual fee.',
        ],
        chooseB: [
            'You plan to put new purchases on the card and pay them down over time (TD often offers 0% intro on purchases + a 12.90% ongoing rate across purchases, balance transfers, and cash advances).',
            'You prefer banking inside TD.',
        ],
    },
    {
        slug: 'mbna-true-line-vs-bmo-preferred-rate-mastercard',
        cardA: 'mbna-true-line-mastercard',
        cardB: 'bmo-preferred-rate-mastercard',
        shortA: 'MBNA True Line',
        shortB: 'BMO Preferred Rate MC',
        category: 'Low Interest & Students',
        angle: 'Two low-rate Mastercards: $0 annual fee on MBNA True Line versus BMO’s $29 fee (often waived year one) with low ongoing interest and balance-transfer promos.',
        chooseA: [
            'You want $0 annual fee forever while paying down a balance transfer.',
            'MBNA’s current 0% balance transfer window (often 12 months) is longer than BMO’s.',
        ],
        chooseB: [
            'You already bank with BMO and want a low ongoing purchase rate with a first-year fee waiver.',
        ],
    },
    {
        slug: 'mbna-true-line-vs-scotiabank-value-visa',
        cardA: 'mbna-true-line-mastercard',
        cardB: 'scotiabank-value-visa-card',
        shortA: 'MBNA True Line',
        shortB: 'Scotiabank Value Visa',
        category: 'Low Interest & Students',
        angle: 'MBNA’s $0 fee and 0% balance transfers on Mastercard versus Scotiabank Value’s $29 fee and low ongoing rate across purchases and cash advances on Visa.',
        chooseA: [
            'You want $0 annual fee and a 0% promotional balance transfer rate to wipe out existing debt.',
        ],
        chooseB: [
            'You want a low ongoing interest rate across purchases, balance transfers, and cash advances inside Scotiabank (often with a 0.99% intro BT offer).',
        ],
    },
    {
        slug: 'mbna-true-line-vs-mbna-true-line-gold',
        cardA: 'mbna-true-line-mastercard',
        cardB: 'mbna-true-line-gold-mastercard',
        shortA: 'MBNA True Line ($0)',
        shortB: 'MBNA True Line Gold ($39)',
        category: 'Low Interest & Students',
        angle: '$0 fee + 0% balance transfer promo (12.99% ongoing) versus $39 fee for an even lower 8.99% ongoing purchase rate.',
        chooseA: [
            'You are transferring a balance to pay off within the 0% promotional window — paying $0 fee saves $39.',
            'Your carried balance is under ~$1,000.',
        ],
        chooseB: [
            'You expect to carry a balance of $1,000+ beyond a year — saving ~4% APR quickly beats the $39 annual fee.',
        ],
    },
    {
        slug: 'td-low-rate-visa-vs-bmo-preferred-rate-mastercard',
        cardA: 'td-low-rate-visa-card',
        cardB: 'bmo-preferred-rate-mastercard',
        shortA: 'TD Low Rate Visa',
        shortB: 'BMO Preferred Rate MC',
        category: 'Low Interest & Students',
        angle: 'Two Big-Five low-interest cards with nearly identical fees ($25 vs $29) — pick by ongoing APR, intro purchase vs balance-transfer promos, and Visa vs Mastercard.',
        chooseA: [
            'You want TD’s 0% intro purchase promo, lower $25 annual fee, and Visa network.',
        ],
        chooseB: [
            'You want a low balance-transfer promo with a first-year fee waiver on Mastercard.',
        ],
    },
    {
        slug: 'student-bmo-cashback-vs-cibc-dividend-student',
        cardA: 'student-bmo-cashback-mastercard',
        cardB: 'cibc-dividend-visa-card-for-students',
        shortA: 'Student BMO CashBack MC',
        shortB: 'CIBC Dividend Student Visa',
        category: 'Low Interest & Students',
        angle: 'Two top $0 Canadian student cash-back cards: BMO’s 3% on groceries (up to $500/mo) on Mastercard versus CIBC’s 2% groceries + 1% gas/transit/dining/bills on Visa.',
        chooseA: [
            'Groceries are your #1 student expense (3% beats CIBC’s 2% up to $500/mo) and you want Mastercard acceptance.',
        ],
        chooseB: [
            'Your student budget spreads across dining, transit, gas, and recurring bills (1% vs BMO’s 0.5% on dining/gas/transit) plus SPC student discounts.',
        ],
    },
    {
        slug: 'scotiabank-scene-student-vs-scotiabank-amex-student',
        cardA: 'scotiabank-scene-plus-visa-card-for-students',
        cardB: 'scotiabank-american-express-card-for-students',
        shortA: 'Scotiabank Scene+ Student Visa',
        shortB: 'Scotiabank Amex Student',
        category: 'Low Interest & Students',
        angle: 'Both are $0 Scene+ student cards — the Amex version earns more everywhere (3x Sobeys, 2x groceries/dining/transit), while the Visa version is accepted everywhere on campus.',
        chooseA: [
            'This is your only credit card and you need 100% Visa acceptance across campus, Loblaws/No Frills, and local shops.',
        ],
        chooseB: [
            'You already have a Visa/Mastercard backup (or debit) and want higher Scene+ earn rates (3x Sobeys, 2x dining/groceries/transit/streaming) for $0.',
        ],
    },
    // --- Wave 2: Rewards & Points (+11) ---
    {
        slug: 'amex-cobalt-vs-rbc-avion-visa-infinite',
        cardA: 'american-express-cobalt-card',
        cardB: 'rbc-avion-visa-infinite',
        shortA: 'Amex Cobalt',
        shortB: 'RBC Avion Visa Infinite',
        category: 'Rewards & Points',
        angle: 'Canada’s top 5x everyday grocery-and-dining points earner versus RBC’s flagship Visa travel card with the Air Travel Redemption Schedule, travel medical insurance, and universal Visa acceptance.',
        chooseA: [
            'Most of your budget goes to dining and stand-alone groceries where 5x Membership Rewards crushes Avion’s 1x everyday rate.',
            'You prefer transferring 1:1 to Aeroplan rather than booking fixed-chart flights through RBC.',
        ],
        chooseB: [
            'You want Visa acceptance everywhere, a lower annual fee ($120 vs $191.88/yr), and strong trip cancellation & travel medical insurance.',
            'You want a big welcome bonus and RBC’s Air Travel Redemption Schedule or WestJet/Avios conversions.',
        ],
    },
    {
        slug: 'amex-cobalt-vs-cibc-aventura-visa-infinite',
        cardA: 'american-express-cobalt-card',
        cardB: 'cibc-aventura-visa-infinite-card',
        shortA: 'Amex Cobalt',
        shortB: 'CIBC Aventura Visa Infinite',
        category: 'Rewards & Points',
        angle: '5x transferable Membership Rewards on food versus a Visa Infinite travel card featuring 4 free airport lounge passes, NEXUS credit, and first-year-free offers.',
        chooseA: [
            'You spend heavily on restaurants and groceries and want 5x transferable Aeroplan/airline points.',
            'You don’t meet the $60,000 personal / $100,000 household Visa Infinite income requirement.',
        ],
        chooseB: [
            'You want 4 complimentary DragonPass airport lounge visits, a NEXUS rebate, comprehensive travel insurance, and Visa acceptance.',
            'You prefer a lower annual fee ($139, often waived in year one) over Cobalt’s annualized $191.88.',
        ],
    },
    {
        slug: 'amex-cobalt-vs-scotiabank-passport-visa-infinite',
        cardA: 'american-express-cobalt-card',
        cardB: 'scotiabank-passport-visa-infinite-plus-card',
        shortA: 'Amex Cobalt',
        shortB: 'Scotiabank Passport Visa Infinite +',
        category: 'Rewards & Points',
        angle: 'Everyday Canadian 5x points juggernaut versus Canada’s #1 no-FX Visa travel card with 6 free lounge passes and 25-day travel medical insurance.',
        chooseA: [
            'Most of your spending happens in Canada on groceries, dining, and transit where 5x points dramatically out-earns Passport.',
            'You value Aeroplan/airline transfers more than 0% FX fees or airport lounges.',
        ],
        chooseB: [
            'You travel abroad or spend in foreign currencies and want 0% FX fees (saving 2.5%) plus 6 free DragonPass lounge visits.',
            'You want a single Visa card accepted worldwide with comprehensive trip cancellation and 25-day emergency medical coverage.',
        ],
    },
    {
        slug: 'amex-cobalt-vs-rogers-red-world-elite',
        cardA: 'american-express-cobalt-card',
        cardB: 'rogers-red-world-elite-mastercard',
        shortA: 'Amex Cobalt',
        shortB: 'Rogers Red World Elite',
        category: 'Rewards & Points',
        angle: 'Paid 5x transferable points Amex ($191.88/yr) versus Canada’s top $0 flat-rate Mastercard (2% everywhere for Rogers/Fido/Shaw customers, accepted at Costco & Loblaws).',
        chooseA: [
            'You spend $700+/month on groceries and dining at Amex-accepting merchants and redeem points for travel.',
            'You don’t have Rogers/Fido/Shaw service and don’t meet World Elite income ($80k personal / $150k household).',
        ],
        chooseB: [
            'You want $0 annual fee, simple cash back, and Mastercard acceptance at Costco, Loblaws, and No Frills.',
            'You have Rogers/Fido/Shaw service and can redeem cash back for up to 3% effective return on Rogers bills.',
        ],
    },
    {
        slug: 'amex-cobalt-vs-scotia-momentum-visa-infinite',
        cardA: 'american-express-cobalt-card',
        cardB: 'scotia-momentum-visa-infinite-plus-card',
        shortA: 'Amex Cobalt',
        shortB: 'Scotia Momentum Visa Infinite +',
        category: 'Rewards & Points',
        angle: '5x flexible Membership Rewards on groceries & dining versus 4% cash back on groceries & recurring bills with Visa acceptance and a lower $120 annual fee.',
        chooseA: [
            'Dining and food delivery are huge parts of your budget (Cobalt earns 5x vs Momentum’s 1%).',
            'You redeem points for flights via Aeroplan/partners rather than annual cash-back credits.',
        ],
        chooseB: [
            'You have large pre-authorized recurring bills and shop at Loblaws/No Frills where Amex isn’t accepted.',
            'You prefer pure cash back and a lower $120 annual fee (often waived in year one).',
        ],
    },
    {
        slug: 'amex-gold-rewards-vs-scotiabank-passport-visa-infinite',
        cardA: 'american-express-gold-rewards-card',
        cardB: 'scotiabank-passport-visa-infinite-plus-card',
        shortA: 'Amex Gold Rewards',
        shortB: 'Scotiabank Passport Visa Infinite +',
        category: 'Travel & Airline',
        angle: 'Mid-tier travel showdown: Amex’s transferable Membership Rewards, $100 travel credit, and 4 Plaza Premium visits versus Passport’s 0% FX fees, 6 DragonPass visits, and Visa acceptance.',
        chooseA: [
            'You transfer Membership Rewards 1:1 to Aeroplan/Avios and will reliably use the annual $100 Amex Travel credit.',
            'You want a stronger 2x multiplier on travel, gas, and Canadian pharmacies.',
        ],
        chooseB: [
            'You spend in foreign currencies and want 0% FX fees (Amex Gold charges 2.5%) plus 6 global DragonPass visits.',
            'You prefer a lower $150 annual fee without tracking an annual portal credit and need Visa acceptance worldwide.',
        ],
    },
    {
        slug: 'amex-gold-rewards-vs-rbc-avion-visa-infinite',
        cardA: 'american-express-gold-rewards-card',
        cardB: 'rbc-avion-visa-infinite',
        shortA: 'Amex Gold Rewards',
        shortB: 'RBC Avion Visa Infinite',
        category: 'Travel & Airline',
        angle: 'Amex Gold’s 4 Plaza Premium lounge passes, NEXUS credit, and 2x multipliers ($250 fee, $100 travel credit) versus RBC Avion’s $120 fee, Visa acceptance, and Air Travel Redemption Schedule.',
        chooseA: [
            'You want 4 complimentary Canadian Plaza Premium lounge visits, NEXUS credit, and 1:1 Aeroplan transfers.',
            'You easily use the $100 annual travel credit to bring the effective fee down to $150.',
        ],
        chooseB: [
            'You want universal Visa acceptance at $120/year without managing an annual portal credit.',
            'You prefer RBC’s fixed-points flight chart or conversions to WestJet Rewards and Avios.',
        ],
    },
    {
        slug: 'amex-gold-rewards-vs-td-first-class-travel-visa-infinite',
        cardA: 'american-express-gold-rewards-card',
        cardB: 'td-first-class-travel-visa-infinite-card',
        shortA: 'Amex Gold Rewards',
        shortB: 'TD First Class Travel',
        category: 'Travel & Airline',
        angle: 'Transferable Amex points + 4 lounge visits ($250 fee, $100 credit) versus TD’s $139 Visa Infinite with $100 annual Expedia for TD birthday credit and 6x groceries/dining (3% travel value).',
        chooseA: [
            'You transfer points to Aeroplan or airline partners for more than 1¢ per point and want 4 lounge visits.',
            'You don’t meet the $60,000 personal / $100,000 household Visa Infinite income rule.',
        ],
        chooseB: [
            'You want a Visa accepted at Loblaws/No Frills, a lower $139 fee, and strong groceries/dining/recurring earn rates.',
            'You book hotels or trips on Expedia for TD to capture the annual $100 TD Travel Credit.',
        ],
    },
    {
        slug: 'td-first-class-travel-vs-cibc-aventura-visa-infinite',
        cardA: 'td-first-class-travel-visa-infinite-card',
        cardB: 'cibc-aventura-visa-infinite-card',
        shortA: 'TD First Class Travel',
        shortB: 'CIBC Aventura Visa Infinite',
        category: 'Travel & Airline',
        angle: 'Two $139 Big-5 bank Visa Infinite travel cards: TD’s $100 Expedia credit and 3% everyday groceries/dining versus CIBC’s 4 free lounge visits, NEXUS credit, and fixed flight chart.',
        chooseA: [
            'You value higher everyday earn rates on groceries, restaurants, and recurring bills (6x TD Rewards = 3% on Expedia for TD).',
            'You want the $100 annual Expedia for TD credit and 21-day emergency travel medical insurance.',
        ],
        chooseB: [
            'You fly a few times a year and want 4 complimentary airport lounge passes plus a NEXUS fee rebate.',
            'You want access to the Aventura Airline Rewards Chart for higher cents-per-point on flights.',
        ],
    },
    {
        slug: 'td-first-class-travel-vs-scotiabank-passport-visa-infinite',
        cardA: 'td-first-class-travel-visa-infinite-card',
        cardB: 'scotiabank-passport-visa-infinite-plus-card',
        shortA: 'TD First Class Travel',
        shortB: 'Scotiabank Passport Visa Infinite +',
        category: 'Travel & Airline',
        angle: 'Higher everyday Canadian earn rates & $100 Expedia credit ($139) versus 0% foreign transaction fees, 6 airport lounge passes, and simple 1¢ Scene+ travel redemptions ($150).',
        chooseA: [
            'Most of your spending is in Canadian dollars on groceries, dining, and bills where TD out-earns Passport.',
            'You easily use the $100 annual Expedia for TD credit to offset most of the $139 fee.',
        ],
        chooseB: [
            'You travel internationally or shop in USD/EUR and want 0% FX fees (saving 2.5% on every foreign charge).',
            'You want 6 complimentary airport lounge visits and 25-day travel medical coverage.',
        ],
    },
    {
        slug: 'bmo-eclipse-visa-infinite-vs-scotiabank-gold-amex',
        cardA: 'bmo-eclipse-visa-infinite-card',
        cardB: 'scotiabank-gold-american-express-card',
        shortA: 'BMO eclipse Visa Infinite',
        shortB: 'Scotiabank Gold Amex',
        category: 'Rewards & Points',
        angle: 'Two $120 lifestyle points cards: BMO’s 5x Visa (about 3.3% value) + $50 lifestyle credit versus Scotiabank’s 5x–6x Scene+ (5%–6% value) + 0% FX fees on Amex.',
        chooseA: [
            'You need Visa acceptance at Loblaws, No Frills, and independent restaurants, and will use the $50 annual lifestyle credit.',
            'You already bank with BMO and want 5x on gas/transit alongside groceries and dining.',
        ],
        chooseB: [
            'You want far higher real dollar return (5%–6% vs ~3.3%) on groceries, dining, and entertainment.',
            'You spend in foreign currencies and want 0% FX fees plus stronger travel insurance.',
        ],
    },
    // --- Wave 2: Cash Back (+9) ---
    {
        slug: 'td-cash-back-visa-infinite-vs-bmo-cashback-world-elite',
        cardA: 'td-cash-back-visa-infinite-card',
        cardB: 'bmo-cashback-world-elite-mastercard',
        shortA: 'TD Cash Back Visa Infinite',
        shortB: 'BMO CashBack World Elite',
        category: 'Cash Back',
        angle: 'TD’s higher $15,000 category caps (3% groceries, gas, EV, transit, bills) + Deluxe TD Auto Club versus BMO’s 5% groceries (tight $500/mo cap) + 4% transit + 3% gas on Mastercard.',
        chooseA: [
            'You spend well over $500/month on groceries and don’t want to hit BMO’s tight monthly cap.',
            'You value Deluxe TD Auto Club roadside assistance and strong recurring-bill earn rates.',
        ],
        chooseB: [
            'Your groceries stay near $500/month (5% back), you commute on transit (4%), and you need Mastercard acceptance at Costco.',
            'You prefer BMO’s $120 annual fee (vs TD’s $139) and meet World Elite income requirements.',
        ],
    },
    {
        slug: 'td-cash-back-visa-infinite-vs-simplycash-preferred',
        cardA: 'td-cash-back-visa-infinite-card',
        cardB: 'simplycash-preferred-card-from-american-express',
        shortA: 'TD Cash Back Visa Infinite',
        shortB: 'SimplyCash Preferred Amex',
        category: 'Cash Back',
        angle: '3% on groceries, gas, transit, and recurring bills with Visa acceptance + roadside assistance ($139) versus 4% groceries/gas and 2% flat everywhere on Amex ($119.88/yr).',
        chooseA: [
            'You shop at Loblaws/No Frills, have heavy recurring bills, or want TD Auto Club roadside assistance included.',
            'You want one universal Visa card without worrying about Amex acceptance.',
        ],
        chooseB: [
            'You have high everyday non-category spend where 2% flat beats TD’s 1% base rate, plus 4% on groceries and gas.',
            'You don’t meet the $60,000 personal / $100,000 household Visa Infinite income requirement.',
        ],
    },
    {
        slug: 'cibc-dividend-visa-infinite-vs-simplycash-preferred',
        cardA: 'cibc-dividend-visa-infinite-card',
        cardB: 'simplycash-preferred-card-from-american-express',
        shortA: 'CIBC Dividend Visa Infinite',
        shortB: 'SimplyCash Preferred Amex',
        category: 'Cash Back',
        angle: 'Both pay 4% on groceries and gas — CIBC adds Visa acceptance, Journie fuel savings, and 2% dining/transit/bills, while Amex doubles the base rate to 2% everywhere else.',
        chooseA: [
            'You shop at Loblaws/No Frills or want universal Visa acceptance plus 2% on dining, transit, and recurring bills.',
            'You can take advantage of CIBC’s first-year fee waiver and Journie gas discounts.',
        ],
        chooseB: [
            'You spend heavily on general retail, big-box, and uncategorized purchases where 2% flat beats CIBC’s 1%.',
            'You don’t meet the $60,000 personal / $100,000 household Visa Infinite income threshold.',
        ],
    },
    {
        slug: 'cibc-dividend-visa-infinite-vs-rogers-red-world-elite',
        cardA: 'cibc-dividend-visa-infinite-card',
        cardB: 'rogers-red-world-elite-mastercard',
        shortA: 'CIBC Dividend Visa Infinite',
        shortB: 'Rogers Red World Elite',
        category: 'Cash Back',
        angle: 'Paid 4% grocery-and-gas Visa ($120/yr) versus Canada’s standout $0 flat-rate Mastercard (2% everywhere for Rogers/Fido/Shaw customers, 1.5% otherwise, accepted at Costco).',
        chooseA: [
            'You spend heavily at supermarkets (4%) and gas/EV stations (4%) and aren’t a Rogers/Fido/Shaw customer.',
            'You want mobile device insurance and Visa Infinite travel coverage.',
        ],
        chooseB: [
            'You want $0 annual fee, shop at Costco Canada, and have Rogers/Fido/Shaw service (2% flat, up to 3% on Rogers bills).',
            'Your spending is spread across general retail and USD purchases rather than just supermarkets.',
        ],
    },
    {
        slug: 'scotia-momentum-visa-infinite-vs-rogers-red-world-elite',
        cardA: 'scotia-momentum-visa-infinite-plus-card',
        cardB: 'rogers-red-world-elite-mastercard',
        shortA: 'Scotia Momentum Visa Infinite +',
        shortB: 'Rogers Red World Elite',
        category: 'Cash Back',
        angle: '4% on groceries & recurring bills ($120/yr Visa) versus $0 annual fee 2% flat everywhere Mastercard for Rogers/Fido/Shaw customers (Costco-friendly).',
        chooseA: [
            'Supermarkets and pre-authorized recurring bills make up the bulk of your budget, easily clearing the $120 fee.',
            'You want stronger travel insurance (including trip cancellation & 15-day travel medical).',
        ],
        chooseB: [
            'You want $0 annual fee and simple flat-rate cash back at Costco and everywhere else.',
            'You have Rogers/Fido/Shaw service so 2%–3% on every dollar beats paying $120 for category caps.',
        ],
    },
    {
        slug: 'td-cash-back-visa-infinite-vs-rogers-red-world-elite',
        cardA: 'td-cash-back-visa-infinite-card',
        cardB: 'rogers-red-world-elite-mastercard',
        shortA: 'TD Cash Back Visa Infinite',
        shortB: 'Rogers Red World Elite',
        category: 'Cash Back',
        angle: '3% on groceries, gas, EV, transit & bills + Deluxe TD Auto Club ($139/yr) versus $0 annual fee flat 2% (Rogers customers) / 1.5% Mastercard accepted at Costco.',
        chooseA: [
            'You value included Deluxe TD Auto Club roadside assistance and travel insurance alongside 3% household categories.',
            'You aren’t a Rogers/Fido/Shaw customer and spend heavily on groceries, gas, and bills.',
        ],
        chooseB: [
            'You want $0 annual fee, shop at Costco Canada, and get 2%–3% effective cash back as a Rogers/Fido/Shaw customer.',
            'You prefer higher everyday earning on uncategorized purchases (2% vs 1%).',
        ],
    },
    {
        slug: 'rbc-cash-back-preferred-vs-scotia-momentum-visa-infinite',
        cardA: 'rbc-cash-back-preferred-world-elite-mastercard',
        cardB: 'scotia-momentum-visa-infinite-plus-card',
        shortA: 'RBC Cash Back Preferred WE',
        shortB: 'Scotia Momentum Visa Infinite +',
        category: 'Cash Back',
        angle: 'Flat 1.5% Mastercard accepted at Costco ($99/yr) versus 4% groceries & recurring bills Visa ($120/yr).',
        chooseA: [
            'You shop mostly at Costco and general retail where a flat 1.5% Mastercard earns more than 1% base categories.',
            'You bank with RBC and want Petro-Canada fuel savings plus a $99 annual fee.',
        ],
        chooseB: [
            'You spend significantly at regular supermarkets and on pre-authorized recurring bills (4% vs 1.5%).',
            'You want comprehensive travel medical and trip cancellation insurance.',
        ],
    },
    {
        slug: 'rbc-cash-back-preferred-vs-rogers-red-world-elite',
        cardA: 'rbc-cash-back-preferred-world-elite-mastercard',
        cardB: 'rogers-red-world-elite-mastercard',
        shortA: 'RBC Cash Back Preferred WE',
        shortB: 'Rogers Red World Elite',
        category: 'Cash Back',
        angle: 'Two flat-rate World Elite Mastercards: RBC charges $99/yr for 1.5% flat (up to $25k), while Rogers charges $0/yr for 1.5% flat (or 2%–3% for Rogers customers).',
        chooseA: [
            'You have an RBC banking bundle that rebates the annual fee or specifically want Petro-Canada fuel discounts.',
        ],
        chooseB: [
            'You want $0 annual fee with the same 1.5% base rate (and 2% flat / 3% on Rogers bills if you have Rogers/Fido/Shaw service) plus travel insurance.',
        ],
    },
    {
        slug: 'mbna-smart-cash-world-vs-bmo-cashback-world-elite',
        cardA: 'mbna-smart-cash-world-mastercard',
        cardB: 'bmo-cashback-world-elite-mastercard',
        shortA: 'MBNA Smart Cash World',
        shortB: 'BMO CashBack World Elite',
        category: 'Cash Back',
        angle: 'Lower-fee $39 Mastercard (2% groceries & gas) versus BMO’s $120 World Elite (5% groceries up to $500/mo, 4% transit, 3% gas, 2% bills + roadside assistance).',
        chooseA: [
            'You want a low $39 annual fee and don’t spend enough on groceries, transit, and gas to clear $120/year.',
        ],
        chooseB: [
            'You meet World Elite income and spend $400–$500/mo on groceries plus gas/transit, easily out-earning the $81 fee difference.',
        ],
    },
    // --- Wave 2: No-Fee & Everyday (+11) ---
    {
        slug: 'rogers-red-mastercard-vs-tangerine-money-back',
        cardA: 'rogers-red-mastercard',
        cardB: 'tangerine-money-back-credit-card',
        shortA: 'Rogers Red Mastercard',
        shortB: 'Tangerine Money-Back',
        category: 'No-Fee & Everyday',
        angle: 'Two $0 Mastercards with no high income hurdle: Rogers’ simple flat 2% (for Rogers/Fido/Shaw customers) versus Tangerine’s pick-your-own 2% categories (up to 3 with Tangerine Savings).',
        chooseA: [
            'You have Rogers, Fido, or Shaw service — 2% flat on everything (up to 3% on Rogers bills) beats picking only 2–3 categories.',
            'You want zero category tracking and Costco Canada Mastercard acceptance.',
        ],
        chooseB: [
            'You are NOT a Rogers/Fido/Shaw customer and want 2% back on groceries, dining, or recurring bills instead of Rogers’ 1% non-customer rate.',
        ],
    },
    {
        slug: 'rogers-red-mastercard-vs-cibc-costco-mastercard',
        cardA: 'rogers-red-mastercard',
        cardB: 'cibc-costco-mastercard',
        shortA: 'Rogers Red Mastercard',
        shortB: 'CIBC Costco Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'Accessible $0 Costco Mastercards (no $80k income needed): Rogers’ 2% flat for Rogers customers versus CIBC Costco’s 3% on restaurants & Costco Gas and 2% on Costco.ca.',
        chooseA: [
            'You have Rogers, Fido, or Shaw service — 2% inside Costco warehouses beats CIBC Costco’s 1% in-warehouse rate.',
            'You don’t want your cash back locked into an annual Costco-only certificate.',
        ],
        chooseB: [
            'You aren’t a Rogers customer and spend heavily on Costco Gas (3%), restaurants (3%), and Costco.ca (2%).',
        ],
    },
    {
        slug: 'rogers-red-mastercard-vs-simplii-financial-cash-back-visa',
        cardA: 'rogers-red-mastercard',
        cardB: 'simplii-financial-cash-back-visa',
        shortA: 'Rogers Red Mastercard',
        shortB: 'Simplii Cash Back Visa',
        category: 'No-Fee & Everyday',
        angle: '$0 flat-rate Mastercard (2% for Rogers customers, 1% otherwise) versus Simplii’s $0 Visa paying 4% on restaurants and 1.5% on gas, groceries, and drugstores.',
        chooseA: [
            'You have Rogers/Fido/Shaw service, shop at Costco, or live in Quebec (where Simplii isn’t available).',
        ],
        chooseB: [
            'You dine out often (4% cash back) and already hold or don’t mind opening a free Simplii Financial chequing account.',
        ],
    },
    {
        slug: 'rogers-red-mastercard-vs-bmo-cashback-mastercard',
        cardA: 'rogers-red-mastercard',
        cardB: 'bmo-cashback-mastercard',
        shortA: 'Rogers Red Mastercard',
        shortB: 'BMO CashBack Mastercard',
        category: 'No-Fee & Everyday',
        angle: 'Two $0 no-minimum-income Mastercards: Rogers’ flat 2% (Rogers customers) everywhere versus BMO’s 3% on groceries (up to $500/mo) and 1% on recurring bills.',
        chooseA: [
            'You have Rogers/Fido/Shaw service and want 2% everywhere including Costco, general retail, and dining.',
        ],
        chooseB: [
            'You aren’t a Rogers customer and spend most of your budget at regular grocery stores (3% vs Rogers’ 1%).',
        ],
    },
    {
        slug: 'bmo-cashback-mastercard-vs-cibc-dividend-visa',
        cardA: 'bmo-cashback-mastercard',
        cardB: 'cibc-dividend-visa-card',
        shortA: 'BMO CashBack Mastercard',
        shortB: 'CIBC Dividend Visa',
        category: 'No-Fee & Everyday',
        angle: 'Big-5 $0 cash-back entry battle: BMO’s 3% groceries ($500/mo cap) on Mastercard versus CIBC’s 2% groceries + 1% gas, EV, transit, dining & bills on Visa.',
        chooseA: [
            'Groceries are your dominant expense (3% vs 2%) and you want Mastercard acceptance at Costco (0.5% base).',
        ],
        chooseB: [
            'Your spending spreads across dining, gas, transit, and bills (1% vs BMO’s 0.5%) and you want Journie gas discounts.',
        ],
    },
    {
        slug: 'bmo-cashback-mastercard-vs-td-cash-back-visa',
        cardA: 'bmo-cashback-mastercard',
        cardB: 'td-cash-back-visa-card',
        shortA: 'BMO CashBack Mastercard',
        shortB: 'TD Cash Back Visa',
        category: 'No-Fee & Everyday',
        angle: 'Two $0 Big-5 bank cash-back staples: BMO’s 3% on groceries ($500/mo cap) versus TD’s 1% on groceries, gas, and recurring bills.',
        chooseA: [
            'You want triple the grocery cash-back rate (3% vs 1%) and flexible anytime cash-back redemptions starting at $1.',
        ],
        chooseB: [
            'You already bank with TD, want Starbucks/gas tie-ins, and spend more than $500/mo on gas and recurring bills.',
        ],
    },
    {
        slug: 'bmo-cashback-mastercard-vs-rbc-cash-back-mastercard',
        cardA: 'bmo-cashback-mastercard',
        cardB: 'rbc-cash-back-mastercard',
        shortA: 'BMO CashBack Mastercard',
        shortB: 'RBC Cash Back Mastercard',
        category: 'No-Fee & Everyday',
        angle: '$0 Big-5 Mastercards head-to-head: BMO’s 3% groceries ($500/mo cap) versus RBC’s 2% groceries (up to $6,000/yr) + up to 1% everything else & Petro-Canada savings.',
        chooseA: [
            'Your grocery spend stays under $500/month so you capture the full 3% rate.',
        ],
        chooseB: [
            'You drive regularly and link Petro-Canada for 3¢/L off, or bank with RBC and spend heavily outside groceries.',
        ],
    },
    {
        slug: 'cibc-dividend-visa-vs-td-cash-back-visa',
        cardA: 'cibc-dividend-visa-card',
        cardB: 'td-cash-back-visa-card',
        shortA: 'CIBC Dividend Visa',
        shortB: 'TD Cash Back Visa',
        category: 'No-Fee & Everyday',
        angle: '$0 Visa cash-back cards from CIBC and TD: CIBC pays 2% on groceries and 1% on gas/dining/transit/bills, while TD pays 1% across groceries, gas, and recurring bills.',
        chooseA: [
            'You want double the grocery return (2% vs 1%) plus 1% on dining and transit for $0 annual fee.',
        ],
        chooseB: [
            'You already hold all your banking at TD and want one login without opening a separate CIBC profile.',
        ],
    },
    {
        slug: 'cibc-dividend-visa-vs-scotia-momentum-no-fee-visa',
        cardA: 'cibc-dividend-visa-card',
        cardB: 'scotia-momentum-no-fee-visa-card',
        shortA: 'CIBC Dividend Visa',
        shortB: 'Scotia Momentum No-Fee Visa',
        category: 'No-Fee & Everyday',
        angle: 'Two $0 Big-5 cash-back Visas: CIBC’s 2% groceries + 1% gas/dining/transit/bills versus Scotiabank’s 1% on groceries, gas, drugstores & recurring bills.',
        chooseA: [
            'You want 2% back on groceries (double Scotiabank’s 1%) and anytime cash-back redemption.',
        ],
        chooseB: [
            'You bank with Scotiabank or spend regularly at pharmacies/drugstores and want an introductory balance-transfer promo.',
        ],
    },
    {
        slug: 'simplii-financial-cash-back-visa-vs-simplycash-amex',
        cardA: 'simplii-financial-cash-back-visa',
        cardB: 'simplycash-card-from-american-express',
        shortA: 'Simplii Cash Back Visa',
        shortB: 'SimplyCash Amex',
        category: 'No-Fee & Everyday',
        angle: 'Category specialist ($0 Visa: 4% restaurants, 1.5% gas/groceries/drugstores) versus flat-rate specialist ($0 Amex: 2% groceries/gas, 1.25% everywhere else).',
        chooseA: [
            'Restaurants, cafés, and bars are a major spend category (4% back) and you need Visa acceptance outside Quebec.',
        ],
        chooseB: [
            'You spend heavily on general everyday purchases (1.25% vs Simplii’s 0.5%), live in Quebec, or don’t want a Simplii bank account.',
        ],
    },
    {
        slug: 'amex-green-vs-tangerine-money-back',
        cardA: 'american-express-green-card',
        cardB: 'tangerine-money-back-credit-card',
        shortA: 'Amex Green Card',
        shortB: 'Tangerine Money-Back',
        category: 'No-Fee & Everyday',
        angle: '$0 transferable Membership Rewards card (1x everywhere, keeps MR alive for $0) versus $0 Mastercard paying 2% cash back in 2–3 chosen categories.',
        chooseA: [
            'You want a $0 card that earns transferable Aeroplan/Membership Rewards points or keeps an existing MR balance active.',
        ],
        chooseB: [
            'You want higher everyday cash back (2% in top categories), Mastercard acceptance at Costco/Loblaws, and zero points complexity.',
        ],
    },
    // --- Wave 2: Travel & Airline (+10) ---
    {
        slug: 'amex-aeroplan-card-vs-amex-cobalt',
        cardA: 'american-express-aeroplan-card',
        cardB: 'american-express-cobalt-card',
        shortA: 'Amex Aeroplan Card',
        shortB: 'Amex Cobalt',
        category: 'Travel & Airline',
        angle: 'Direct Aeroplan cobrand with free Air Canada first checked bags & preferred flight pricing ($120–$150) versus 5x Membership Rewards on groceries & dining ($191.88/yr) that transfer 1:1 to Aeroplan.',
        chooseA: [
            'You fly Air Canada with checked bags and want the free first checked bag perk for you and up to 8 companions.',
            'You want preferred Aeroplan flight pricing and a lower annual fee than Cobalt.',
        ],
        chooseB: [
            'You earn far more Aeroplan points every month through 5x groceries and dining (Cobalt earns 5x vs 1.5x dining / 1x groceries).',
            'You want flexible points that also transfer to Avios, Flying Blue, and Marriott Bonvoy.',
        ],
    },
    {
        slug: 'cibc-aeroplan-visa-infinite-vs-rbc-avion-visa-infinite',
        cardA: 'cibc-aeroplan-visa-infinite-card',
        cardB: 'rbc-avion-visa-infinite',
        shortA: 'CIBC Aeroplan Visa Infinite',
        shortB: 'RBC Avion Visa Infinite',
        category: 'Travel & Airline',
        angle: 'Air Canada specialist (free checked bags, 1.5x groceries/gas/Air Canada, NEXUS credit) versus airline-agnostic RBC Avion (fixed flight chart + WestJet/Avios/AAdvantage transfers).',
        chooseA: [
            'You fly Air Canada regularly and will save $70+ per round trip on free first checked bags.',
            'You want higher everyday earn rates on groceries and gas (1.5x vs Avion’s 1x).',
        ],
        chooseB: [
            'You fly multiple airlines (WestJet, Porter, British Airways, American) and don’t want to be locked into Air Canada.',
            'You want a slightly lower $120 annual fee and RBC’s Air Travel Redemption Schedule.',
        ],
    },
    {
        slug: 'cibc-aeroplan-visa-infinite-vs-cibc-aventura-visa-infinite',
        cardA: 'cibc-aeroplan-visa-infinite-card',
        cardB: 'cibc-aventura-visa-infinite-card',
        shortA: 'CIBC Aeroplan Visa Infinite',
        shortB: 'CIBC Aventura Visa Infinite',
        category: 'Travel & Airline',
        angle: 'CIBC’s two $139 travel Visas side by side: Aeroplan points + free Air Canada checked bags versus flexible Aventura points + 4 complimentary airport lounge passes.',
        chooseA: [
            'You fly Air Canada with checked bags and collect Aeroplan points for Star Alliance award flights.',
        ],
        chooseB: [
            'You want 4 free DragonPass airport lounge visits per year and flexible flight-chart redemptions on any airline.',
        ],
    },
    {
        slug: 'td-aeroplan-visa-infinite-vs-td-first-class-travel',
        cardA: 'td-aeroplan-visa-infinite-card',
        cardB: 'td-first-class-travel-visa-infinite-card',
        shortA: 'TD Aeroplan Visa Infinite',
        shortB: 'TD First Class Travel',
        category: 'Travel & Airline',
        angle: 'TD’s two $139 flagship travel Visas: Aeroplan points + free Air Canada checked bags + NEXUS credit versus TD Rewards + $100 annual Expedia for TD credit + 3% groceries/dining.',
        chooseA: [
            'You fly Air Canada and want free checked bags, preferred Aeroplan pricing, and high-upside airline points.',
        ],
        chooseB: [
            'You prefer flexible hotel/flight bookings on Expedia for TD, higher grocery/dining/bill earn rates, and the $100 annual travel credit.',
        ],
    },
    {
        slug: 'td-aeroplan-visa-infinite-vs-scotiabank-passport-visa-infinite',
        cardA: 'td-aeroplan-visa-infinite-card',
        cardB: 'scotiabank-passport-visa-infinite-plus-card',
        shortA: 'TD Aeroplan Visa Infinite',
        shortB: 'Scotiabank Passport Visa Infinite +',
        category: 'Travel & Airline',
        angle: 'Air Canada perks (free checked bags, NEXUS credit, 1.5x groceries/gas) versus international travel perks (0% FX fees, 6 airport lounge passes, 25-day travel medical).',
        chooseA: [
            'You fly Air Canada often with checked luggage and redeem Aeroplan points for high-value flights.',
        ],
        chooseB: [
            'You travel outside Canada regularly and want 0% foreign transaction fees plus 6 complimentary lounge visits.',
        ],
    },
    {
        slug: 'westjet-rbc-world-elite-vs-rbc-avion-visa-infinite',
        cardA: 'westjet-rbc-world-elite-mastercard',
        cardB: 'rbc-avion-visa-infinite',
        shortA: 'WestJet RBC World Elite',
        shortB: 'RBC Avion Visa Infinite',
        category: 'Travel & Airline',
        angle: 'RBC’s WestJet cobrand ($139 Mastercard: free checked bags, companion voucher, 2x groceries/gas/transit, 1.5x base) versus RBC’s flexible Avion Visa ($120, converts to WestJet or any airline).',
        chooseA: [
            'You fly WestJet every year (especially from Western Canada) and use the free checked bag, companion voucher, and Costco Mastercard acceptance.',
        ],
        chooseB: [
            'You want airline flexibility across WestJet, Air Canada, and international carriers plus lower $60k Visa Infinite income rules.',
        ],
    },
    {
        slug: 'westjet-rbc-world-elite-vs-westjet-rbc-mastercard',
        cardA: 'westjet-rbc-world-elite-mastercard',
        cardB: 'westjet-rbc-mastercard',
        shortA: 'WestJet RBC World Elite',
        shortB: 'WestJet RBC Mastercard',
        category: 'Travel & Airline',
        angle: 'Premium $139 WestJet Mastercard (free checked bags, companion voucher, 2x groceries/gas/WestJet, 1.5x base) versus entry $39 WestJet card with no $80k income hurdle.',
        chooseA: [
            'You meet World Elite income ($80k personal / $150k household) — even one WestJet round trip with a checked bag pays for the fee gap.',
        ],
        chooseB: [
            'You don’t meet World Elite income requirements and want a $39 way to earn WestJet points on a Mastercard.',
        ],
    },
    {
        slug: 'bmo-ascend-world-elite-vs-rbc-avion-visa-infinite',
        cardA: 'bmo-ascend-world-elite-mastercard',
        cardB: 'rbc-avion-visa-infinite',
        shortA: 'BMO Ascend World Elite',
        shortB: 'RBC Avion Visa Infinite',
        category: 'Travel & Airline',
        angle: 'BMO’s $150 travel Mastercard (4 free lounge visits, 5x travel, 3x dining/entertainment/bills) versus RBC’s $120 Avion Visa (fixed flight chart + airline transfers).',
        chooseA: [
            'You want 4 complimentary airport lounge passes, Mastercard acceptance at Costco, and higher everyday dining/bill earn rates.',
        ],
        chooseB: [
            'You want higher cents-per-point upside via RBC’s Air Travel Redemption Schedule and airline transfer partners (1¢ floor vs BMO’s 0.67¢).',
        ],
    },
    {
        slug: 'bmo-ascend-world-elite-vs-cibc-aventura-visa-infinite',
        cardA: 'bmo-ascend-world-elite-mastercard',
        cardB: 'cibc-aventura-visa-infinite-card',
        shortA: 'BMO Ascend World Elite',
        shortB: 'CIBC Aventura Visa Infinite',
        category: 'Travel & Airline',
        angle: 'Two mid-tier lounge cards with 4 free DragonPass visits: BMO’s Mastercard ($150, 0.67¢/pt flat travel) versus CIBC’s Visa ($139, NEXUS credit + Aventura flight chart).',
        chooseA: [
            'You prefer Mastercard acceptance (Costco), high travel/dining/bill multipliers, and simple 150-pts-$1 travel redemptions.',
        ],
        chooseB: [
            'You want a NEXUS fee rebate, lower $60k Visa Infinite income rules, and higher flight-chart redemption value.',
        ],
    },
    {
        slug: 'marriott-bonvoy-amex-vs-amex-gold-rewards',
        cardA: 'marriott-bonvoy-american-express-card',
        cardB: 'american-express-gold-rewards-card',
        shortA: 'Marriott Bonvoy Amex',
        shortB: 'Amex Gold Rewards',
        category: 'Travel & Airline',
        angle: 'Dedicated hotel card ($120/yr, annual 35,000-pt Free Night Award, 5x Marriott, 2x everywhere) versus flexible travel card ($250/yr, $100 travel credit, 4 lounge visits, transferable MR points).',
        chooseA: [
            'You stay at Marriott hotels at least once a year so the annual 35,000-point Free Night Award easily clears the $120 fee.',
            'You want a simple 2x base earn rate in Bonvoy points and $0 supplementary cards.',
        ],
        chooseB: [
            'You want flexible points (Aeroplan, Avios, Bonvoy), 4 Plaza Premium lounge passes, and stronger travel insurance.',
        ],
    },
    // --- Wave 2: Premium & Lounges (+6) ---
    {
        slug: 'amex-platinum-vs-td-aeroplan-visa-infinite-privilege',
        cardA: 'the-platinum-card',
        cardB: 'td-aeroplan-visa-infinite-privilege-credit-card',
        shortA: 'Amex Platinum',
        shortB: 'TD Aeroplan Infinite Privilege',
        category: 'Premium & Lounges',
        angle: 'Canada’s $799 luxury lifestyle & global lounge card (Centurion/Priority Pass, $200 travel + $200 dining credits, hotel Gold status) versus $599 Air Canada flagship (Maple Leaf Lounges, Priority airport perks, Visa acceptance).',
        chooseA: [
            'You fly multiple airlines worldwide, stay at luxury hotels (Fine Hotels + Resorts), and maximize the $400 in annual travel & dining credits.',
        ],
        chooseB: [
            'You fly Air Canada primarily and value Maple Leaf Lounges, Zone 2 boarding, free checked bags, Worldwide Companion Pass, and Visa acceptance.',
        ],
    },
    {
        slug: 'amex-platinum-vs-amex-aeroplan-reserve',
        cardA: 'the-platinum-card',
        cardB: 'american-express-aeroplan-reserve-card',
        shortA: 'Amex Platinum',
        shortB: 'Amex Aeroplan Reserve',
        category: 'Premium & Lounges',
        angle: 'Amex’s two ultra-premium metal cards: $799 Platinum (global lounges, hotel status, $400 annual credits, transferable MR) versus $599 Aeroplan Reserve (Maple Leaf Lounges, Air Canada priority perks, companion pass).',
        chooseA: [
            'You fly many different airlines and want Centurion + Priority Pass + Plaza Premium lounges plus Marriott/Hilton Gold status.',
        ],
        chooseB: [
            'You fly Air Canada regularly and want Maple Leaf Lounges, free checked bags, priority check-in/boarding, and SQC/status boosts.',
        ],
    },
    {
        slug: 'amex-aeroplan-reserve-vs-cibc-aeroplan-visa-infinite-privilege',
        cardA: 'american-express-aeroplan-reserve-card',
        cardB: 'cibc-aeroplan-visa-infinite-privilege-card',
        shortA: 'Amex Aeroplan Reserve',
        shortB: 'CIBC Aeroplan Infinite Privilege',
        category: 'Premium & Lounges',
        angle: 'Both $599 cards unlock Maple Leaf Lounges, Zone 2 boarding, and free Air Canada bags — Amex skips the $150k income floor and earns 3x Air Canada / 2x dining, while CIBC adds Visa acceptance + 6 DragonPass visits.',
        chooseA: [
            'You don’t meet the $150,000 personal / $200,000 household Visa Infinite Privilege income requirement, or spend heavily on Air Canada (3x) and dining (2x).',
        ],
        chooseB: [
            'You meet Privilege income rules and want universal Visa acceptance plus 6 annual DragonPass lounge visits outside Air Canada’s network.',
        ],
    },
    {
        slug: 'bmo-eclipse-visa-infinite-privilege-vs-td-aeroplan-visa-infinite-privilege',
        cardA: 'bmo-eclipse-visa-infinite-privilege-card',
        cardB: 'td-aeroplan-visa-infinite-privilege-credit-card',
        shortA: 'BMO eclipse Infinite Privilege',
        shortB: 'TD Aeroplan Infinite Privilege',
        category: 'Premium & Lounges',
        angle: 'Two $599 Visa Infinite Privilege cards: BMO’s $200 lifestyle credit + 5x everyday categories (~3.3% value) + 6 DragonPass visits versus TD’s Air Canada Maple Leaf Lounges, checked bags & companion pass.',
        chooseA: [
            'You want an easy $200 annual lifestyle credit and high everyday earn rates across groceries, dining, gas, drugstores, and travel without tying yourself to Air Canada.',
        ],
        chooseB: [
            'You fly Air Canada often and get hundreds of dollars in value from Maple Leaf Lounges, Zone 2 boarding, checked bags, and Aeroplan points.',
        ],
    },
    {
        slug: 'cibc-aventura-visa-infinite-privilege-vs-rbc-avion-visa-infinite-privilege',
        cardA: 'cibc-aventura-visa-infinite-privilege-card',
        cardB: 'rbc-avion-visa-infinite-privilege',
        shortA: 'CIBC Aventura Infinite Privilege',
        shortB: 'RBC Avion Infinite Privilege',
        category: 'Premium & Lounges',
        angle: 'Big-bank $399–$499 Visa Infinite Privilege showdown: CIBC’s $200 annual travel credit + 6 DragonPass visits + NEXUS rebate versus RBC’s 1.25x everywhere earn + 6 DragonPass visits + private-banking perks.',
        chooseA: [
            'You want an upfront $200 annual travel credit to cut the effective annual fee and higher earn on groceries, gas, dining, and travel.',
        ],
        chooseB: [
            'You want RBC’s 1.25x flat everyday earn rate, lower $399 fee, and Avion’s flexible airline transfer partners and 2¢ business-class redemptions.',
        ],
    },
    {
        slug: 'rogers-red-world-legend-vs-rogers-red-world-elite',
        cardA: 'rogers-red-world-legend-mastercard',
        cardB: 'rogers-red-world-elite-mastercard',
        shortA: 'Rogers Red World Legend',
        shortB: 'Rogers Red World Elite',
        category: 'Premium & Lounges',
        angle: 'Rogers’ ultra-high-income World Legend tier versus the $0 Rogers Red World Elite Mastercard — comparing upgraded travel/lounge perks against the iconic $0 flat-rate card.',
        chooseA: [
            'You qualify for the higher World Legend tier and want enhanced lounge, travel insurance, and lifestyle perks on a Rogers Mastercard.',
        ],
        chooseB: [
            'You want the core 2% flat cash back (3% on Rogers bills) and Costco acceptance at $0 annual fee with standard World Elite income rules.',
        ],
    },
    // --- Wave 2: Low Interest, USD & Students (+5) ---
    {
        slug: 'national-bank-syncro-vs-desjardins-flexi-visa',
        cardA: 'national-bank-syncro-mastercard',
        cardB: 'desjardins-flexi-visa',
        shortA: 'National Bank Syncro',
        shortB: 'Desjardins Flexi Visa',
        category: 'Low Interest & Students',
        angle: 'Quebec’s two standout low-rate cards: Syncro’s variable prime + 4% (~8.90%) at $35/yr on Mastercard versus Flexi’s fixed 10.90% at $0/yr on Visa.',
        chooseA: [
            'You carry a larger balance ($2,000+) where saving ~2% in interest easily clears the $35 annual fee, or you want Mastercard acceptance.',
        ],
        chooseB: [
            'You carry a smaller occasional balance and want $0 annual fee with a fixed 10.90% rate that doesn’t jump with prime.',
        ],
    },
    {
        slug: 'national-bank-syncro-vs-mbna-true-line',
        cardA: 'national-bank-syncro-mastercard',
        cardB: 'mbna-true-line-mastercard',
        shortA: 'National Bank Syncro',
        shortB: 'MBNA True Line Mastercard',
        category: 'Low Interest & Students',
        angle: 'Ultra-low ongoing variable rate (~8.90%, $35 fee, no 0% promo) versus Canada’s top 0% 12-month balance transfer card ($0 fee, 12.99% standard rate).',
        chooseA: [
            'You plan to carry or pay down a balance over 18–36+ months without doing a promotional balance transfer.',
        ],
        chooseB: [
            'You can clear your transferred debt within 12 months at 0% (minus the 3% transfer fee) and pay $0 annual fee.',
        ],
    },
    {
        slug: 'cibc-select-visa-vs-mbna-true-line',
        cardA: 'cibc-select-visa-card',
        cardB: 'mbna-true-line-mastercard',
        shortA: 'CIBC Select Visa',
        shortB: 'MBNA True Line Mastercard',
        category: 'Low Interest & Students',
        angle: 'Two promotional balance-transfer contenders: CIBC’s 1% transfer fee + 10-month promo ($29 fee, often waived year 1) versus MBNA’s longer 12-month 0% promo ($0 fee, 3% transfer fee).',
        chooseA: [
            'You can pay off the balance within 10 months and want a lower 1% transfer fee (saving 2% upfront vs MBNA’s 3% fee).',
        ],
        chooseB: [
            'You want a full 12-month 0% window, $0 ongoing annual fee, and a lower 12.99% revert rate (vs CIBC’s 13.99%).',
        ],
    },
    {
        slug: 'bmo-us-dollar-mastercard-vs-td-us-dollar-visa',
        cardA: 'bmo-u-s-dollar-mastercard',
        cardB: 'td-u-s-dollar-visa-card',
        shortA: 'BMO U.S. Dollar Mastercard',
        shortB: 'TD U.S. Dollar Visa',
        category: 'Travel & Airline',
        angle: 'Two popular Canadian-issued USD credit cards: BMO’s US$49 Mastercard (fee rebated next year after US$3,000 spend, works at Costco) versus TD’s US$39 Visa (often rebated with TD All-Inclusive Banking).',
        chooseA: [
            'You spend US$3,000+/year so BMO rebates the US$49 fee automatically, or you want Mastercard acceptance at Costco.',
        ],
        chooseB: [
            'You already bank with TD (or hold an All-Inclusive account) and spend under US$3,000/yr where TD’s US$39 fee is cheaper.',
        ],
    },
    {
        slug: 'rbc-us-dollar-visa-gold-vs-cibc-us-dollar-aventura-gold',
        cardA: 'rbc-u-s-dollar-visa-gold',
        cardB: 'cibc-u-s-dollar-aventura-gold-visa-card',
        shortA: 'RBC U.S. Dollar Visa Gold',
        shortB: 'CIBC U.S. Dollar Aventura Gold',
        category: 'Travel & Airline',
        angle: 'The only two Canadian USD-billed credit cards that also earn travel points: RBC Avion (US$65/yr) versus CIBC Aventura (US$35/yr, often first year free).',
        chooseA: [
            'You already collect RBC Avion points and want all your U.S. dollar spend feeding your Avion account alongside RBC cross-border banking.',
        ],
        chooseB: [
            'You want a much lower US$35 annual fee (saving US$30/year) while still earning CIBC Aventura points on USD purchases.',
        ],
    },
];

export function getMatchupBySlug(slug: string): CuratedMatchup | undefined {
    return CURATED_MATCHUPS.find((m) => m.slug === slug);
}

export function getMatchupsForCard(cardSlug: string): CuratedMatchup[] {
    return CURATED_MATCHUPS.filter((m) => m.cardA === cardSlug || m.cardB === cardSlug);
}

export function getRelatedMatchups(matchup: CuratedMatchup, limit = 6): CuratedMatchup[] {
    const shared = CURATED_MATCHUPS.filter(
        (m) =>
            m.slug !== matchup.slug &&
            (m.cardA === matchup.cardA ||
                m.cardB === matchup.cardA ||
                m.cardA === matchup.cardB ||
                m.cardB === matchup.cardB),
    );
    if (shared.length >= limit) return shared.slice(0, limit);
    const sameCat = CURATED_MATCHUPS.filter(
        (m) => m.slug !== matchup.slug && m.category === matchup.category && !shared.includes(m),
    );
    return [...shared, ...sameCat].slice(0, limit);
}

// ---------------------------------------------------------------------------
// Live side-by-side comparison table, spend scenarios & FAQ generator
// ---------------------------------------------------------------------------

export interface ComparisonSpecRow {
    label: string;
    valueA: string;
    valueB: string;
    edge?: 'A' | 'B' | 'tie';
}

export interface ComparisonScenarioRow {
    id: string;
    label: string;
    monthlyLabel: string;
    ongoingA: CalculatedCardResult;
    ongoingB: CalculatedCardResult;
    year1A: CalculatedCardResult;
    year1B: CalculatedCardResult;
}

export interface ComparisonFaq {
    question: string;
    answer: string;
}

export interface BuiltComparison {
    matchup: CuratedMatchup;
    cardA: CreditCard;
    cardB: CreditCard;
    seoTitle: string;
    h1: string;
    metaDescription: string;
    specRows: ComparisonSpecRow[];
    scenarios: ComparisonScenarioRow[];
    hasRewardsMath: boolean;
    faqs: ComparisonFaq[];
}

function formatIncome(amount: number): string {
    return amount > 0 ? `$${amount.toLocaleString('en-CA')} personal` : 'None listed';
}

function formatFx(card: CreditCard): string {
    const stated = statedForeignTransactionFee(card);
    if (stated.display) return stated.display;
    return '2.5% (typical)';
}

function summarizeInsurance(text: string): string {
    if (!text.trim()) return 'Basic / none listed';
    const tags: string[] = [];
    if (/emergency medical|travel medical/i.test(text)) tags.push('Travel medical');
    if (/trip cancellation/i.test(text)) tags.push('Trip cancellation');
    if (/mobile device/i.test(text)) tags.push('Mobile device');
    if (/rental (?:car|vehicle)|collision/i.test(text)) tags.push('Rental car');
    if (/purchase (?:protection|security)/i.test(text)) tags.push('Purchase protection');
    if (tags.length > 0) return tags.join(', ');
    return text.length > 90 ? `${text.slice(0, 87).trim()}…` : text;
}

export function buildComparison(
    matchup: CuratedMatchup,
    cardA: CreditCard,
    cardB: CreditCard,
    now: Date = new Date(),
): BuiltComparison {
    const feeA = estimateWelcomeFeeMath(cardA).feeUsedForMath;
    const feeB = estimateWelcomeFeeMath(cardB).feeUsedForMath;
    const waiverA = hasFirstYearFeeWaiver(cardA);
    const waiverB = hasFirstYearFeeWaiver(cardB);
    const wbValA = offerDollarValue(cardA);
    const wbValB = offerDollarValue(cardB);
    const wbTextA = cardA.welcomeBonusValue?.trim() || welcomeOfferText(cardA) || 'None listed';
    const wbTextB = cardB.welcomeBonusValue?.trim() || welcomeOfferText(cardB) || 'None listed';
    const fxA = effectiveFxFeePercent(cardA);
    const fxB = effectiveFxFeePercent(cardB);
    const netA = cardNetwork(cardA) ?? 'Card';
    const netB = cardNetwork(cardB) ?? 'Card';
    const incA = minPersonalIncomeForCard(cardA);
    const incB = minPersonalIncomeForCard(cardB);

    const specRows: ComparisonSpecRow[] = [
        {
            label: 'Annual fee',
            valueA: waiverA ? `${cardA.annualFeeDisplay} (1st yr waived)` : cardA.annualFeeDisplay,
            valueB: waiverB ? `${cardB.annualFeeDisplay} (1st yr waived)` : cardB.annualFeeDisplay,
            edge: feeA < feeB ? 'A' : feeB < feeA ? 'B' : 'tie',
        },
        {
            label: 'Welcome bonus',
            valueA: wbTextA.length > 75 ? `${wbTextA.slice(0, 72).trim()}…` : wbTextA,
            valueB: wbTextB.length > 75 ? `${wbTextB.slice(0, 72).trim()}…` : wbTextB,
            edge: wbValA > wbValB ? 'A' : wbValB > wbValA ? 'B' : 'tie',
        },
        {
            label: 'Rewards program',
            valueA: cardA.rewardsProgram && !/^n\/?a$/i.test(cardA.rewardsProgram) ? cardA.rewardsProgram : 'None (low interest)',
            valueB: cardB.rewardsProgram && !/^n\/?a$/i.test(cardB.rewardsProgram) ? cardB.rewardsProgram : 'None (low interest)',
        },
        {
            label: 'Foreign transaction fee',
            valueA: formatFx(cardA),
            valueB: formatFx(cardB),
            edge: fxA < fxB ? 'A' : fxB < fxA ? 'B' : 'tie',
        },
        {
            label: 'Card network',
            valueA: netA,
            valueB: netB,
        },
        {
            label: 'Accepted at Costco Canada?',
            valueA: netA === 'Mastercard' ? 'Yes (in-store & online)' : 'No (Mastercard only in-store)',
            valueB: netB === 'Mastercard' ? 'Yes (in-store & online)' : 'No (Mastercard only in-store)',
            edge:
                netA === 'Mastercard' && netB !== 'Mastercard'
                    ? 'A'
                    : netB === 'Mastercard' && netA !== 'Mastercard'
                      ? 'B'
                      : 'tie',
        },
        {
            label: 'Purchase interest rate',
            valueA: cardA.purchaseInterestRateDisplay || 'Not listed',
            valueB: cardB.purchaseInterestRateDisplay || 'Not listed',
            edge:
                cardA.purchaseInterestRate > 0 && cardB.purchaseInterestRate > 0
                    ? cardA.purchaseInterestRate < cardB.purchaseInterestRate
                        ? 'A'
                        : cardB.purchaseInterestRate < cardA.purchaseInterestRate
                          ? 'B'
                          : 'tie'
                    : 'tie',
        },
        {
            label: 'Cash advance rate',
            valueA: cardA.cashAdvanceInterestRateDisplay || 'Not listed',
            valueB: cardB.cashAdvanceInterestRateDisplay || 'Not listed',
        },
        {
            label: 'Min. personal income',
            valueA: formatIncome(incA),
            valueB: formatIncome(incB),
            edge: incA < incB ? 'A' : incB < incA ? 'B' : 'tie',
        },
        {
            label: 'Key insurance',
            valueA: summarizeInsurance(cardA.insurance),
            valueB: summarizeInsurance(cardB.insurance),
        },
    ];

    // Compute 3 static Canadian spend scenarios using our Spend Calculator engine
    const scenarioPresetIds = ['light-spender', 'balanced', 'family-costco'] as const;
    const isRogersPair = cardA.slug.startsWith('rogers-') || cardB.slug.startsWith('rogers-');
    const scenarios: ComparisonScenarioRow[] = [];

    for (const pid of scenarioPresetIds) {
        const preset = SPEND_PRESETS.find((p) => p.id === pid);
        if (!preset) continue;
        const baseInputs = defaultSpendCalcInputs();
        baseInputs.spend = { ...preset.spend };
        // Keep primaryGrocer mixed for fair baseline apples-to-apples unless comparing Costco-specific pair
        baseInputs.primaryGrocer = 'mixed';
        baseInputs.isRogersCustomer = isRogersPair;

        const ongoingA = calculateCardValue(cardA, { ...baseInputs, horizon: 'ongoing' }, now);
        const ongoingB = calculateCardValue(cardB, { ...baseInputs, horizon: 'ongoing' }, now);
        const year1A = calculateCardValue(cardA, { ...baseInputs, horizon: 'year1' }, now);
        const year1B = calculateCardValue(cardB, { ...baseInputs, horizon: 'year1' }, now);

        if (ongoingA && ongoingB && year1A && year1B) {
            const monthly = Object.values(preset.spend).reduce((s, v) => s + v, 0);
            scenarios.push({
                id: preset.id,
                label: preset.id === 'family-costco' ? 'Higher household spend' : preset.label,
                monthlyLabel: `${formatCurrency(monthly)}/mo (${formatCurrency(monthly * 12)}/yr)`,
                ongoingA,
                ongoingB,
                year1A,
                year1B,
            });
        }
    }

    const hasRewardsMath = scenarios.length > 0;
    const everydayScenario = scenarios.find((s) => s.id === 'balanced') ?? scenarios[0];

    // Build SEO title (keep crisp ~55–68 chars)
    const candidateLong = `${matchup.shortA} vs ${matchup.shortB} (2027): Which Is Better?`;
    const seoTitle =
        candidateLong.length <= 64
            ? candidateLong
            : `${matchup.shortA} vs ${matchup.shortB} (2027) Compared`;
    const h1 = `${cardA.creditCardName} vs ${cardB.creditCardName}`;
    const metaDescription = `${matchup.shortA} vs ${matchup.shortB} in Canada (2027): compare annual fees (${cardA.annualFeeDisplay} vs ${cardB.annualFeeDisplay}), earn rates, FX fees, insurance, and real annual dollar rewards.`;

    // Build transparent, fact-backed FAQs
    const faqs: ComparisonFaq[] = [];

    if (hasRewardsMath && everydayScenario) {
        const winner =
            everydayScenario.ongoingA.netValue >= everydayScenario.ongoingB.netValue
                ? { win: matchup.shortA, val: everydayScenario.ongoingA.netValue, lose: matchup.shortB, loseVal: everydayScenario.ongoingB.netValue }
                : { win: matchup.shortB, val: everydayScenario.ongoingB.netValue, lose: matchup.shortA, loseVal: everydayScenario.ongoingA.netValue };
        faqs.push({
            question: `Which is better in 2027: ${matchup.shortA} or ${matchup.shortB}?`,
            answer: `On a typical $2,100/month Canadian budget at conservative point floors, ${winner.win} comes out ahead in ongoing annual net value (${formatCurrency(Math.round(winner.val))}/yr vs ${formatCurrency(Math.round(winner.loseVal))}/yr for ${winner.lose}). Your own winner depends on where you buy groceries, whether you travel abroad, and how you redeem points — test your exact numbers in the spend comparator on this page.`,
        });
    } else {
        faqs.push({
            question: `Which is better in 2027: ${matchup.shortA} or ${matchup.shortB}?`,
            answer: `${matchup.angle} Compare their annual fees (${cardA.annualFeeDisplay} vs ${cardB.annualFeeDisplay}) and purchase interest rates (${cardA.purchaseInterestRateDisplay || 'not listed'} vs ${cardB.purchaseInterestRateDisplay || 'not listed'}) in the table above.`,
        });
    }

    faqs.push({
        question: `What is the annual fee difference between ${matchup.shortA} and ${matchup.shortB}?`,
        answer:
            feeA === feeB
                ? `Both cards list the same ongoing annual fee of ${cardA.annualFeeDisplay}.${waiverA || waiverB ? ' Check the welcome offer section for any current first-year fee rebate.' : ''}`
                : `${matchup.shortA} lists an annual fee of ${cardA.annualFeeDisplay} while ${matchup.shortB} lists ${cardB.annualFeeDisplay} — a difference of ${formatCurrency(Math.abs(feeA - feeB))} per year.`,
    });

    faqs.push({
        question: `Can you use ${matchup.shortA} or ${matchup.shortB} at Costco Canada?`,
        answer:
            netA === 'Mastercard' && netB === 'Mastercard'
                ? `Yes — both ${matchup.shortA} and ${matchup.shortB} run on the Mastercard network, so both work in-store at Costco warehouses in Canada and on Costco.ca.`
                : netA === 'Mastercard'
                  ? `Only ${matchup.shortA} works in-store at Costco Canada (it is a Mastercard). ${matchup.shortB} is a ${netB} card and is not accepted inside Costco warehouses.`
                  : netB === 'Mastercard'
                    ? `Only ${matchup.shortB} works in-store at Costco Canada (it is a Mastercard). ${matchup.shortA} is a ${netA} card and is not accepted inside Costco warehouses.`
                    : `Neither card works inside Costco warehouses in Canada (Costco only accepts Mastercard in-store, while these are ${netA} and ${netB} cards).`,
    });

    faqs.push({
        question: `Do ${matchup.shortA} or ${matchup.shortB} charge foreign transaction fees?`,
        answer:
            fxA === 0 && fxB === 0
                ? `No — both ${matchup.shortA} and ${matchup.shortB} waive the standard 2.5% foreign transaction fee on non-CAD purchases.`
                : fxA === 0
                  ? `${matchup.shortA} charges 0% foreign transaction fees, while ${matchup.shortB} charges ${formatFx(cardB)} — saving $25 per $1,000 spent abroad with ${matchup.shortA}.`
                  : fxB === 0
                    ? `${matchup.shortB} charges 0% foreign transaction fees, while ${matchup.shortA} charges ${formatFx(cardA)} — saving $25 per $1,000 spent abroad with ${matchup.shortB}.`
                    : `${matchup.shortA} charges ${formatFx(cardA)} and ${matchup.shortB} charges ${formatFx(cardB)} on foreign currency purchases. If you spend heavily abroad, see our no foreign transaction fee cards list.`,
    });

    return {
        matchup,
        cardA,
        cardB,
        seoTitle,
        h1,
        metaDescription,
        specRows,
        scenarios,
        hasRewardsMath,
        faqs,
    };
}
