import type { CreditCard } from './types';

export const HUB_SLUGS = [
    'travel',
    'cash-back',
    'no-annual-fee',
    'students',
    'rewards',
    'groceries',
    'low-interest',
    'us-dollar',
    'premium',
    'aeroplan',
    'scene-plus',
    'airport-lounge',
    'dining',
    'gas',
    'costco',
    'first-year-free',
    'balance-transfer',
    'travel-insurance',
    'recurring-bills',
    'mobile-insurance',
    'no-income-requirement',
    'newcomers',
    'westjet',
    'hotel',
] as const;

export type HubSlug = (typeof HUB_SLUGS)[number];

export interface HubDefinition {
    slug: HubSlug;
    title: string;
    h1: string;
    description: string;
    intro: string;
    navLabel: string;
    teaser: string;
    /** Short pointer to the companion "how to choose" guide, shown under the intro. Inline markdown links allowed. */
    guideNote?: string;
    /** Longer buying advice shown under the card list. Inline markdown links allowed. */
    analysis?: { heading: string; body: string }[];
    faqs?: { question: string; answer: string }[];
}

const KNOWN_CATEGORY = /^(rewards|cash\s*back|cashback|travel|low\s*interest|student|business|us)$/i;
const TRAVEL_CATEGORY = /travel/i;
const TRAVEL_PROGRAM =
    /aeroplan|aventura|avion|westjet|marriott|bonvoy|passport|viporter|odyssey|air\s*miles/i;
const CASH_BACK_CATEGORY = /cash[\s-]?back|cashback|money[\s-]?back/i;
const STUDENT_CATEGORY = /student/i;
const REWARDS_CATEGORY = /rewards/i;
const LOW_INTEREST_CATEGORY = /low\s*interest|low\s*rate/i;
const LOW_INTEREST_NAME = /low\s*(interest|rate)|preferred\s*rate/i;
const US_CATEGORY = /^us$/i;
const US_DOLLAR_NAME = /u\.?s\.?\s*dollar/i;
const GROCERY_WORD = /grocer(?:y|ies)/i;
const GROCERY_BANNER = /\bsobeys\b|\bsafeway\b|\bfreshco\b|\bfoodland\b|\bpc\s*optimum\b/i;
const GROCERY_FOCUSED_NAME =
    /\bcostco\b|\btriangle\b|\btangerine money-back\b|\bpc\s+(mastercard|world)|pc financial/i;
const PREMIUM_ANNUAL_FEE_CAD = 120;
const PREMIUM_TIER_NAME =
    /infinite\s*privilege|world\s*elite|world\s*legend|\breserve\b|\bascend\b|visa\s*infinite|the platinum card|odyssey visa infinite privilege/i;
const BASIC_CASH_BACK_NAME = /simplii financial cash back|simplycash card from/i;

export const HUBS: HubDefinition[] = [
    {
        slug: 'travel',
        title: 'Best Travel Credit Cards in Canada (2027), Compared',
        h1: 'Best Travel Credit Cards in Canada (2027)',
        description:
            'Compare the best travel credit cards in Canada for 2027: Aeroplan, WestJet, hotel and flexible points cards, with annual fees, welcome bonuses and reviews.',
        intro:
            'Choosing a travel credit card in Canada usually comes down to how you fly and how you redeem points. Airline-branded cards can be a strong fit if you already use that program, while hotel and flexible rewards cards may suit mixed travel. Weigh the annual fee against welcome bonuses, travel insurance, and lounge or companion benefits before you apply. The cards below are categorized as travel or earn a well-known travel rewards program.',
        navLabel: 'Travel',
        teaser: 'Airline, hotel, and flexible travel rewards',
        analysis: [
            {
                heading: "How to narrow the list",
                body: "Start with how you fly. If you mostly fly Air Canada, an Aeroplan card adds airline perks such as a free first checked bag on many of the mid-tier cards, which can be worth more than the points. If you fly WestJet out of Calgary or Vancouver, a WestJet card is the natural fit. If you travel on different airlines or want hotels too, flexible points such as Amex Membership Rewards or RBC Avion let you choose later.",
            },
            {
                heading: "Check the insurance, not just the points",
                body: "Travel insurance is where these cards differ most, and it's easy to miss. Some cards include travel medical, trip cancellation and trip interruption; others list only rental car and baggage cover. The age limits matter as well. Several cards shorten travel medical cover for travellers 65 and older to just a few days. Read the card page's insurance section, and confirm it against the certificate on the issuer's site before you skip separate coverage.",
            },
            {
                heading: "A quick example",
                body: "A couple flying Air Canada round trip with one checked bag each pays for four bag fees per trip. On a card with a free first checked bag, that saving alone can cover a mid-range annual fee after one or two trips a year. If you only travel carry-on, that perk is worth nothing to you, and a no-fee card or a flexible points card may do more.",
            },
            {
                heading: "Common mistakes",
                body: "Paying a premium fee for lounge access you'll use once a year, ignoring foreign transaction fees (most cards charge about 2.5% on foreign spending; a few don't), and chasing a welcome bonus with spend you wouldn't otherwise put on the card. Bonuses and perks change, so check the issuer's page before you apply.",
            },
        ],
    },
    {
        slug: 'cash-back',
        title: 'Best Cash Back Credit Cards in Canada (2027): No-Fee Picks',
        h1: 'Best Cash Back Credit Cards in Canada (2027)',
        description:
            'The best cash back credit cards in Canada for 2027, including no annual fee cash back cards and premium picks. Compare earn rates, fees and welcome bonuses.',
        intro:
            'Cash back credit cards return a percentage of what you spend, typically as a statement credit. They are often the simplest rewards option in Canada if you would rather not track points or airline programs. Compare bonus categories such as groceries and gas, how cash back is redeemed, and whether a higher annual fee is worth the extra earning rate. No annual fee cash back cards sit in the same list as paid ones, so check the annual fee on each card. This list includes every cash back card we currently track.',
        navLabel: 'Cash Back',
        guideNote:
            'Not sure whether category or flat-rate cash back fits your spending? Read [how to choose a cash back credit card](/guides/best-cash-back-credit-cards-canada/) for caps, merchant codes and the year-two fee test.',
        teaser: 'Statement credits on everyday spending',
    },
    {
        slug: 'no-annual-fee',
        title: 'Best No Fee Credit Cards in Canada (2027): $0 Annual Fee',
        h1: 'Best No Annual Fee Credit Cards in Canada (2027)',
        description:
            'Compare the best no fee credit cards in Canada for 2027. Every card here lists a $0 annual fee: cash back, rewards and travel options with full reviews.',
        intro:
            'No annual fee credit cards charge $0 per year to keep the account open. That can make them a practical everyday card, a student option, or a complement to a premium travel card. Compare earning rates, welcome bonuses, and purchase interest rates — a $0 fee does not automatically mean the best overall value. The cards below currently list a $0 annual fee.',
        navLabel: 'No Annual Fee',
        teaser: 'Cards that currently list a $0 annual fee',
        guideNote:
            'Deciding which kind of $0 card to open first? Read [how to choose a no-annual-fee credit card](/guides/best-no-annual-fee-credit-cards-canada/) for eligibility, welcome-bonus rules and when a paid card wins.',
    },
    {
        slug: 'students',
        title: 'Best Student Credit Cards in Canada (2027), Compared',
        h1: 'Best Student Credit Cards in Canada (2027)',
        description:
            'Compare the best student credit cards in Canada for 2027. See no-fee and student versions of cash back, travel, and rewards cards with current fees.',
        intro:
            'Student credit cards in Canada are usually built for thinner credit files and often carry no annual fee. Many are student versions of cash-back or travel cards, with similar earn rates and lower or waived fees. Compare how you qualify, whether the card reports to the credit bureau, and if you can keep the product after graduation. The cards below currently list Student as the category, or include student in the card name.',
        navLabel: 'Students',
        teaser: 'Student versions of cash back, travel, and rewards cards',
        analysis: [
            {
                heading: "Who a student card is for",
                body: "A student card is for someone in a Canadian college, university or other post-secondary program who wants to start a credit history without paying an annual fee. Most of the student cards listed here charge $0 a year, and several say there's no minimum income requirement, which matters when your income is a part-time job. International students can apply for some of them, though credit limits are usually lower; check each issuer's page for the current rules.",
            },
            {
                heading: "How to choose",
                body: "Pick the card from the bank you already use. Having your chequing account and your card at the same bank makes paying in full easier and can help with approval. Then look at where your money actually goes. If most of it is groceries, a card that pays more on groceries (such as the BMO CashBack student card at 3%, or the CIBC Dividend student card at 2%) will do more than a travel points card. If you go home by plane at Christmas, an Aeroplan student card earns points on that flight and on everyday spending.\n\nThink about the long run too. A student card is meant to become your regular card after you graduate, and the age of that account helps your credit score. Ask the bank what the card converts to when you finish school.",
            },
            {
                heading: "A worked example",
                body: "A student spending $250 a month on groceries earns about $90 a year at 3% cash back, compared with about $15 at 0.5%. That's real money on a student budget, but it's tiny next to interest. A $1,000 balance carried for a year at around 22% costs roughly $220, more than double what the card earns.",
            },
            {
                heading: "Pitfalls to watch",
                body: "Don't apply for several cards in the same month: each application adds a hard inquiry to a thin file. Keep your balance well under the credit limit, ideally below about 30%, because high use relative to the limit can pull a new score down. Set up an automatic payment for at least the minimum so one missed due date doesn't cost you a late payment on your file. And watch for student cards that charge a fee; Scotiabank lists student versions with a $29 or $49 fee, so make sure the extra features are worth it.",
            },
        ],
        faqs: [
            {
                question: "Can I get a student credit card with no income?",
                answer: "Several student cards on this page list no minimum income, and the CIBC student cards say Canadian students can get limits of up to $5,000. Approval still depends on the bank's checks, so confirm the requirements on the issuer's page.",
            },
            {
                question: "Will a student card build my credit?",
                answer: "Yes, if you use it a little each month and pay on time. Canadian card issuers report to the credit bureaus, and a long, clean payment history is one of the biggest factors in your score.",
            },
        ],
    },
    {
        slug: 'rewards',
        title: 'Best Rewards Credit Cards in Canada (2027), Compared',
        h1: 'Best Rewards Credit Cards in Canada (2027)',
        description:
            'Compare the best rewards credit cards in Canada for 2027. See Visa and Mastercard points cards side by side with annual fees, welcome bonuses and reviews.',
        intro:
            'Rewards credit cards earn points you can redeem for travel, merchandise, or statement credits, rather than automatic cash back. In Canada that includes Membership Rewards, Scene+, Avion, Aventura, and store programs such as PC Optimum. Compare welcome bonuses, annual fees, and whether you will actually use the redemption options. This list includes every points-based rewards card we currently track.',
        navLabel: 'Rewards',
        teaser: 'Points you can redeem for travel or everyday purchases',
    },
    {
        slug: 'groceries',
        title: 'Best Grocery Credit Cards in Canada (2027), Compared',
        h1: 'Best Grocery Credit Cards in Canada (2027)',
        description:
            'Compare the best grocery credit cards in Canada for 2027: PC Optimum, Costco and cash back cards that earn more at the supermarket, with fees and reviews.',
        intro:
            'Grocery credit cards pay a higher rate on supermarket spending than on general purchases. Some return cash back in grocery categories; others earn PC Optimum, Scene+ at Sobeys-family stores, or Costco-focused cash back. Compare annual fees against how much you spend on groceries, and whether a store or club membership is required. The cards below currently list grocery as a bonus earn category or belong to a grocery-focused program.',
        navLabel: 'Groceries',
        teaser: 'Higher earn on supermarket and grocery-store spending',
    },
    {
        slug: 'low-interest',
        title: 'Best Low Interest Credit Cards in Canada (2027), Compared',
        h1: 'Best Low Interest Credit Cards in Canada (2027)',
        description:
            'Looking for a low interest credit card? Compare the best low interest credit cards in Canada for 2027 by purchase rate, annual fee and balance transfer terms.',
        intro:
            'Low interest credit cards charge a lower purchase rate than typical Canadian cards, which can matter if you sometimes carry a balance. Rewards are usually modest compared with cash-back or travel cards. Compare the annual fee against the rate difference, and whether a promotional rate expires. The cards below are the low-interest cards we currently track.',
        navLabel: 'Low Interest',
        teaser: 'Lower purchase rates if you carry a balance',
        guideNote:
            'Not sure you need a low interest credit card at all? Read [low interest vs rewards credit cards](/guides/low-interest-vs-rewards-credit-cards-canada/) for the break-even and a payoff strategy.',
        analysis: [
            {
                heading: "Who a low interest card is for",
                body: "A low interest card is for people who sometimes carry a balance, or who want a backup card for a large purchase they'll pay off over a few months. If you pay your statement in full every month, the purchase rate never applies and a rewards card will almost always leave you better off. Be honest about which group you're in, because that decides everything else.",
            },
            {
                heading: "How to choose",
                body: "Compare the purchase interest rate first, then the annual fee. The cards on this page range from no-fee options such as the Desjardins Flexi Visa and MBNA True Line, at roughly 11% to 13%, to cards with fees of about $20 to $39 and rates from about 9% to 14%. Some are variable: the National Bank Syncro lists prime plus 4%, so its rate moves with the Bank of Canada. Also check the cash advance rate. Some low-rate cards keep it low, while others charge close to 25% on cash advances, which is no different from a regular card.",
            },
            {
                heading: "A worked example",
                body: "Carrying an average balance of $3,000 for a year at about 21% costs roughly $630 in interest. At about 13%, the same balance costs roughly $390, a saving of about $240. Subtract a $29 annual fee and you're still about $210 ahead. On a $500 balance, the saving is only about $40, so a no-fee low-rate card is the better fit.",
            },
            {
                heading: "Pitfalls to watch",
                body: "A low rate is still interest. Paying only the minimum on a 13% card can stretch a balance out for years. Promotional balance transfer rates usually come with a transfer fee and expire, after which the regular rate applies. Variable-rate cards go up when the prime rate goes up. Most low interest cards earn little or nothing in rewards, so once the balance is cleared it can make sense to move everyday spending to a rewards card and keep this one for emergencies. Check the issuer's page for the current rate and any balance transfer terms before you apply.",
            },
        ],
        faqs: [
            {
                question: "Is a low interest card or a balance transfer offer better?",
                answer: "A promotional balance transfer can be cheaper for a few months, but you usually pay a transfer fee and the rate jumps when the promotion ends. A low interest card keeps its standard rate year-round, which suits a balance you'll pay down over a longer time.",
            },
            {
                question: "Does a low interest card hurt my credit?",
                answer: "No. The type of card doesn't matter to your score. What matters is paying on time and how much of your limit you're using.",
            },
        ],
    },
    {
        slug: 'us-dollar',
        title: 'Best U.S. Dollar Credit Cards in Canada (2027), Compared',
        h1: 'Best U.S. Dollar Credit Cards in Canada (2027)',
        description:
            'Compare the best U.S. dollar credit cards in Canada for 2027. See USD billing, foreign-exchange savings, fees, and rewards.',
        intro:
            'U.S. dollar credit cards issued in Canada bill in USD, which can reduce conversion fees when you spend with U.S. merchants. You typically need a U.S. dollar bank account to pay the statement. Compare annual fees, rewards, and whether the card is worth it for how often you pay in USD. The cards below are the U.S. dollar cards we currently track.',
        navLabel: 'U.S. Dollar',
        teaser: 'USD billing for U.S. spending from Canada',
        analysis: [
            {
                heading: "Who a U.S. dollar card is for",
                body: "A U.S. dollar card makes sense if you already earn, hold or spend U.S. dollars regularly: snowbirds who winter in Florida or Arizona, people who pay U.S. subscriptions or software bills, online sellers paid in USD, and cross-border shoppers who keep a U.S. dollar account at their Canadian bank. If you only cross the border once or twice a year, a no-foreign-transaction-fee card in Canadian dollars is usually simpler, because you skip the second account and the second bill.",
            },
            {
                heading: "How to choose",
                body: "Start with where your U.S. dollars come from. The statement has to be paid in USD, normally from a U.S. dollar account. If you fund that account by converting Canadian dollars at your bank, you pay a conversion spread at that point instead of on the card, so the savings shrink.\n\nNext, look at the annual fee against how much you spend. The cards on this page currently list fees of roughly $35 to $65 a year in their own currency, and the BMO U.S. Dollar Mastercard lists a fee rebate in the following year if you spend U.S. $3,000 or more. Rewards are thin across the board. The RBC U.S. Dollar Visa Gold earns Avion points on U.S. spending, the CIBC U.S. Dollar Aventura Gold earns Aventura points, and some of the others earn nothing at all. Pick on fee and convenience first, and treat rewards as a small extra.",
            },
            {
                heading: "A worked example",
                body: "Say you put U.S. $4,000 a year on a regular Canadian-dollar card. Most of those cards add a conversion markup of around 2.5%, so you'd pay roughly U.S. $100 in fees. On a U.S. dollar card with a $35 to $40 fee, the markup disappears and you come out about $60 ahead, provided your U.S. dollars didn't cost you a conversion to get. At U.S. $1,000 a year, the markup is about $25, and the annual fee wipes out the saving.",
            },
            {
                heading: "Pitfalls to watch",
                body: "Purchase interest rates on these cards sit in the low 20s, the same as most rewards cards, so carrying a balance erases any foreign-exchange savings fast. Refunds land in USD, which is good, but a payment made from a Canadian-dollar account gets converted at your bank's rate. And spending in euros or pounds on a U.S. dollar card is still a foreign-currency purchase. Check each issuer's page for the current fee and how it handles non-USD purchases.",
            },
        ],
        faqs: [
            {
                question: "Do I need a U.S. bank account for a U.S. dollar credit card?",
                answer: "In practice, yes. The statement is billed in USD, and the cleanest way to pay it is from a U.S. dollar account at the same bank. Paying from a Canadian-dollar account works at some banks, but then you're converting at the bank's rate, which defeats the point.",
            },
            {
                question: "Is a U.S. dollar card better than a no-FX-fee card?",
                answer: "It's better if you hold U.S. dollars already. If you earn in Canadian dollars and just travel south now and then, a Canadian-dollar card with no foreign transaction fee usually saves about the same with less admin, and it also works for other currencies.",
            },
        ],
    },
    {
        slug: 'premium',
        title: 'Best Premium Credit Cards in Canada (2027): Perks & Fees',
        h1: 'Best Premium Credit Cards in Canada (2027)',
        description:
            'Compare the best premium credit cards in Canada for 2027: lounge access, travel insurance, annual credits and higher earn rates, weighed against the annual fee.',
        intro:
            'Premium credit cards in Canada usually charge a higher annual fee in exchange for stronger earn rates, travel insurance, lounge access, or a larger welcome bonus. Typical names include Visa Infinite Privilege, World Elite, Reserve, and The Platinum Card. Weigh the fee against benefits you will actually use — a $150 card can be a better fit than a $599 card if you will not use the extras. The cards below currently list an annual fee of at least $120, excluding student products and basic cash-back cards that only meet the fee cut.',
        navLabel: 'Premium',
        teaser: 'Higher-fee Infinite Privilege, World Elite, and Platinum cards',
    },
    {
        slug: 'aeroplan',
        title: 'Best Aeroplan Credit Cards in Canada (2027), Compared',
        h1: 'Best Aeroplan Credit Cards in Canada (2027)',
        description:
            'Compare the best Aeroplan credit cards in Canada for 2027 across TD, CIBC, and American Express: free checked bags, Maple Leaf Lounges, welcome bonuses & annual fees.',
        intro:
            'Aeroplan credit cards are issued in Canada by TD, CIBC, and American Express across three tiers: entry cards (under $100 or $0), core mid-tier travel cards (around $139–$150), and premium metal cards ($599) with Maple Leaf Lounge access. The right pick depends on how often you fly Air Canada, whether you check a bag, and whether you also want everyday grocery or dining multipliers.',
        navLabel: 'Aeroplan',
        teaser: 'Air Canada & Star Alliance points, checked bags & lounges',
        guideNote:
            'New to Aeroplan? Read [Aeroplan for beginners in Canada](/guides/aeroplan-for-beginners-canada/) or plug your balance into our [points value calculator](/tools/points-value-calculator/?program=aeroplan).',
        analysis: [
            {
                heading: 'The three Aeroplan card tiers explained',
                body: 'Entry-level cards like the [CIBC Aeroplan Visa Card](/card/cibc-aeroplan-visa-card/) ($0) and [TD Aeroplan Visa Platinum](/card/td-aeroplan-visa-platinum-credit-card/) ($89) keep your points from expiring and unlock preferred flight pricing, but skip the free checked bag. Core cards — [TD Aeroplan Visa Infinite](/card/td-aeroplan-visa-infinite-card/), [CIBC Aeroplan Visa Infinite](/card/cibc-aeroplan-visa-infinite-card/), and the [American Express Aeroplan Card](/card/american-express-aeroplan-card/) — add a free first checked bag on Air Canada flights for you and up to eight companions on the same booking. Premium $599 cards (Visa Infinite Privilege and Amex Aeroplan Reserve) layer in Maple Leaf Lounge access, priority boarding, and a Worldwide Companion Pass after $25,000 in annual spend.',
            },
            {
                heading: 'Don’t overlook Amex Membership Rewards as an Aeroplan earner',
                body: 'If most of your spending is groceries and dining rather than Air Canada tickets, the [American Express Cobalt Card](/card/american-express-cobalt-card/) earns 5 Membership Rewards points per dollar on eats and drinks in Canada and transfers 1:1 to Aeroplan. Many Canadian travellers pair Cobalt for everyday earning with a mid-tier TD or CIBC Aeroplan Visa for the free checked bag and Visa backup where Amex isn’t accepted. Compare them side by side on [Amex Cobalt vs TD Aeroplan Visa Infinite](/compare/amex-cobalt-vs-td-aeroplan-visa-infinite/).',
            },
            {
                heading: 'Pitfalls to watch before applying',
                body: 'Welcome bonuses on Aeroplan cards are often split into stages (first purchase, 90–180 day spend target, and an anniversary bonus after 12 months). Cancel before the second-year annual fee posts and you forfeit the final slice. Also remember that Aeroplan flight pricing is dynamic: check real flight costs with our [points value calculator](/tools/points-value-calculator/?program=aeroplan) before paying a $599 fee.',
            },
        ],
        faqs: [
            {
                question: 'Which Aeroplan credit card is best for most Canadians?',
                answer: 'For households that fly Air Canada at least twice a year with checked bags, a core Visa Infinite card like the [TD Aeroplan Visa Infinite](/card/td-aeroplan-visa-infinite-card/) or [CIBC Aeroplan Visa Infinite](/card/cibc-aeroplan-visa-infinite-card/) usually hits the sweet spot between annual fee, travel insurance, and checked-bag savings. Pair it with [Amex Cobalt](/card/american-express-cobalt-card/) if you want faster points earning on groceries and restaurants.',
            },
            {
                question: 'Do Aeroplan points expire if I hold an Aeroplan credit card?',
                answer: 'Aeroplan points normally expire after 18 months of account inactivity, but holding any primary Aeroplan cobranded credit card from TD, CIBC, or American Express keeps your points from expiring while the card remains open and in good standing.',
            },
            {
                question: 'Is a $599 Aeroplan Reserve or Infinite Privilege card worth it?',
                answer: 'Only if you fly Air Canada frequently enough to use Maple Leaf Lounges, priority airport services, and the $25,000-spend Worldwide Companion Pass. If you fly once or twice a year, a $139 core card gives you the same free checked bag for roughly $460 less per year.',
            },
        ],
    },
    {
        slug: 'scene-plus',
        title: 'Best Scene+ Credit Cards in Canada (2027), Compared',
        h1: 'Best Scene+ Credit Cards in Canada (2027)',
        description:
            'Compare every Scotiabank Scene+ credit card in Canada for 2027: earn rates at Sobeys & FreshCo, no-FX travel options, annual fees, and full reviews.',
        intro:
            'Scene+ is one of the simplest rewards currencies in Canada: 100 points equal $1 on travel (including Apply Points to Travel on any booking made in the past 12 months) and 1,000 points equal $10 at Sobeys, Safeway, FreshCo, Foodland, and Cineplex. Because Scotiabank issues the entire Scene+ card lineup, picking the right card comes down to your grocery store, foreign travel spend, and fee tolerance.',
        navLabel: 'Scene+',
        teaser: 'Simple 1¢ points for travel, Sobeys/FreshCo & Cineplex',
        guideNote:
            'Want the full breakdown of redemption rates and partners? Read [Scene+ explained](/guides/scene-plus-explained/) or compare [Aeroplan vs Scene+](/guides/aeroplan-vs-scene-plus-canada/).',
        analysis: [
            {
                heading: 'Gold Amex vs Passport Visa Infinite +: the two standouts',
                body: 'The [Scotiabank Gold American Express Card](/card/scotiabank-gold-american-express-card/) is the everyday earning powerhouse: 6x Scene+ at Sobeys-family grocers, 5x on other eligible groceries, dining, and entertainment, plus 0% foreign transaction fees. The [Scotiabank Passport Visa Infinite +](/card/scotiabank-passport-visa-infinite-plus-card/) trades those high grocery multipliers for Visa acceptance worldwide, 0% FX fees, and six complimentary airport lounge passes per year. See our full head-to-head on [Scotiabank Passport Visa Infinite + vs Scotiabank Gold Amex](/compare/scotiabank-passport-visa-infinite-vs-scotiabank-gold-amex/).',
            },
            {
                heading: 'No-fee and student Scene+ options',
                body: 'If you want $0 annual fee, the [Scotiabank Scene+ Visa Card](/card/scotiabank-scene-plus-visa-card/) and [Scotiabank American Express Card](/card/scotiabank-american-express-card/) (plus their student versions) earn Scene+ points on everyday purchases with no yearly commitment. They earn less than the Gold Amex, but pair nicely if you shop at Sobeys or FreshCo and want a simple backup card.',
            },
        ],
        faqs: [
            {
                question: 'How much are Scene+ points worth in Canada?',
                answer: 'Scene+ points are worth a flat 1 cent per point (100 points = $1) on Scene+ Travel, Apply Points to Travel, and in 1,000-point ($10) increments at Sobeys, Safeway, FreshCo, Foodland, IGA, and Cineplex. Check any balance with our [points value calculator](/tools/points-value-calculator/?program=scene-plus).',
            },
            {
                question: 'Which Scene+ card has no foreign transaction fees?',
                answer: 'The [Scotiabank Gold American Express](/card/scotiabank-gold-american-express-card/), [Scotiabank Passport Visa Infinite +](/card/scotiabank-passport-visa-infinite-plus-card/), [Scotiabank Passport Visa Infinite Privilege](/card/scotiabank-passport-visa-infinite-privilege-card/), and [Scotiabank Platinum American Express](/card/scotiabank-platinum-american-express-card/) all waive the standard 2.5% foreign transaction fee.',
            },
        ],
    },
    {
        slug: 'airport-lounge',
        title: 'Best Airport Lounge Credit Cards in Canada (2027)',
        h1: 'Best Airport Lounge Credit Cards in Canada (2027)',
        description:
            'Compare Canadian credit cards with airport lounge access in 2027: unlimited Maple Leaf & Centurion Lounges, Visa Airport Companion passes, and fees weighed against visits.',
        intro:
            'Airport lounge access in Canada splits cleanly into two tiers: mid-fee travel cards ($139–$250) that include 4 to 6 complimentary DragonPass or Priority Pass visits per year, and premium $599–$799 cards with broader lounge access. From January 1, 2027, The Platinum Card from American Express includes a limited number of complimentary Plaza Premium and Priority Pass visits each year unless $20,000 in eligible calendar-year spend unlocks unlimited visits in those programs; other lounges in its collection remain unlimited. Before paying extra for lounge access, count how many trips you actually take in a year and verify whether your home airport even has a participating lounge.',
        navLabel: 'Airport Lounge',
        teaser: 'Complimentary lounge passes, Maple Leaf & Centurion access',
        guideNote:
            'Weighing a $599+ fee against lounge perks? Read [Are premium credit cards worth it in Canada?](/guides/are-premium-credit-cards-worth-it-canada/).',
        analysis: [
            {
                heading: 'Best mid-fee cards with 4–6 free lounge passes',
                body: 'Most occasional travellers get far better value from a $139–$250 card than a $799 metal card. Cards like the [Scotiabank Passport Visa Infinite +](/card/scotiabank-passport-visa-infinite-plus-card/) (6 DragonPass visits + 0% FX fee), [BMO Ascend World Elite Mastercard](/card/bmo-ascend-world-elite-mastercard/) (4 visits), [CIBC Aventura Visa Infinite](/card/cibc-aventura-visa-infinite-card/) (4 visits), and [American Express Gold Rewards Card](/card/american-express-gold-rewards-card/) (4 Plaza Premium visits in Canada + $100 travel credit) cover two or three round trips a year without a $600 fee.',
            },
            {
                heading: 'When unlimited lounge cards actually pay off',
                body: 'Unlimited lounge cards — such as [The Platinum Card from American Express](/card/the-platinum-card/) (Centurion, Priority Pass, Plaza Premium, and Delta Sky Clubs when flying Delta; from January 1, 2027, complimentary Plaza Premium and Priority Pass visits are limited unless $20,000 in eligible calendar-year spend unlocks unlimited visits in those programs) or the $599 Aeroplan Visa Infinite Privilege / [Amex Aeroplan Reserve](/card/american-express-aeroplan-reserve-card/) (Maple Leaf Lounges in North America) — only make financial sense if you fly frequently, travel with a companion, and also use their annual dining/travel credits and insurance.',
            },
            {
                heading: 'Watch out for "membership included, visits extra"',
                body: 'Several Canadian cards advertise Priority Pass or Visa Airport Companion membership, but include zero complimentary visits — meaning you still pay roughly US$32–$35 per person at the door. Always check the exact number of free annual passes on the card page before applying.',
            },
        ],
        faqs: [
            {
                question: 'What is the cheapest Canadian credit card with free airport lounge passes?',
                answer: 'Mid-tier travel cards around $139–$150 per year — including [Scotiabank Passport Visa Infinite +](/card/scotiabank-passport-visa-infinite-plus-card/) (6 free visits), [CIBC Aventura Visa Infinite](/card/cibc-aventura-visa-infinite-card/) (4 free visits), and [BMO Ascend World Elite Mastercard](/card/bmo-ascend-world-elite-mastercard/) (4 free visits) — offer the lowest annual fees with complimentary passes included.',
            },
            {
                question: 'Can I bring a guest into an airport lounge with my credit card passes?',
                answer: 'With pass-based programs (like Visa Airport Companion / DragonPass on Passport Visa Infinite + or CIBC Aventura), you can usually use one of your annual passes for a travelling companion. With premium lounge cards like [The Platinum Card](/card/the-platinum-card/) or Aeroplan Infinite Privilege, one guest is typically included on the same flight or lounge visit — check the issuer’s current guest policy.',
            },
        ],
    },
    {
        slug: 'dining',
        title: 'Best Dining & Restaurant Credit Cards in Canada (2027)',
        h1: 'Best Dining & Restaurant Credit Cards in Canada (2027)',
        description:
            'Compare the best Canadian credit cards for restaurants, cafés, bars, and food delivery (Uber Eats, DoorDash) in 2027, with earn rates, caps, and annual fees.',
        intro:
            'Dining and food delivery is one of the highest-return bonus categories on Canadian credit cards, with top cards earning 4% to 5x points at restaurants, cafés, bars, and apps like Uber Eats and DoorDash. Because American Express isn’t accepted at every independent restaurant, compare both high-multiplier Amex cards and strong Visa or Mastercard alternatives below.',
        navLabel: 'Dining',
        teaser: 'Top earn rates on restaurants, cafés, bars & food delivery',
        guideNote:
            'Want to check merchant-code quirks on cafés and delivery apps? Read [best dining credit cards in Canada](/guides/best-dining-restaurant-credit-cards-canada/).',
        analysis: [
            {
                heading: 'Top earners vs. universal acceptance',
                body: 'At 5x Membership Rewards on eats and drinks in Canada, the [American Express Cobalt Card](/card/american-express-cobalt-card/) is the benchmark dining card, followed closely by the [Scotiabank Gold American Express](/card/scotiabank-gold-american-express-card/) (5x Scene+) and [MBNA Rewards World Elite Mastercard](/card/mbna-rewards-world-elite-mastercard/) (5x MBNA Rewards with Mastercard acceptance). For $0 annual fee, the [Simplii Financial Cash Back Visa](/card/simplii-financial-cash-back-visa/) (4% on restaurants up to its annual cap) and [Tangerine Money-Back](/card/tangerine-money-back-credit-card/) (2% chosen category) give you universal Visa/Mastercard backup.',
            },
            {
                heading: 'How much dining spend justifies an annual fee?',
                body: 'If you spend $500 a month ($6,000 a year) on restaurants and delivery, jumping from a 2% no-fee card to a 5% card earns an extra $180 per year — nearly covering a mid-tier annual fee from dining alone, before counting groceries. Test your exact monthly dining and grocery numbers in our [Spend Calculator](/finder/?mode=calculator).',
            },
        ],
        faqs: [
            {
                question: 'Do Uber Eats, DoorDash, and SkipTheDishes count as dining in Canada?',
                answer: 'Most major Canadian food delivery apps code as restaurants or food delivery on American Express, Visa, and Mastercard, though grocery orders placed inside delivery apps can sometimes code differently. Check the card’s terms and test a small order if you rely heavily on delivery.',
            },
            {
                question: 'What is the best no-fee restaurant credit card in Canada?',
                answer: 'The [Simplii Financial Cash Back Visa](/card/simplii-financial-cash-back-visa/) is a standout at $0 annual fee with 4% cash back on eligible restaurants, bars, and coffee shops (up to its annual spend cap), though it requires a Simplii Financial bank account (not available in Quebec).',
            },
        ],
    },
    {
        slug: 'gas',
        title: 'Best Gas & EV Charging Credit Cards in Canada (2027)',
        h1: 'Best Gas & EV Charging Credit Cards in Canada (2027)',
        description:
            'Compare the best Canadian credit cards for gas stations and EV charging in 2027: cash back, instant cents-per-litre discounts, annual caps, and no-fee picks.',
        intro:
            'Canadian drivers can earn 3% to 4% back at the pump — or stack instant cents-per-litre fuel discounts at Petro-Canada, Shell, Esso, or Canadian Tire Gas+ with credit card rewards. Whether you drive a gas vehicle or plug into public EV chargers, compare the earn rate, annual spend cap, and annual fee across the cards below.',
        navLabel: 'Gas & EV',
        teaser: 'Cash back, points & fuel discounts at gas stations & EV chargers',
        guideNote:
            'Compare fuel discounts, EV charging codes, and Costco Gas rules in our [best gas credit cards guide](/guides/best-gas-credit-cards-canada/).',
        analysis: [
            {
                heading: 'Cash back vs. cents-per-litre fuel discounts',
                body: 'Dedicated cash-back cards like the [CIBC Dividend Visa Infinite](/card/cibc-dividend-visa-infinite-card/) (4% on gas and EV charging + Journie fuel savings) and [TD Cash Back Visa Infinite](/card/td-cash-back-visa-infinite-card/) (3% on gas and EV charging) return strong value at almost any station. Meanwhile, $0 cards like the [CIBC Costco Mastercard](/card/cibc-costco-mastercard/) (3% at Costco Gas, 2% other gas), [Triangle World Elite Mastercard](/card/triangle-world-elite-mastercard/) (5¢–7¢/L in CT Money at Gas+), and RBC cards linked to Petro-Canada (instant 3¢/L off) work well if you stay loyal to one brand.',
            },
            {
                heading: 'Check whether Costco Gas and EV chargers qualify',
                body: 'Costco Gas stations in Canada accept Mastercard only (and Visa debit/Interac) at the pump, so a Visa gas card won’t work there. Also verify whether public EV charging is explicitly listed in the card’s gas/transit multiplier — several newer cards now include EV charging, while older ones still exclude it.',
            },
        ],
        faqs: [
            {
                question: 'Which credit cards earn extra rewards on EV charging in Canada?',
                answer: 'Cards that explicitly include EV charging in their bonus categories include [CIBC Dividend Visa Infinite](/card/cibc-dividend-visa-infinite-card/), [TD Cash Back Visa Infinite](/card/td-cash-back-visa-infinite-card/), [TD Aeroplan Visa Infinite](/card/td-aeroplan-visa-infinite-card/), and [WestJet RBC World Elite Mastercard](/card/westjet-rbc-world-elite-mastercard/).',
            },
            {
                question: 'What is the best credit card for Costco Gas in Canada?',
                answer: 'Because Costco Canada warehouses and gas bars only take Mastercard, the [CIBC Costco Mastercard](/card/cibc-costco-mastercard/) (3% at Costco Gas, $0 fee) and [Rogers Red World Elite Mastercard](/card/rogers-red-world-elite-mastercard/) (2% everywhere for Rogers/Fido/Shaw customers, or 3% value when redeemed against Rogers bills) are the strongest options.',
            },
        ],
    },
    {
        slug: 'costco',
        title: 'Best Credit Cards for Costco Canada (2027): Mastercards',
        h1: 'Best Credit Cards for Costco Canada (2027)',
        description:
            'Compare the best Mastercards to use at Costco Canada warehouses in 2027: Rogers Red World Elite, CIBC Costco Mastercard, MBNA Rewards, and top no-fee picks.',
        intro:
            'Costco Canada warehouses only accept Mastercard in store (Visa and Mastercard both work online at Costco.ca), and Costco does not code as a grocery store — so supermarket bonus multipliers drop to the card’s base earn rate. That means the best Costco credit card is almost always the Mastercard with the highest flat everyday earn rate. Every card below is a Canadian rewards or cash-back Mastercard accepted inside Costco warehouses.',
        navLabel: 'Costco',
        teaser: 'Best Mastercards accepted at Costco Canada warehouses',
        guideNote:
            'See how Costco warehouse coding affects grocery cards in our [Costco credit card guide](/guides/costco-credit-card-canada/), or test your Costco budget in our [Spend Calculator](/finder/?mode=calculator&gr=costco).',
        analysis: [
            {
                heading: 'Why Rogers Red World Elite often beats the CIBC Costco Mastercard inside the warehouse',
                body: 'Surprisingly, the [CIBC Costco Mastercard](/card/cibc-costco-mastercard/) only earns 1% cash back inside Costco Canada warehouses (its higher rates are 3% on restaurants and Costco Gas, and 2% on Costco.ca). If you have Rogers, Fido, or Shaw service, the $0 [Rogers Red World Elite Mastercard](/card/rogers-red-world-elite-mastercard/) earns 2% flat everywhere — and up to 3% effective return when redeemed on Rogers bills — making it twice to three times as rewarding on in-store Costco carts. Compare them directly on [Rogers Red World Elite vs CIBC Costco Mastercard](/compare/rogers-red-world-elite-vs-cibc-costco-mastercard/).',
            },
            {
                heading: 'Best Costco options if you aren’t a Rogers customer',
                body: 'Even without Rogers service, the [Rogers Red World Elite Mastercard](/card/rogers-red-world-elite-mastercard/) earns 1.5% flat at $0 fee, matching or beating most Canadian Mastercards at Costco. If you prefer travel points or want strong purchase/travel insurance on big-ticket Costco electronics, look at the [WestJet RBC World Elite Mastercard](/card/westjet-rbc-world-elite-mastercard/) (1.5x everywhere) or [MBNA Rewards World Elite Mastercard](/card/mbna-rewards-world-elite-mastercard/) (1x base plus 10% birthday bonus and strong warranty/insurance).',
            },
        ],
        faqs: [
            {
                question: 'Does Costco Canada accept Visa or American Express?',
                answer: 'Costco Canada warehouses accept Mastercard only for credit card payments (plus debit and cash). American Express is not accepted. Online at Costco.ca, both Mastercard and Visa are accepted.',
            },
            {
                question: 'Does Costco count as a grocery store on Canadian credit cards?',
                answer: 'No. Costco is coded as a wholesale club, not a supermarket. Even cards that earn 3% to 5% on groceries drop to their base "everything else" rate inside Costco.',
            },
        ],
    },
    {
        slug: 'first-year-free',
        title: 'Best First-Year-Free Credit Cards in Canada (2027)',
        h1: 'Best First-Year-Free Credit Cards in Canada (2027)',
        description:
            'Compare Canadian credit cards with a first-year annual fee waiver or rebate in 2027: test premium travel and cash-back perks for $0 in year one, then decide before renewal.',
        intro:
            'First-year-free (FYF) offers waive or rebate a paid credit card’s annual fee for the first 12 months — letting you collect a large welcome bonus and test travel insurance, lounge passes, or 4% cash back without paying $120 to $150 upfront. Always check the regular year-two fee below and set a calendar reminder at month 11 to decide whether the card earns its keep long term.',
        navLabel: 'First Year Free',
        teaser: 'Paid cards with the first-year annual fee waived or rebated',
        guideNote:
            'Know the rules before applying or downgrading: read [welcome bonus eligibility rules](/guides/welcome-bonus-eligibility-rules-canada/) and [product switch vs cancel](/guides/product-switch-vs-cancel-credit-card-canada/).',
        analysis: [
            {
                heading: 'How to make the most of a first-year-free offer',
                body: 'First-year-free waivers are most valuable on $120–$150 mid-tier cards like [TD Aeroplan Visa Infinite](/card/td-aeroplan-visa-infinite-card/), [CIBC Dividend Visa Infinite](/card/cibc-dividend-visa-infinite-card/), [Scotia Momentum Visa Infinite +](/card/scotia-momentum-visa-infinite-plus-card/), and [BMO CashBack World Elite](/card/bmo-cashback-world-elite-mastercard/). In year one, your rewards and welcome bonus are pure upside; in year two, use the "Is it worth it?" calculator on any card page to check if ongoing rewards beat the renewal fee.',
            },
            {
                heading: 'Watch for anniversary bonuses tied to year two',
                body: 'Several Canadian banks split their headline welcome bonus so the final chunk posts after month 12 — meaning you have to pay the second-year annual fee to unlock it. Always read the welcome bonus schedule and decide whether you want to keep the card, product-switch to a $0 sibling at the same bank, or cancel before renewal.',
            },
        ],
        faqs: [
            {
                question: 'Is a first-year-free credit card really free for 12 months?',
                answer: 'Yes — provided you pay your statement in full each month (so you incur no interest) and meet any stated condition, such as making your first purchase within 3 months. The standard annual fee will charge automatically at the start of year two unless you switch or cancel beforehand.',
            },
            {
                question: 'Will switching to a no-fee card after year one hurt my credit score?',
                answer: 'Product-switching to a $0 annual fee card at the same bank usually preserves your account history and credit limit without a hard credit pull, which is gentler on your credit score than closing the account outright. See our [product switch vs cancel guide](/guides/product-switch-vs-cancel-credit-card-canada/).',
            },
        ],
    },
    {
        slug: 'balance-transfer',
        title: 'Best Balance Transfer Credit Cards in Canada (2027)',
        h1: 'Best Balance Transfer Credit Cards in Canada (2027)',
        description:
            'Compare the best balance transfer and low-rate credit cards in Canada for 2027: 0% intro APR promos, transfer fees, standard low rates, and payoff math.',
        intro:
            'A balance transfer credit card lets you move high-interest debt (often 20.99%–22.99%) onto a lower promotional or ongoing interest rate so more of each payment cuts into your principal. Compare promotional 0% transfer windows, the upfront transfer fee (usually 1% to 3%), and the standard rate that kicks in when the promotion ends.',
        navLabel: 'Balance Transfer',
        teaser: '0% promo transfers & low ongoing rates to pay down debt',
        guideNote:
            'Before moving a balance, read [balance transfers explained in Canada](/guides/balance-transfers-explained-canada/) so you don’t trigger hidden purchase interest.',
        analysis: [
            {
                heading: '0% promo transfer vs. low everyday rate',
                body: 'If you can pay off your balance within 9 to 12 months, a 0% promotional balance transfer like the [MBNA True Line Mastercard](/card/mbna-true-line-mastercard/) (typically 0% for 12 months with a 3% transfer fee and $0 annual fee) usually saves the most interest. If you need 18 to 36 months to clear the debt, compare the revert rate against a low ongoing-rate card like [National Bank Syncro](/card/national-bank-syncro-mastercard/), [Desjardins Flexi Visa](/card/desjardins-flexi-visa/), or [BMO Preferred Rate Mastercard](/card/bmo-preferred-rate-mastercard/).',
            },
            {
                heading: 'The golden rule of balance transfers: don’t put new purchases on the card',
                body: 'Once you carry a transferred balance, new purchases on that same card typically lose their 21-day interest-free grace period and start accruing interest immediately at the regular purchase rate. Put the balance-transfer card in a drawer, automate fixed monthly payments, and divide your balance by the promo months so it hits $0 before the promo expires.',
            },
        ],
        faqs: [
            {
                question: 'Can I transfer a balance between two cards from the same bank?',
                answer: 'No. Canadian issuers generally prohibit transferring a balance from one card to another issued by the same bank (for example, TD to TD or RBC to RBC). You need to transfer to a different issuer.',
            },
            {
                question: 'How much does a balance transfer fee cost in Canada?',
                answer: 'Promotional 0% offers usually charge an upfront transfer fee of 1% to 3% of the amount moved ($30 to $90 on a $3,000 balance). Even with a 3% fee, saving ~21% APR for 12 months still leaves you well ahead if you pay the balance down during the promo window.',
            },
        ],
    },
    {
        slug: 'travel-insurance',
        title: 'Best Travel Insurance Credit Cards in Canada (2027)',
        h1: 'Best Travel Insurance Credit Cards in Canada (2027)',
        description:
            'Compare Canadian credit cards with strong travel medical, trip cancellation, trip interruption, baggage, and rental car insurance in 2027 — including age limits.',
        intro:
            'A strong travel insurance package on a $120–$150 Canadian credit card can easily save a couple or family hundreds of dollars a year compared with buying standalone trip medical and cancellation policies. Always verify three details before relying on card coverage: maximum emergency medical days, age cut-offs (especially 65+), and whether the card covers partial points bookings.',
        navLabel: 'Travel Insurance',
        teaser: 'Emergency medical, trip cancellation, baggage & rental car cover',
        guideNote:
            'Learn what credit card policies cover and exclude in our [credit card travel insurance guide](/guides/credit-card-travel-insurance-explained-canada/).',
        analysis: [
            {
                heading: 'The four coverages that matter most',
                body: 'Entry cards often include only rental car collision and basic flight delay coverage. Look for a full suite: **Emergency Travel Medical** (ideally 15–31 days for travellers under 65), **Trip Cancellation** ($1,500–$2,500+ per insured person), **Trip Interruption**, and **Flight/Baggage Delay**. Standouts in Canada include [National Bank World Elite Mastercard](/card/national-bank-world-elite-mastercard/) (up to 60 days medical under age 55), [Scotiabank Passport Visa Infinite +](/card/scotiabank-passport-visa-infinite-plus-card/) (25 days medical), and [TD First Class Travel Visa Infinite](/card/td-first-class-travel-visa-infinite-card/).',
            },
            {
                heading: 'Watch age limits and points-booking rules',
                body: 'Most Canadian credit cards drop travel medical coverage sharply at age 65 (often to 3–4 days, or $0 on some cards), so travellers 65+ usually need separate top-up insurance. Also check whether trip cancellation requires 100% of the fare to be charged to the card — Aeroplan Visa Infinite cards and National Bank World Elite are notably friendlier when you pay taxes/fees on an award ticket.',
            },
        ],
        faqs: [
            {
                question: 'Does credit card travel medical insurance cover me if I don’t charge the trip to the card?',
                answer: 'Emergency travel medical coverage on most Canadian credit cards applies automatically simply by being a cardholder in good standing — you generally do not need to charge the trip to the card. However, trip cancellation, trip interruption, flight delay, and rental car insurance almost always require charging at least 75%–100% of the cost (or award taxes/fees on select cards) to the card.',
            },
            {
                question: 'Which Canadian credit card has the longest travel medical insurance?',
                answer: 'The [National Bank World Elite Mastercard](/card/national-bank-world-elite-mastercard/) is widely recognized for offering up to 60 days of emergency travel medical coverage for cardholders aged 54 and under (shorter windows apply for older travellers). Always verify exact day limits and pre-existing condition stability periods in the issuer’s current Certificate of Insurance.',
            },
        ],
    },
    {
        slug: 'recurring-bills',
        title: 'Best Credit Cards for Recurring Bills in Canada (2027)',
        h1: 'Best Credit Cards for Recurring Bills in Canada (2027)',
        description:
            'Compare the best Canadian credit cards for pre-authorized bills, phone/internet, utilities, and streaming subscriptions in 2027 — up to 4%–5x back.',
        intro:
            'Pre-authorized recurring bills — cell phone plans, home internet, gym memberships, streaming subscriptions, and select utilities — quietly add up to hundreds of dollars every month. Putting those bills on a card with a dedicated recurring-bill multiplier earns 2% to 4% cash back (or 5x points) automatically on autopilot.',
        navLabel: 'Recurring Bills',
        teaser: 'Earn 2%–5x on pre-authorized bills, utilities & streaming',
        guideNote:
            'Also paying rent or property taxes? Check our guide on [paying rent and taxes with a credit card in Canada](/guides/pay-rent-taxes-credit-card-canada/).',
        analysis: [
            {
                heading: 'Top recurring-bill cards in Canada',
                body: 'The [Scotia Momentum Visa Infinite +](/card/scotia-momentum-visa-infinite-plus-card/) sets the cash-back pace at 4% on recurring bill payments and groceries (up to its annual cap), while the [MBNA Rewards World Elite Mastercard](/card/mbna-rewards-world-elite-mastercard/) earns 5x MBNA Rewards on household utilities, digital media, and memberships. At $0 annual fee, the [Tangerine Money-Back](/card/tangerine-money-back-credit-card/) lets you pick Recurring Bill Payments as a 2% category, and the [TD Cash Back Visa Infinite](/card/td-cash-back-visa-infinite-card/) earns 3% on pre-authorized bills.',
            },
            {
                heading: 'Check merchant coding before assuming every bill qualifies',
                body: 'Issuers classify recurring payments using the merchant’s billing flag, not just the company name. Paying a phone or internet bill manually each month can code as regular spend instead of a pre-authorized recurring payment — set up automatic billing on the provider’s portal to capture the bonus rate consistently.',
            },
        ],
        faqs: [
            {
                question: 'Which Canadian credit card earns the most on recurring bills?',
                answer: 'For pure cash back, the [Scotia Momentum Visa Infinite +](/card/scotia-momentum-visa-infinite-plus-card/) earns 4% on eligible recurring bill payments. For points, the [MBNA Rewards World Elite Mastercard](/card/mbna-rewards-world-elite-mastercard/) earns 5x points on eligible household utilities, memberships, and digital media.',
            },
            {
                question: 'Can I earn credit card rewards on property taxes or hydro bills in Canada?',
                answer: 'Most municipalities don’t take credit cards directly without a 1.75%–2.5% third-party fee. However, [Triangle World Elite Mastercard](/card/triangle-world-elite-mastercard/) and [Triangle Mastercard](/card/triangle-mastercard/) let you pay select Canadian utilities, tuition, and property taxes through Canadian Tire’s online bill-pay portal with no fee and still earn 1% in CT Money.',
            },
        ],
    },
    {
        slug: 'mobile-insurance',
        title: 'Best Credit Cards with Cell Phone Insurance in Canada (2027)',
        h1: 'Best Credit Cards with Mobile Device Insurance in Canada (2027)',
        description:
            'Compare Canadian credit cards that include mobile device insurance in 2027: up to $1,000–$1,500 coverage for cracked screens, theft, or loss — including $0 fee cards.',
        intro:
            'Mobile device insurance on a Canadian credit card can replace $15–$25/month carrier protection plans — covering smartphones and tablets for up to two years against accidental damage, theft, or loss up to $1,000 to $1,500 (minus depreciation and deductible). To activate coverage, you must either buy the device outright on the card or pay every monthly financed installment and wireless bill on that card.',
        navLabel: 'Phone Insurance',
        teaser: 'Up to $1,000–$1,500 cell phone & tablet coverage included',
        guideNote:
            'Learn how depreciation, deductibles, and carrier financing rules work in our [mobile device insurance guide](/guides/mobile-device-insurance-credit-cards-canada/).',
        analysis: [
            {
                heading: 'How to make sure your claim won’t be denied',
                body: 'Most Canadian mobile device policies require you to charge **100% of the purchase price** (if bought outright) OR **every monthly wireless plan and device-financing payment** to the insured credit card from the date of activation. Switching your phone bill to another card halfway through a 24-month contract usually voids coverage.',
            },
            {
                heading: 'Standout cards with mobile device coverage',
                body: 'Popular Canadian cards with up to $1,000–$1,500 mobile device insurance include [American Express Cobalt](/card/american-express-cobalt-card/), [TD Aeroplan Visa Infinite](/card/td-aeroplan-visa-infinite-card/), [CIBC Dividend Visa Infinite](/card/cibc-dividend-visa-infinite-card/), [RBC Avion Visa Infinite](/card/rbc-avion-visa-infinite/), [Scotiabank Momentum Visa Infinite](/card/scotia-momentum-visa-infinite-plus-card/), and even no-fee options like [Tangerine Money-Back World Mastercard](/card/tangerine-money-back-world-mastercard/) and [BMO Eclipse Rise](/card/bmo-eclipse-rise-visa-card/).',
            },
        ],
        faqs: [
            {
                question: 'Does credit card mobile device insurance cover financed phones from Rogers, Bell, or Telus?',
                answer: 'Yes on most Canadian policies — provided you charge any upfront down payment and **every monthly carrier bill** (including the device financing installment) to that same credit card without interruption. Always check the card’s Certificate of Insurance.',
            },
            {
                question: 'Are there no-annual-fee Canadian credit cards with cell phone insurance?',
                answer: 'Yes. Several $0 annual fee Canadian cards — including [Tangerine Money-Back World Mastercard](/card/tangerine-money-back-world-mastercard/), [BMO Eclipse Rise Visa](/card/bmo-eclipse-rise-visa-card/), and select no-fee bank cards on this list — include up to $1,000 in mobile device insurance.',
            },
        ],
    },
    {
        slug: 'no-income-requirement',
        title: 'Best Credit Cards With No Minimum Income in Canada (2027)',
        h1: 'Best Credit Cards With No Minimum Income in Canada (2027)',
        description:
            'Compare the best Canadian credit cards with no $60k/$80k income threshold in 2027: Amex Cobalt, Rogers Red, Tangerine Money-Back, Simplii Cash Back, and more.',
        intro:
            'Visa Infinite ($60,000 personal / $100,000 household) and World Elite Mastercard ($80,000 personal / $150,000 household) cards lock out many Canadians — even those with excellent credit scores. Fortunately, several of Canada’s highest-earning cards, including American Express Cobalt and top no-fee cash-back cards, list no high minimum income hurdle.',
        navLabel: 'No Min. Income',
        teaser: 'Strong rewards & $0 fee cards without a $60k/$80k income wall',
        guideNote:
            'See how issuers verify income in our [low or no minimum income credit cards guide](/guides/credit-cards-low-income-no-minimum-canada/).',
        analysis: [
            {
                heading: 'Why American Express cards stand out here',
                body: 'Unlike Visa Infinite and World Elite Mastercard tiers, American Express Canada does not enforce a published $60,000 or $80,000 income floor on flagship cards like [American Express Cobalt](/card/american-express-cobalt-card/), [SimplyCash Preferred](/card/simplycash-preferred-card-from-american-express/), or [American Express Gold Rewards](/card/american-express-gold-rewards-card/). Approval depends on credit history and overall affordability rather than an arbitrary tier cutoff.',
            },
            {
                heading: 'Best $0 fee Visa and Mastercard picks with low/no income floors',
                body: 'If you want a $0 fee Visa or Mastercard with accessible approval requirements, look at [Rogers Red Mastercard](/card/rogers-red-mastercard/), [Tangerine Money-Back Credit Card](/card/tangerine-money-back-credit-card/), [Simplii Financial Cash Back Visa](/card/simplii-financial-cash-back-visa/), [BMO CashBack Mastercard](/card/bmo-cashback-mastercard/), and [PC Mastercard](/card/pc-mastercard/).',
            },
        ],
        faqs: [
            {
                question: 'Can I get a good rewards credit card in Canada if I earn under $60,000?',
                answer: 'Yes. The [American Express Cobalt Card](/card/american-express-cobalt-card/) (5x groceries & dining), [Scotiabank Gold American Express](/card/scotiabank-gold-american-express-card/) (only $12,000 minimum income), [Rogers Red Mastercard](/card/rogers-red-mastercard/), and [Simplii Financial Cash Back Visa](/card/simplii-financial-cash-back-visa/) all sit below the $60,000 Visa Infinite threshold.',
            },
            {
                question: 'Does "no minimum income" mean guaranteed approval?',
                answer: 'No. Issuers still check your Canadian credit score, debt-to-income ratio, and residency/age of majority. If you are building credit from scratch, start with a student or newcomer-friendly $0 fee card.',
            },
        ],
    },
    {
        slug: 'newcomers',
        title: 'Best Credit Cards for Newcomers to Canada (2027)',
        h1: 'Best Credit Cards for Newcomers to Canada (2027)',
        description:
            'Compare the best Canadian credit cards for newcomers and permanent residents in 2027: build your Canadian credit history with $0 annual fee bank cards.',
        intro:
            'Arriving in Canada without a Canadian credit file makes getting approved for premium cards tough — even if you had strong credit back home. Every Big-5 Canadian bank offers newcomer banking packages that pair a chequing account with an accessible $0 annual fee credit card so you can start reporting on-time payments to Equifax and TransUnion immediately.',
        navLabel: 'Newcomers',
        teaser: 'Accessible $0 fee bank cards to build Canadian credit history',
        guideNote:
            'Step-by-step approval tips for permanent residents and work-permit holders: read [credit cards for newcomers to Canada](/guides/credit-cards-for-newcomers-canada/).',
        analysis: [
            {
                heading: 'Start with your newcomer banking bundle',
                body: 'RBC, TD, Scotiabank, BMO, CIBC, and National Bank all run dedicated newcomer programs that waive chequing fees for 12+ months and approve eligible newcomers for an unsecured $0 credit card (such as [Scotiabank Scene+ Visa](/card/scotiabank-scene-plus-visa-card/), [BMO CashBack Mastercard](/card/bmo-cashback-mastercard/), [CIBC Dividend Visa](/card/cibc-dividend-visa-card/), [TD Cash Back Visa](/card/td-cash-back-visa-card/), or [RBC Cash Back Mastercard](/card/rbc-cash-back-mastercard/)) without prior Canadian credit history.',
            },
            {
                heading: 'How to build a 720+ Canadian credit score in your first year',
                body: 'Keep your monthly statement balance below 30% of your credit limit, pay every statement in full before the due date, and keep your first $0 annual fee card open permanently to anchor your average credit history length. After 6 to 12 months of clean history, you can graduate to higher-earning rewards cards.',
            },
        ],
        faqs: [
            {
                question: 'Can newcomers get an unsecured credit card in Canada with no Canadian credit history?',
                answer: 'Yes. Through Big-5 bank newcomer packages (RBC, TD, Scotiabank, BMO, CIBC) and National Bank, eligible permanent residents, foreign workers, and international students can qualify for unsecured $0 annual fee credit cards upon opening a Canadian bank account — often without a security deposit.',
            },
            {
                question: 'Does my U.S. or international credit score transfer to Canada?',
                answer: 'Standard credit bureaus don’t automatically transfer foreign scores to Equifax Canada or TransUnion Canada. However, American Express Global Transfer lets existing Amex cardholders from select countries use their foreign Amex history to apply for a Canadian Amex card.',
            },
        ],
    },
    {
        slug: 'westjet',
        title: 'Best WestJet Credit Cards in Canada (2027), Compared',
        h1: 'Best WestJet Credit Cards in Canada (2027)',
        description:
            'Compare WestJet RBC credit cards and RBC Avion cards that convert to WestJet points in 2027: free first checked bags, annual companion vouchers, fees & reviews.',
        intro:
            'WestJet Rewards is backed exclusively by RBC in Canada through two cobranded Mastercards — plus RBC Avion cards that let you convert Avion points directly into WestJet points. If you fly out of Calgary, Edmonton, Vancouver, or Winnipeg on WestJet even once or twice a year, the free first checked bag and annual companion voucher can outweigh the annual fee quickly.',
        navLabel: 'WestJet',
        teaser: 'WestJet points, free checked bags & companion vouchers',
        guideNote:
            'Wondering what WestJet points are worth? Check [100 WestJet points = $1 CAD in our points value calculator](/tools/points-value-calculator/?program=westjet-points).',
        analysis: [
            {
                heading: 'WestJet RBC World Elite vs. WestJet RBC Mastercard',
                body: 'The [WestJet RBC World Elite Mastercard](/card/westjet-rbc-world-elite-mastercard/) ($139/yr, $80k personal / $150k household income) is the flagship pick: 2x WestJet points on WestJet flights, groceries, gas, EV charging, and transit, 1.5x everywhere else, a free first checked bag for you and up to 8 companions, and an annual companion voucher after $5,000 in annual spend. The entry [WestJet RBC Mastercard](/card/westjet-rbc-mastercard/) ($39/yr, no high income minimum) drops the checked bag and World Elite insurance.',
            },
            {
                heading: 'When RBC Avion is the smarter WestJet card',
                body: 'If you aren’t sure you’ll fly WestJet every single year, [RBC Avion Visa Infinite](/card/rbc-avion-visa-infinite/) lets you keep flexible Avion points (redeemable on any airline via the Air Travel Redemption Schedule) and convert to WestJet points only when you actually need them.',
            },
        ],
        faqs: [
            {
                question: 'How much are WestJet points worth in 2027?',
                answer: 'WestJet points redeem at a clean baseline of 100 points = $1 CAD (1.0¢ per point) toward eligible WestJet flights and WestJet Vacations, with no expiry. Test any balance in our [points value calculator](/tools/points-value-calculator/?program=westjet-points).',
            },
            {
                question: 'Does the WestJet RBC World Elite Mastercard work at Costco Canada?',
                answer: 'Yes. Because it runs on the Mastercard network, it works inside Costco Canada warehouses and earns 1.5 WestJet points per dollar on general purchases (1.5% toward WestJet travel).',
            },
        ],
    },
    {
        slug: 'hotel',
        title: 'Best Hotel Credit Cards in Canada (2027), Compared',
        h1: 'Best Hotel Credit Cards in Canada (2027)',
        description:
            'Compare the best Canadian credit cards for hotel stays in 2027: Marriott Bonvoy Amex free night awards, Hyatt & hotel transfer partners, and flexible travel points.',
        intro:
            'Canada has fewer dedicated cobranded hotel cards than the U.S., led by the Marriott Bonvoy American Express Card — which is why many Canadian travellers pair a Marriott Bonvoy card (for its annual 35,000-point Free Night Award) with flexible points cards like Amex Membership Rewards, Scene+, or TD Rewards that cover any hotel chain or boutique stay.',
        navLabel: 'Hotels',
        teaser: 'Marriott Bonvoy free nights, hotel status & flexible points',
        guideNote:
            'Check what Marriott Bonvoy points are worth in CAD using our [points value calculator](/tools/points-value-calculator/?program=marriott-bonvoy).',
        analysis: [
            {
                heading: 'Marriott Bonvoy Amex vs. flexible travel points for hotels',
                body: 'The [Marriott Bonvoy American Express Card](/card/marriott-bonvoy-american-express-card/) earns 5x Bonvoy points at Marriott properties, 2x everywhere else, 15 Elite Night Credits, and an Annual Free Night Award (up to 35,000 points) after year one — which alone often exceeds its annual fee. If you split nights across Hilton, Hyatt, IHG, and independent hotels, flexible cards like [TD First Class Travel Visa Infinite](/card/td-first-class-travel-visa-infinite-card/) (Expedia for TD), [Scotiabank Passport Visa Infinite +](/card/scotiabank-passport-visa-infinite-plus-card/) (0% FX + Apply Points to Travel), or [The Platinum Card](/card/the-platinum-card/) (Fine Hotels + Resorts & Marriott/Hilton Gold status) keep you brand-agnostic.',
            },
            {
                heading: 'Watch out for 2.5% foreign transaction fees on international hotels',
                body: 'Paying for a U.S. or European hotel folio on a standard 2.5% FX Canadian card quietly adds $50 in currency fees on a $2,000 stay. For foreign hotel bills, use a 0% FX card from our [no foreign transaction fee cards list](/no-foreign-transaction-fee-credit-cards/) or check the break-even in our [FX fee calculator](/tools/fx-fee-calculator/).',
            },
        ],
        faqs: [
            {
                question: 'Is the Marriott Bonvoy American Express Card worth keeping after year one?',
                answer: 'Usually yes if you stay at Marriott properties at least once a year and redeem the annual 35,000-point Free Night Award on a room that would otherwise cost $200–$350+ CAD in cash.',
            },
            {
                question: 'Which Canadian credit cards give automatic hotel elite status?',
                answer: 'The [Marriott Bonvoy American Express Card](/card/marriott-bonvoy-american-express-card/) includes automatic Marriott Bonvoy Silver Elite status (and 15 Elite Night Credits), while [The Platinum Card from American Express](/card/the-platinum-card/) includes automatic Marriott Bonvoy Gold Elite and Hilton Honors Gold status upon enrollment.',
            },
        ],
    },
];

const hubsBySlug = Object.fromEntries(HUBS.map((hub) => [hub.slug, hub])) as Record<
    HubSlug,
    HubDefinition
>;

export function isHubSlug(value: string): value is HubSlug {
    return (HUB_SLUGS as readonly string[]).includes(value);
}

export function getHubSlugs(): HubSlug[] {
    return [...HUB_SLUGS];
}

export function getHubBySlug(slug: HubSlug): HubDefinition {
    return hubsBySlug[slug];
}

function isMessyCategory(category: string): boolean {
    const trimmed = category.trim();
    return !trimmed || !KNOWN_CATEGORY.test(trimmed);
}

export function isTravelCard(card: CreditCard): boolean {
    if (TRAVEL_CATEGORY.test(card.category)) {
        return true;
    }

    if (isMessyCategory(card.category)) {
        return TRAVEL_PROGRAM.test(`${card.creditCardName} ${card.rewardsProgram}`);
    }

    return false;
}

export function isCashBackCard(card: CreditCard): boolean {
    if (CASH_BACK_CATEGORY.test(card.category)) {
        return true;
    }

    if (isMessyCategory(card.category)) {
        return CASH_BACK_CATEGORY.test(`${card.creditCardName} ${card.rewardsProgram}`);
    }

    return false;
}

export function isNoAnnualFeeCard(card: CreditCard): boolean {
    return Number.isFinite(card.annualFee) && card.annualFee === 0;
}

export function isStudentCard(card: CreditCard): boolean {
    return STUDENT_CATEGORY.test(card.category) || STUDENT_CATEGORY.test(card.creditCardName);
}

export function isRewardsCard(card: CreditCard): boolean {
    if (REWARDS_CATEGORY.test(card.category)) {
        return true;
    }

    if (isMessyCategory(card.category)) {
        return REWARDS_CATEGORY.test(`${card.creditCardName} ${card.rewardsProgram}`);
    }

    return false;
}

export function isLowInterestCard(card: CreditCard): boolean {
    if (LOW_INTEREST_CATEGORY.test(card.category)) {
        return true;
    }

    if (isMessyCategory(card.category)) {
        return LOW_INTEREST_NAME.test(card.creditCardName);
    }

    return false;
}

export function isUsDollarCard(card: CreditCard): boolean {
    if (US_CATEGORY.test(card.category.trim())) {
        return true;
    }

    return US_DOLLAR_NAME.test(card.creditCardName);
}

function groceryHaystack(card: CreditCard): string {
    return `${card.features} ${card.featuresDetailed} ${card.rewardsProgram} ${card.creditCardName}`;
}

export function isPremiumCard(card: CreditCard): boolean {
    if (isStudentCard(card)) {
        return false;
    }

    if (!Number.isFinite(card.annualFee) || card.annualFee < PREMIUM_ANNUAL_FEE_CAD) {
        return false;
    }

    if (BASIC_CASH_BACK_NAME.test(card.creditCardName) && !PREMIUM_TIER_NAME.test(card.creditCardName)) {
        return false;
    }

    return true;
}

export function isGroceryCard(card: CreditCard): boolean {
    const nameAndIssuer = `${card.creditCardName} ${card.issuer}`;
    if (GROCERY_FOCUSED_NAME.test(nameAndIssuer)) {
        return true;
    }

    const haystack = groceryHaystack(card);
    if (GROCERY_BANNER.test(haystack)) {
        return true;
    }

    const cleaned = haystack
        .replace(/confirm[^.]*grocer[^.]*\.?/gi, ' ')
        .replace(/(?:everything else|dining to)[^.]{0,80}grocer[^.]*\.?/gi, ' ');

    return GROCERY_WORD.test(cleaned);
}

export function isAeroplanCard(card: CreditCard): boolean {
    return /aeroplan/i.test(`${card.rewardsProgram} ${card.creditCardName}`);
}

export function isScenePlusCard(card: CreditCard): boolean {
    return /scene\+/i.test(`${card.rewardsProgram} ${card.creditCardName}`);
}

export function isAirportLoungeCard(card: CreditCard): boolean {
    const text = `${card.features} ${card.featuresDetailed}`;
    const hasLoungeMention =
        /\blounge\b|dragonpass|priority pass|maple leaf lounge|centurion lounge|plaza premium|visa airport companion|mastercard travel pass/i.test(
            text,
        );
    if (!hasLoungeMention) {
        return false;
    }
    // Exclude $0 cards that only list pay-per-visit Mastercard Travel Pass membership with no free visits.
    if (card.annualFee < 100 && !/(?:complimentary|free|unlimited)[^.]{0,40}lounge/i.test(text)) {
        return false;
    }
    return true;
}

export function isDiningCard(card: CreditCard): boolean {
    if (isLowInterestCard(card) || isUsDollarCard(card)) {
        return false;
    }
    const text = `${card.features} ${card.featuresDetailed}`;
    return /\bdining\b|\brestaurant|\bfood delivery\b|\beating and drinking\b|\beating & drinking\b|\bdrinks and dining\b/i.test(
        text,
    );
}

export function isGasCard(card: CreditCard): boolean {
    if (isLowInterestCard(card) || isUsDollarCard(card)) {
        return false;
    }
    const text = `${card.features} ${card.featuresDetailed}`;
    return /\bgas\b|\bfuel\b|\bev charging\b|\belectric vehicle charging\b|\bpetro-canada\b|\besso\b|\bmobil\b|\bshell\b/i.test(
        text,
    );
}

export function isCostcoCard(card: CreditCard): boolean {
    if (isUsDollarCard(card) || isLowInterestCard(card) || isStudentCard(card)) {
        return false;
    }
    return (
        /master\s*card/i.test(card.creditCardName) ||
        card.slug === 'tangerine-money-back-credit-card'
    );
}

export function isFirstYearFreeCard(card: CreditCard): boolean {
    if (!Number.isFinite(card.annualFee) || card.annualFee <= 0) {
        return false;
    }
    const text = `${card.annualFeeDetail} ${card.welcomeBonus} ${card.welcomeBonusDetailed}`;
    return /first[- ]year\s+(?:annual\s+)?fee\s+(?:waiver|waived|rebate|rebated|free)|annual\s+fee\s+(?:rebated|waived|rebate)\s+(?:for|in)\s+the\s+first\s+year|fee\s+(?:waived|rebated)\s+(?:for|in)\s+the\s+first\s+year|\$0\s+(?:annual\s+fee\s+)?(?:for|in)\s+the\s+first\s+year|first\s+year\s+free|\bfyf\b/i.test(
        text,
    );
}

export function isBalanceTransferCard(card: CreditCard): boolean {
    if (isLowInterestCard(card)) {
        return true;
    }
    const promoText = `${card.welcomeBonus} ${card.welcomeBonusDetailed}`;
    return /(\d(?:\.\d+)?%\s*(?:introductory\s+|intro\s+|promotional\s+|promo\s+)?(?:interest\s+)?(?:rate\s+)?(?:on\s+)?balance\s+transfer|balance\s+transfer[^.]{0,55}?\d(?:\.\d+)?%)/i.test(
        promoText,
    );
}

export function isTravelInsuranceCard(card: CreditCard): boolean {
    const text = `${card.insurance} ${card.features} ${card.featuresDetailed}`;
    return /travel medical|emergency medical|trip cancellation|trip interruption/i.test(text);
}

export function isRecurringBillsCard(card: CreditCard): boolean {
    if (isLowInterestCard(card) || isUsDollarCard(card)) {
        return false;
    }
    const text = `${card.features} ${card.featuresDetailed}`;
    if (/pre-authorized payments earn only/i.test(text)) {
        return false;
    }
    return /\brecurring\s+(?:bill|payment|payments|bills|subscriptions?)|pre-authorized\s+(?:bill|payment|payments|bills)|\bstreaming\b|household utilit/i.test(
        text,
    );
}

export function isMobileInsuranceCard(card: CreditCard): boolean {
    const text = `${card.insurance} ${card.features} ${card.featuresDetailed}`;
    return /mobile device/i.test(text);
}

export function isNoIncomeRequirementCard(card: CreditCard): boolean {
    if (isUsDollarCard(card)) {
        return false;
    }
    const name = card.creditCardName.toLowerCase();
    if (/infinite privilege|world elite|world legend|world mastercard|visa infinite/.test(name)) {
        return false;
    }
    const elig = `${card.cardEligibility} ${card.featuresDetailed}`.replace(/,/g, '');
    const personal =
        elig.match(/\$(\d{5,6})\s*(?:minimum\s+)?(?:annual\s+)?(?:personal|individual)/i) ||
        elig.match(/(?:personal|individual)\s+(?:annual\s+)?income\s+of\s+(?:at\s+least\s+)?\$(\d{5,6})/i);
    if (personal && parseInt(personal[1], 10) >= 50000) {
        return false;
    }
    return true;
}

const NEWCOMER_BANKS = /^(rbc|td|cibc|scotiabank|bmo|national bank|tangerine|simplii financial|pc financial|american express)$/i;

export function isNewcomerCard(card: CreditCard): boolean {
    if (isUsDollarCard(card) || isStudentCard(card)) {
        return false;
    }
    const elig = `${card.cardEligibility} ${card.features} ${card.featuresDetailed}`;
    if (/\bnewcomer/i.test(elig)) {
        return true;
    }
    return (
        isNoAnnualFeeCard(card) &&
        isNoIncomeRequirementCard(card) &&
        NEWCOMER_BANKS.test(card.issuer.trim())
    );
}

export function isWestJetCard(card: CreditCard): boolean {
    if (/westjet/i.test(`${card.creditCardName} ${card.rewardsProgram}`)) {
        return true;
    }
    // RBC Avion Visa cards convert directly to WestJet points
    return /^rbc-avion-visa-(infinite|infinite-privilege|platinum)$/.test(card.slug);
}

const HOTEL_BOOKING_SLUGS = new Set([
    'marriott-bonvoy-american-express-card',
    'marriott-bonvoy-bright-american-express-card',
    'hilton-honors-american-express-card',
    'the-platinum-card',
    'american-express-gold-rewards-card',
    'american-express-cobalt-card',
    'american-express-green-card',
    'scotiabank-passport-visa-infinite-plus-card',
    'scotiagold-passport-visa',
    'scotiabank-passport-visa-infinite-privilege-card',
    'scotiabank-gold-american-express-card',
    'td-first-class-travel-visa-infinite-card',
    'td-platinum-travel-visa-card',
    'td-rewards-visa-card',
    'rbc-avion-visa-infinite',
    'rbc-avion-visa-infinite-privilege',
    'cibc-aventura-visa-infinite-card',
    'cibc-aventura-visa-infinite-privilege-card',
    'national-bank-world-elite-mastercard',
    'bmo-ascend-world-elite-mastercard',
]);

export function isHotelCard(card: CreditCard): boolean {
    if (isUsDollarCard(card) || isLowInterestCard(card)) {
        return false;
    }
    if (HOTEL_BOOKING_SLUGS.has(card.slug)) {
        return true;
    }
    if (/marriott|bonvoy|hilton|hyatt/i.test(`${card.creditCardName} ${card.rewardsProgram}`)) {
        return true;
    }
    const text = `${card.features} ${card.featuresDetailed}`;
    return /\bmarriott\b|\bhilton\b|\bhyatt\b|fine hotels|hotel credit|expedia for td/i.test(text);
}

export function filterCardsForHub(cards: CreditCard[], slug: HubSlug): CreditCard[] {
    switch (slug) {
        case 'travel':
            return cards.filter(isTravelCard);
        case 'cash-back':
            return cards.filter(isCashBackCard);
        case 'no-annual-fee':
            return cards.filter(isNoAnnualFeeCard);
        case 'students':
            return cards.filter(isStudentCard);
        case 'rewards':
            return cards.filter(isRewardsCard);
        case 'groceries':
            return cards.filter(isGroceryCard);
        case 'low-interest':
            return cards.filter(isLowInterestCard);
        case 'us-dollar':
            return cards.filter(isUsDollarCard);
        case 'premium':
            return cards.filter(isPremiumCard);
        case 'aeroplan':
            return cards.filter(isAeroplanCard);
        case 'scene-plus':
            return cards.filter(isScenePlusCard);
        case 'airport-lounge':
            return cards.filter(isAirportLoungeCard);
        case 'dining':
            return cards.filter(isDiningCard);
        case 'gas':
            return cards.filter(isGasCard);
        case 'costco':
            return cards.filter(isCostcoCard);
        case 'first-year-free':
            return cards.filter(isFirstYearFreeCard);
        case 'balance-transfer':
            return cards.filter(isBalanceTransferCard);
        case 'travel-insurance':
            return cards.filter(isTravelInsuranceCard);
        case 'recurring-bills':
            return cards.filter(isRecurringBillsCard);
        case 'mobile-insurance':
            return cards.filter(isMobileInsuranceCard);
        case 'no-income-requirement':
            return cards.filter(isNoIncomeRequirementCard);
        case 'newcomers':
            return cards.filter(isNewcomerCard);
        case 'westjet':
            return cards.filter(isWestJetCard);
        case 'hotel':
            return cards.filter(isHotelCard);
    }
}

export function getMatchingHubsForCard(card: CreditCard): HubDefinition[] {
    return HUBS.filter((hub) => filterCardsForHub([card], hub.slug).length > 0);
}
