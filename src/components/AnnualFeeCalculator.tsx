import { useMemo, useState } from 'react';

interface PresetCard {
    id: string;
    label: string;
    slug: string;
    annualFee: number;
    creditsValue: number;
    firstYearFree: boolean;
    welcomeBonus: number;
    paidRatePct: number;
    freeRatePct: number;
    monthlySpend: number;
    note: string;
}

const PRESETS: readonly PresetCard[] = [
    {
        id: 'cobalt',
        label: 'Amex Cobalt ($191.88)',
        slug: 'american-express-cobalt-card',
        annualFee: 191.88,
        creditsValue: 0,
        firstYearFree: false,
        welcomeBonus: 150,
        paidRatePct: 3.6,
        freeRatePct: 1.5,
        monthlySpend: 1800,
        note: '5x groceries & dining (1¢ floor = 5%, or 1.8¢ Aeroplan = 9%) vs. a 1.5% $0 card.',
    },
    {
        id: 'scotia-gold',
        label: 'Scotiabank Gold Amex ($120)',
        slug: 'scotiabank-gold-american-express-card',
        annualFee: 120,
        creditsValue: 50,
        firstYearFree: false,
        welcomeBonus: 400,
        paidRatePct: 3.8,
        freeRatePct: 1.5,
        monthlySpend: 1500,
        note: '6x Sobeys/FreshCo, 5x dining/groceries + 0% FX (~$50 saved on $2,000 foreign spend).',
    },
    {
        id: 'momentum-vi',
        label: 'Scotia Momentum VI ($120)',
        slug: 'scotia-momentum-visa-infinite-card',
        annualFee: 120,
        creditsValue: 0,
        firstYearFree: true,
        welcomeBonus: 200,
        paidRatePct: 3.2,
        freeRatePct: 1.5,
        monthlySpend: 1600,
        note: '4% groceries & recurring bills + 2% gas/transit, often First Year Free.',
    },
    {
        id: 'td-aeroplan-vi',
        label: 'TD Aeroplan VI ($139)',
        slug: 'td-aeroplan-visa-infinite-card',
        annualFee: 139,
        creditsValue: 140,
        firstYearFree: true,
        welcomeBonus: 600,
        paidRatePct: 2.2,
        freeRatePct: 1.5,
        monthlySpend: 1500,
        note: '1 round-trip Air Canada checked bag for 2 people (~$140) already offsets the $139 fee.',
    },
    {
        id: 'amex-gold',
        label: 'Amex Gold Rewards ($250)',
        slug: 'american-express-gold-rewards-card',
        annualFee: 250,
        creditsValue: 180,
        firstYearFree: false,
        welcomeBonus: 700,
        paidRatePct: 2.0,
        freeRatePct: 1.5,
        monthlySpend: 1500,
        note: '$100 annual travel credit + 4 Plaza Premium visits (~$80 conservative value) = $180 credits.',
    },
    {
        id: 'amex-platinum',
        label: 'Amex Platinum ($799)',
        slug: 'the-platinum-card',
        annualFee: 799,
        creditsValue: 550,
        firstYearFree: false,
        welcomeBonus: 1000,
        paidRatePct: 2.0,
        freeRatePct: 1.5,
        monthlySpend: 2500,
        note: '$200 travel + $200 dining credits + lounges (limited Plaza Premium and Priority Pass visits from January 1, 2027 unless the $20,000 spend unlock applies; ~$150+ conservative value).',
    },
];

function fmtCad(n: number): string {
    const abs = Math.abs(n);
    const formatted = new Intl.NumberFormat('en-CA', {
        style: 'currency',
        currency: 'CAD',
        maximumFractionDigits: 0,
    }).format(abs);
    return n < 0 ? `-${formatted}` : formatted;
}

export default function AnnualFeeCalculator() {
    const [activePreset, setActivePreset] = useState<string>('cobalt');
    const [annualFee, setAnnualFee] = useState<number>(191.88);
    const [creditsValue, setCreditsValue] = useState<number>(0);
    const [firstYearFree, setFirstYearFree] = useState<boolean>(false);
    const [welcomeBonus, setWelcomeBonus] = useState<number>(150);
    const [paidRatePct, setPaidRatePct] = useState<number>(3.6);
    const [freeRatePct, setFreeRatePct] = useState<number>(1.5);
    const [monthlySpend, setMonthlySpend] = useState<number>(1800);

    const applyPreset = (p: PresetCard) => {
        setActivePreset(p.id);
        setAnnualFee(p.annualFee);
        setCreditsValue(p.creditsValue);
        setFirstYearFree(p.firstYearFree);
        setWelcomeBonus(p.welcomeBonus);
        setPaidRatePct(p.paidRatePct);
        setFreeRatePct(p.freeRatePct);
        setMonthlySpend(p.monthlySpend);
    };

    const result = useMemo(() => {
        const fee = Math.max(0, Number.isFinite(annualFee) ? annualFee : 0);
        const credits = Math.max(0, Number.isFinite(creditsValue) ? creditsValue : 0);
        const bonus = Math.max(0, Number.isFinite(welcomeBonus) ? welcomeBonus : 0);
        const spendYr = Math.max(0, Number.isFinite(monthlySpend) ? monthlySpend : 0) * 12;

        const paidRewardsYr = spendYr * (Math.max(0, paidRatePct) / 100);
        const freeRewardsYr = spendYr * (Math.max(0, freeRatePct) / 100);
        const rateLiftPct = paidRatePct - freeRatePct;

        const effectiveOngoingFee = fee - credits;
        const ongoingPaidNet = paidRewardsYr + credits - fee;
        const ongoingAdvantage = ongoingPaidNet - freeRewardsYr;

        const year1Fee = firstYearFree ? 0 : fee;
        const year1PaidNet = paidRewardsYr + credits + bonus - year1Fee;
        const year1Advantage = year1PaidNet - freeRewardsYr;

        // Break-even spend in Year 2+ ongoing
        let breakEvenMonthly: number | null = null;
        let breakEvenStatus: 'covered-by-credits' | 'reachable' | 'unreachable' = 'reachable';
        if (effectiveOngoingFee <= 0) {
            breakEvenStatus = 'covered-by-credits';
            breakEvenMonthly = 0;
        } else if (rateLiftPct <= 0) {
            breakEvenStatus = 'unreachable';
            breakEvenMonthly = null;
        } else {
            const breakEvenAnnual = effectiveOngoingFee / (rateLiftPct / 100);
            breakEvenMonthly = breakEvenAnnual / 12;
        }

        const fiveYearPaid = year1PaidNet + ongoingPaidNet * 4;
        const fiveYearFree = freeRewardsYr * 5;
        const fiveYearAdvantage = fiveYearPaid - fiveYearFree;

        let verdict: 'keep' | 'year1-only' | 'skip';
        if (ongoingAdvantage >= 0) {
            verdict = 'keep';
        } else if (year1Advantage > 0) {
            verdict = 'year1-only';
        } else {
            verdict = 'skip';
        }

        return {
            spendYr,
            paidRewardsYr,
            freeRewardsYr,
            rateLiftPct,
            effectiveOngoingFee,
            ongoingPaidNet,
            ongoingAdvantage,
            year1PaidNet,
            year1Advantage,
            breakEvenMonthly,
            breakEvenStatus,
            fiveYearPaid,
            fiveYearFree,
            fiveYearAdvantage,
            verdict,
        };
    }, [annualFee, creditsValue, firstYearFree, welcomeBonus, paidRatePct, freeRatePct, monthlySpend]);

    const selectedPresetObj = PRESETS.find((p) => p.id === activePreset);

    return (
        <div className="space-y-6">
            {/* Quick Canadian Card Presets */}
            <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-3">
                    Load a Popular Canadian Fee Card Preset (or customize below)
                </p>
                <div className="flex flex-wrap gap-2">
                    {PRESETS.map((p) => (
                        <button
                            key={p.id}
                            type="button"
                            onClick={() => applyPreset(p)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                                activePreset === p.id
                                    ? 'bg-red-600 text-white shadow-sm'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {p.label}
                        </button>
                    ))}
                </div>
                {selectedPresetObj && (
                    <p className="text-xs text-gray-600 mt-3">
                        <span className="font-semibold text-gray-800">Preset note:</span> {selectedPresetObj.note}{' '}
                        <a
                            href={`/card/${selectedPresetObj.slug}/`}
                            className="text-red-600 font-semibold hover:underline"
                        >
                            Read full review →
                        </a>
                    </p>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Inputs column */}
                <div className="lg:col-span-6 bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm space-y-5">
                    <h2 className="text-lg font-bold text-gray-900">Card Fees, Perks &amp; Your Spending</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="af-fee" className="block text-xs font-semibold text-gray-700 mb-1">
                                Annual Fee ($ CAD)
                            </label>
                            <input
                                id="af-fee"
                                type="number"
                                min={0}
                                max={2000}
                                step={1}
                                value={annualFee}
                                onChange={(e) => {
                                    setActivePreset('custom');
                                    setAnnualFee(Number(e.target.value) || 0);
                                }}
                                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
                            />
                        </div>
                        <div>
                            <label htmlFor="af-credits" className="block text-xs font-semibold text-gray-700 mb-1">
                                Perks &amp; Credits Used / Yr ($)
                            </label>
                            <input
                                id="af-credits"
                                type="number"
                                min={0}
                                max={2000}
                                step={10}
                                value={creditsValue}
                                onChange={(e) => {
                                    setActivePreset('custom');
                                    setCreditsValue(Number(e.target.value) || 0);
                                }}
                                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
                            />
                            <p className="text-[11px] text-gray-500 mt-1">
                                Travel/dining credits, checked bags, roadside, lounge value you would actually pay for.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="af-paid-rate" className="block text-xs font-semibold text-gray-700 mb-1">
                                Paid Card Blended Return (%)
                            </label>
                            <input
                                id="af-paid-rate"
                                type="number"
                                min={0}
                                max={15}
                                step={0.1}
                                value={paidRatePct}
                                onChange={(e) => {
                                    setActivePreset('custom');
                                    setPaidRatePct(Number(e.target.value) || 0);
                                }}
                                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
                            />
                        </div>
                        <div>
                            <label htmlFor="af-free-rate" className="block text-xs font-semibold text-gray-700 mb-1">
                                $0 Alternative Return (%)
                            </label>
                            <input
                                id="af-free-rate"
                                type="number"
                                min={0}
                                max={10}
                                step={0.1}
                                value={freeRatePct}
                                onChange={(e) => {
                                    setActivePreset('custom');
                                    setFreeRatePct(Number(e.target.value) || 0);
                                }}
                                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-1">
                            <label htmlFor="af-spend" className="text-xs font-semibold text-gray-700">
                                Monthly Spend on This Card
                            </label>
                            <span className="text-sm font-bold text-red-700">
                                {fmtCad(monthlySpend)}/mo ({fmtCad(monthlySpend * 12)}/yr)
                            </span>
                        </div>
                        <input
                            id="af-spend"
                            type="range"
                            min={200}
                            max={6000}
                            step={50}
                            value={Math.min(6000, monthlySpend)}
                            onChange={(e) => setMonthlySpend(Number(e.target.value))}
                            className="w-full accent-red-600"
                        />
                        <div className="mt-2">
                            <input
                                type="number"
                                aria-label="Monthly spend exact amount"
                                min={0}
                                max={50000}
                                step={50}
                                value={monthlySpend}
                                onChange={(e) => setMonthlySpend(Number(e.target.value) || 0)}
                                className="w-36 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="pt-3 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                        <div>
                            <label htmlFor="af-bonus" className="block text-xs font-semibold text-gray-700 mb-1">
                                Year-1 Welcome Bonus Value ($)
                            </label>
                            <input
                                id="af-bonus"
                                type="number"
                                min={0}
                                max={5000}
                                step={25}
                                value={welcomeBonus}
                                onChange={(e) => {
                                    setActivePreset('custom');
                                    setWelcomeBonus(Number(e.target.value) || 0);
                                }}
                                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
                            />
                        </div>
                        <label className="flex items-center gap-2.5 pt-4 cursor-pointer select-none">
                            <input
                                type="checkbox"
                                checked={firstYearFree}
                                onChange={(e) => {
                                    setActivePreset('custom');
                                    setFirstYearFree(e.target.checked);
                                }}
                                className="h-4 w-4 rounded border-gray-300 text-red-600 focus:ring-red-500"
                            />
                            <span className="text-sm font-medium text-gray-800">
                                First Year Free (Year-1 fee waived)
                            </span>
                        </label>
                    </div>
                </div>

                {/* Output / Verdict column */}
                <div className="lg:col-span-6 space-y-4">
                    {/* Verdict Banner */}
                    <div
                        className={`rounded-2xl border p-5 sm:p-6 shadow-sm ${
                            result.verdict === 'keep'
                                ? 'bg-emerald-50 border-emerald-200'
                                : result.verdict === 'year1-only'
                                  ? 'bg-amber-50 border-amber-200'
                                  : 'bg-red-50 border-red-200'
                        }`}
                    >
                        <p
                            className={`text-xs font-bold uppercase tracking-wider mb-1 ${
                                result.verdict === 'keep'
                                    ? 'text-emerald-800'
                                    : result.verdict === 'year1-only'
                                      ? 'text-amber-800'
                                      : 'text-red-700'
                            }`}
                        >
                            Break-Even Verdict
                        </p>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                            {result.verdict === 'keep'
                                ? `Worth Keeping — Beats $0 Card by ${fmtCad(result.ongoingAdvantage)}/yr`
                                : result.verdict === 'year1-only'
                                  ? `Year-1 Winner Only (+${fmtCad(result.year1Advantage)} Yr 1, ${fmtCad(result.ongoingAdvantage)}/yr after)`
                                  : `Skip the Fee — $0 Card Wins by ${fmtCad(-result.ongoingAdvantage)}/yr`}
                        </h3>
                        <p className="text-sm text-gray-700 leading-relaxed">
                            {result.breakEvenStatus === 'covered-by-credits'
                                ? `Your annual perks/credits (${fmtCad(creditsValue)}) already cover the ${fmtCad(annualFee)} annual fee — your break-even spend is $0/month.`
                                : result.breakEvenStatus === 'unreachable'
                                  ? `Because the paid card’s earn rate (${paidRatePct}%) is not higher than your $0 card (${freeRatePct}%), spending alone cannot recover the remaining ${fmtCad(result.effectiveOngoingFee)} net annual fee.`
                                  : `After ${fmtCad(creditsValue)} in annual credits, you need to spend at least ${fmtCad(result.breakEvenMonthly!)}/month (${fmtCad(result.breakEvenMonthly! * 12)}/year) at a +${result.rateLiftPct.toFixed(1)}% earn-rate lift to break even in Year 2+.`}
                        </p>
                    </div>

                    {/* Key Metrics Grid */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                            <p className="text-xs font-medium text-gray-500">Break-Even Spend / Mo (Yr 2+)</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">
                                {result.breakEvenStatus === 'covered-by-credits'
                                    ? '$0/mo'
                                    : result.breakEvenStatus === 'unreachable'
                                      ? 'N/A'
                                      : `${fmtCad(result.breakEvenMonthly!)}/mo`}
                            </p>
                            <p className="text-[11px] text-gray-500 mt-0.5">
                                Net annual fee after credits: {fmtCad(Math.max(0, result.effectiveOngoingFee))}
                            </p>
                        </div>

                        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                            <p className="text-xs font-medium text-gray-500">Year 1 Net Advantage</p>
                            <p
                                className={`text-2xl font-bold mt-1 ${
                                    result.year1Advantage >= 0 ? 'text-emerald-700' : 'text-red-600'
                                }`}
                            >
                                {result.year1Advantage >= 0 ? '+' : ''}
                                {fmtCad(result.year1Advantage)}
                            </p>
                            <p className="text-[11px] text-gray-500 mt-0.5">
                                Includes bonus ({fmtCad(welcomeBonus)}) {firstYearFree ? '+ FYF waiver' : ''}
                            </p>
                        </div>

                        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                            <p className="text-xs font-medium text-gray-500">Year 2+ Ongoing Advantage</p>
                            <p
                                className={`text-2xl font-bold mt-1 ${
                                    result.ongoingAdvantage >= 0 ? 'text-emerald-700' : 'text-red-600'
                                }`}
                            >
                                {result.ongoingAdvantage >= 0 ? '+' : ''}
                                {fmtCad(result.ongoingAdvantage)}/yr
                            </p>
                            <p className="text-[11px] text-gray-500 mt-0.5">
                                Paid net {fmtCad(result.ongoingPaidNet)} vs. $0 card {fmtCad(result.freeRewardsYr)}
                            </p>
                        </div>

                        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                            <p className="text-xs font-medium text-gray-500">5-Year Net Difference</p>
                            <p
                                className={`text-2xl font-bold mt-1 ${
                                    result.fiveYearAdvantage >= 0 ? 'text-emerald-700' : 'text-red-600'
                                }`}
                            >
                                {result.fiveYearAdvantage >= 0 ? '+' : ''}
                                {fmtCad(result.fiveYearAdvantage)}
                            </p>
                            <p className="text-[11px] text-gray-500 mt-0.5">
                                Paid: {fmtCad(result.fiveYearPaid)} vs. $0: {fmtCad(result.fiveYearFree)}
                            </p>
                        </div>
                    </div>

                    {/* Next step links */}
                    <div className="bg-gray-900 text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div>
                            <p className="text-sm font-bold">Want exact category-by-category math?</p>
                            <p className="text-xs text-gray-300 mt-0.5">
                                Rank all 116 Canadian cards automatically using your real grocery, dining &amp; bill spend.
                            </p>
                        </div>
                        <a
                            href="/finder/?mode=calculator"
                            className="inline-flex items-center justify-center rounded-lg bg-red-600 hover:bg-red-700 px-4 py-2 text-xs font-semibold text-white transition-colors shrink-0"
                        >
                            Open Spend Calculator →
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
