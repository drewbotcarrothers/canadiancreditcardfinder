import { useMemo, useState } from 'react';

export interface NoFxCardOption {
    slug: string;
    name: string;
    issuer: string;
    network: string;
    annualFee: number;
    annualFeeDisplay: string;
    rewardsProgram: string;
}

interface FxFeeCalculatorProps {
    noFxCards: NoFxCardOption[];
}

interface FxPreset {
    id: string;
    label: string;
    travelCad: number;
    onlineCad: number;
}

const FX_PRESETS: readonly FxPreset[] = [
    { id: 'occasional', label: 'Occasional U.S. shopper ($1,500/yr)', travelCad: 500, onlineCad: 1000 },
    { id: 'annual-trip', label: 'Annual vacation ($5,000/yr)', travelCad: 3500, onlineCad: 1500 },
    { id: 'frequent', label: 'Frequent traveller ($12,000/yr)', travelCad: 9000, onlineCad: 3000 },
    { id: 'snowbird', label: 'Snowbird / nomad ($25,000/yr)', travelCad: 20000, onlineCad: 5000 },
];

function formatCad(amount: number, showSign = false): string {
    const rounded = Math.round(amount);
    const abs = Math.abs(rounded).toLocaleString('en-CA');
    if (rounded < 0) return `-$${abs}`;
    if (showSign && rounded > 0) return `+$${abs}`;
    return `$${abs}`;
}

export default function FxFeeCalculator({ noFxCards }: FxFeeCalculatorProps) {
    const [travelCad, setTravelCad] = useState<number>(3500);
    const [onlineCad, setOnlineCad] = useState<number>(1500);
    const [currentFxPct, setCurrentFxPct] = useState<number>(2.5);
    const [targetAnnualFee, setTargetAnnualFee] = useState<number>(0);

    const totalForeignCad = travelCad + onlineCad;

    const math = useMemo(() => {
        const fxFeesPaid = (totalForeignCad * currentFxPct) / 100;
        const netSavings = fxFeesPaid - targetAnnualFee;
        const breakEvenSpend =
            currentFxPct > 0 && targetAnnualFee > 0 ? targetAnnualFee / (currentFxPct / 100) : 0;

        const rankedCards = noFxCards
            .map((card) => {
                const netVsFee = fxFeesPaid - card.annualFee;
                const cardBreakEven =
                    currentFxPct > 0 && card.annualFee > 0
                        ? card.annualFee / (currentFxPct / 100)
                        : 0;
                return { ...card, netVsFee, cardBreakEven };
            })
            .sort((a, b) => b.netVsFee - a.netVsFee || a.annualFee - b.annualFee);

        return {
            fxFeesPaid,
            netSavings,
            breakEvenSpend,
            rankedCards,
        };
    }, [totalForeignCad, currentFxPct, targetAnnualFee, noFxCards]);

    return (
        <div className="space-y-6">
            {/* Quick Spending Profiles */}
            <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                    Quick foreign-spend profiles
                </p>
                <div className="flex flex-wrap gap-2">
                    {FX_PRESETS.map((preset) => {
                        const active =
                            travelCad === preset.travelCad && onlineCad === preset.onlineCad;
                        return (
                            <button
                                key={preset.id}
                                type="button"
                                onClick={() => {
                                    setTravelCad(preset.travelCad);
                                    setOnlineCad(preset.onlineCad);
                                }}
                                className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                                    active
                                        ? 'border-gray-900 bg-gray-900 text-white'
                                        : 'border-gray-300 bg-white text-gray-700 hover:border-red-600 hover:text-red-600'
                                }`}
                            >
                                {preset.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Live Verdict Banner */}
            <div className="rounded-xl bg-gray-900 text-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Hidden FX fees paid on {formatCad(totalForeignCad)}/yr at {currentFxPct}% markup
                    </p>
                    <div className="flex flex-wrap items-baseline gap-3 mt-1">
                        <p className="text-4xl font-extrabold text-amber-400 tracking-tight">
                            {formatCad(math.fxFeesPaid)}
                            <span className="text-sm font-medium text-gray-400">/yr lost to FX fees</span>
                        </p>
                    </div>
                    <span
                        className={`inline-block mt-2.5 text-xs font-semibold rounded-full px-3 py-1 ${
                            math.netSavings >= 0
                                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                                : 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
                        }`}
                    >
                        {targetAnnualFee === 0
                            ? `A $0 no-FX card saves you ${formatCad(math.fxFeesPaid)}/yr immediately`
                            : math.netSavings >= 0
                              ? `Clears a ${formatCad(targetAnnualFee)} annual fee with ${formatCad(math.netSavings, true)}/yr left over`
                              : `Need ${formatCad(math.breakEvenSpend)}/yr foreign spend to cover a ${formatCad(targetAnnualFee)} fee from FX savings alone`}
                    </span>
                </div>
                <a
                    href="/no-foreign-transaction-fee-credit-cards/"
                    className="inline-flex items-center justify-center rounded-lg bg-red-600 hover:bg-red-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors shrink-0"
                >
                    Compare all 0% FX cards →
                </a>
            </div>

            {/* 4 Formula Pills */}
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Annual foreign spend</dt>
                    <dd className="text-lg font-bold text-gray-900 mt-0.5">
                        {formatCad(totalForeignCad)}/yr
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                        ~{formatCad(totalForeignCad / 12)}/mo average
                    </p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">FX fee cost ({currentFxPct}%)</dt>
                    <dd className="text-lg font-bold text-red-600 mt-0.5">
                        -{formatCad(math.fxFeesPaid)}/yr
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">On a typical Canadian card</p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Net FX savings (after fee)</dt>
                    <dd
                        className={`text-lg font-bold mt-0.5 ${
                            math.netSavings >= 0 ? 'text-emerald-700' : 'text-red-600'
                        }`}
                    >
                        {formatCad(math.netSavings, true)}/yr
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                        Using a {formatCad(targetAnnualFee)}/yr 0% FX card
                    </p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Fee break-even spend</dt>
                    <dd className="text-lg font-bold text-gray-900 mt-0.5">
                        {math.breakEvenSpend > 0 ? `${formatCad(math.breakEvenSpend)}/yr` : '$0/yr'}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                        Pure FX break-even at {currentFxPct}%
                    </p>
                </div>
            </dl>

            {/* Input Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                <div>
                    <label htmlFor="fx-travel" className="block text-xs font-semibold text-gray-700 mb-1">
                        Travel abroad spend (CAD/yr)
                    </label>
                    <input
                        id="fx-travel"
                        type="number"
                        min={0}
                        max={200000}
                        step={250}
                        value={travelCad}
                        onChange={(e) => {
                            const v = parseInt(e.target.value || '0', 10);
                            setTravelCad(Number.isFinite(v) ? Math.max(0, Math.min(200000, v)) : 0);
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                    />
                </div>

                <div>
                    <label htmlFor="fx-online" className="block text-xs font-semibold text-gray-700 mb-1">
                        Foreign online / USD bills (CAD/yr)
                    </label>
                    <input
                        id="fx-online"
                        type="number"
                        min={0}
                        max={200000}
                        step={250}
                        value={onlineCad}
                        onChange={(e) => {
                            const v = parseInt(e.target.value || '0', 10);
                            setOnlineCad(Number.isFinite(v) ? Math.max(0, Math.min(200000, v)) : 0);
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                    />
                </div>

                <div>
                    <label htmlFor="fx-rate" className="block text-xs font-semibold text-gray-700 mb-1">
                        Current card FX markup (%)
                    </label>
                    <select
                        id="fx-rate"
                        value={currentFxPct}
                        onChange={(e) => setCurrentFxPct(parseFloat(e.target.value))}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none"
                    >
                        <option value={2.5}>2.5% (standard Canadian card)</option>
                        <option value={3.0}>3.0% (higher-fee cards)</option>
                        <option value={1.5}>1.5% (reduced FX markup)</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="fx-target-fee" className="block text-xs font-semibold text-gray-700 mb-1">
                        Compare 0% FX card fee ($)
                    </label>
                    <select
                        id="fx-target-fee"
                        value={targetAnnualFee}
                        onChange={(e) => setTargetAnnualFee(parseInt(e.target.value, 10))}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none"
                    >
                        <option value={0}>$0 (e.g. Home Trust Preferred Visa)</option>
                        <option value={120}>$120 (e.g. Scotiabank Gold Amex)</option>
                        <option value={150}>$150 (e.g. Scotiabank Passport VI)</option>
                        <option value={399}>$399 (e.g. Scotiabank Platinum Amex)</option>
                    </select>
                </div>
            </div>

            {/* Live Comparison Across All 0% FX Canadian Cards */}
            {math.rankedCards.length > 0 && (
                <div className="pt-4 border-t border-gray-100">
                    <h3 className="text-base font-bold text-gray-900 mb-1">
                        How Canadian 0% FX cards stack up at {formatCad(totalForeignCad)}/yr foreign spend
                    </h3>
                    <p className="text-xs text-gray-500 mb-3">
                        Pure FX savings minus each card&apos;s annual fee (before counting rewards, lounge passes, or travel insurance).
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-gray-200">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500 border-b border-gray-200">
                                <tr>
                                    <th scope="col" className="py-2.5 px-3 font-semibold">Card</th>
                                    <th scope="col" className="py-2.5 px-3 font-semibold">Annual fee</th>
                                    <th scope="col" className="py-2.5 px-3 font-semibold text-right">
                                        FX fee break-even
                                    </th>
                                    <th scope="col" className="py-2.5 px-3 font-semibold text-right">
                                        Net FX savings
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 bg-white">
                                {math.rankedCards.map((card) => (
                                    <tr key={card.slug} className="hover:bg-gray-50/70">
                                        <td className="py-2.5 px-3">
                                            <a
                                                href={`/card/${card.slug}/`}
                                                className="font-semibold text-gray-900 hover:text-red-600 underline decoration-gray-300 hover:decoration-red-600 underline-offset-2"
                                            >
                                                {card.name}
                                            </a>
                                            <span className="block text-xs text-gray-500">
                                                {card.issuer}
                                                {card.network ? ` · ${card.network}` : ''}
                                            </span>
                                        </td>
                                        <td className="py-2.5 px-3 text-gray-700 whitespace-nowrap">
                                            {card.annualFeeDisplay}
                                        </td>
                                        <td className="py-2.5 px-3 text-right text-gray-600 whitespace-nowrap">
                                            {card.cardBreakEven > 0
                                                ? `${formatCad(card.cardBreakEven)}/yr`
                                                : '$0/yr'}
                                        </td>
                                        <td
                                            className={`py-2.5 px-3 text-right font-bold whitespace-nowrap ${
                                                card.netVsFee >= 0 ? 'text-emerald-700' : 'text-red-600'
                                            }`}
                                        >
                                            {formatCad(card.netVsFee, true)}/yr
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <p className="text-[11px] text-gray-500">
                Note: Even 0% FX credit cards still convert foreign currencies using the Visa, Mastercard, or American Express network exchange rate. Avoid Dynamic Currency Conversion (&ldquo;pay in CAD&rdquo;) at foreign terminals, which typically adds 4%–8% on top.
            </p>
        </div>
    );
}
