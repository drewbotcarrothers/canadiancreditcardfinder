import { useMemo, useState } from 'react';
import {
    calculateCardValue,
    defaultSpendCalcInputs,
    encodeCalculatorParams,
    SPEND_CATEGORIES,
    totalMonthlySpend,
    type CalcHorizon,
    type PrimaryGrocer,
    type SpendCalcInputs,
    type SpendCategoryId,
} from '../lib/spendCalculator';
import type { CreditCard } from '../lib/types';

interface CompareSpendWidgetProps {
    cardA: CreditCard;
    cardB: CreditCard;
    shortA: string;
    shortB: string;
}

function formatCad(amount: number, showSign = false): string {
    const rounded = Math.round(amount);
    const abs = Math.abs(rounded).toLocaleString('en-CA');
    if (rounded < 0) return `-$${abs}`;
    if (showSign && rounded > 0) return `+$${abs}`;
    return `$${abs}`;
}

export default function CompareSpendWidget({
    cardA,
    cardB,
    shortA,
    shortB,
}: CompareSpendWidgetProps) {
    const hasRogers = cardA.slug.startsWith('rogers-') || cardB.slug.startsWith('rogers-');
    const hasTangerine = cardA.slug.startsWith('tangerine-') || cardB.slug.startsWith('tangerine-');

    const [inputs, setInputs] = useState<SpendCalcInputs>(() => ({
        ...defaultSpendCalcInputs(),
        isRogersCustomer: hasRogers,
    }));

    const resA = useMemo(() => calculateCardValue(cardA, inputs), [cardA, inputs]);
    const resB = useMemo(() => calculateCardValue(cardB, inputs), [cardB, inputs]);

    if (!resA || !resB) {
        return null;
    }

    const monthlyTotal = totalMonthlySpend(inputs.spend);
    const diff = resA.netValue - resB.netValue;
    const absDiff = Math.abs(Math.round(diff));
    const winnerName = diff > 5 ? shortA : diff < -5 ? shortB : null;
    const fullCalcHref = `/finder/?${encodeCalculatorParams(inputs).toString()}`;

    const updateSpend = (cat: SpendCategoryId, val: number) => {
        const clamped = Number.isFinite(val) ? Math.max(0, Math.min(50000, Math.round(val))) : 0;
        setInputs((prev) => ({
            ...prev,
            spend: { ...prev.spend, [cat]: clamped },
        }));
    };

    return (
        <section
            className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 lg:p-8 mb-8"
            aria-labelledby="h2h-spend-heading"
        >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                    <h2 id="h2h-spend-heading" className="text-2xl font-bold text-gray-900">
                        Test your own monthly spend
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                        Adjust your monthly budget to see whether <strong>{shortA}</strong> or{' '}
                        <strong>{shortB}</strong> nets more dollars per year after fees and FX charges.
                    </p>
                </div>
                <div
                    className="inline-flex rounded-xl bg-gray-100 p-1 shrink-0 self-start"
                    role="group"
                    aria-label="Comparison time horizon"
                >
                    {(
                        [
                            ['ongoing', 'Year 2+ ongoing'],
                            ['year1', 'Year 1 (+ bonus)'],
                        ] as [CalcHorizon, string][]
                    ).map(([val, label]) => (
                        <button
                            key={val}
                            type="button"
                            onClick={() => setInputs((prev) => ({ ...prev, horizon: val }))}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                                inputs.horizon === val
                                    ? 'bg-white text-gray-900 shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Winner Banner */}
            <div className="rounded-xl bg-gray-900 text-white p-4 sm:p-5 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                        Based on {formatCad(monthlyTotal)}/mo ({formatCad(monthlyTotal * 12)}/yr)
                    </p>
                    <p className="text-lg sm:text-xl font-bold mt-0.5">
                        {winnerName
                            ? `${winnerName} leads by ${formatCad(absDiff)}/yr`
                            : `Virtual tie (within $5/yr)`}
                    </p>
                </div>
                <a
                    href={fullCalcHref}
                    className="inline-flex items-center justify-center rounded-lg bg-red-600 hover:bg-red-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors shrink-0"
                >
                    Compare against all 100+ cards →
                </a>
            </div>

            {/* Side-by-Side Live Results */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {[
                    { name: shortA, res: resA, isWinner: diff > 5 },
                    { name: shortB, res: resB, isWinner: diff < -5 },
                ].map(({ name, res, isWinner }) => (
                    <div
                        key={res.card.slug}
                        className={`rounded-xl p-4 border-2 ${
                            isWinner ? 'border-green-500 bg-green-50/40' : 'border-gray-200 bg-gray-50/50'
                        }`}
                    >
                        <div className="flex items-start justify-between gap-2 mb-3">
                            <div>
                                <p className="font-bold text-gray-900">{name}</p>
                                <p className="text-xs text-gray-500">
                                    {res.programLabel}
                                    {!res.isCashBack && ` (${res.centsPerPoint}¢ floor)`}
                                </p>
                            </div>
                            <div className="text-right">
                                <p
                                    className={`text-2xl font-extrabold leading-tight ${
                                        res.netValue >= 0 ? 'text-green-700' : 'text-red-600'
                                    }`}
                                >
                                    {formatCad(res.netValue, true)}
                                    <span className="text-xs font-medium text-gray-500">/yr</span>
                                </p>
                                {isWinner && (
                                    <span className="inline-block text-[10px] font-bold uppercase tracking-wide text-green-700">
                                        Higher net value
                                    </span>
                                )}
                            </div>
                        </div>

                        <dl className="grid grid-cols-2 gap-2 text-xs border-t border-gray-200/80 pt-3">
                            <div>
                                <dt className="text-gray-500">Spend rewards</dt>
                                <dd className="font-semibold text-gray-900">
                                    {formatCad(res.annualGrossRewards, true)}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-gray-500">Annual fee</dt>
                                <dd className="font-semibold text-gray-900">
                                    {res.annualFee > 0 ? `-${formatCad(res.annualFee)}` : '$0'}
                                </dd>
                            </div>
                            {inputs.horizon === 'year1' && (
                                <div>
                                    <dt className="text-gray-500">Welcome bonus</dt>
                                    <dd className="font-semibold text-red-600">
                                        {res.welcomeBonusValue > 0
                                            ? formatCad(res.welcomeBonusValue, true)
                                            : '$0'}
                                    </dd>
                                </div>
                            )}
                            <div>
                                <dt className="text-gray-500">FX fees ({res.fxFeePercent}%)</dt>
                                <dd className="font-semibold text-gray-900">
                                    {res.annualFxCost > 0 ? `-${formatCad(res.annualFxCost)}` : '$0'}
                                </dd>
                            </div>
                        </dl>

                        {res.acceptanceWarning && (
                            <p className="mt-2.5 text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                                {res.acceptanceWarning}
                            </p>
                        )}
                    </div>
                ))}
            </div>

            {/* Compact Spend Inputs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {SPEND_CATEGORIES.map((cat) => (
                    <div key={cat.id}>
                        <label
                            htmlFor={`h2h-${cat.id}`}
                            className="block text-xs font-medium text-gray-600 mb-1 truncate"
                        >
                            {cat.shortLabel} ($/mo)
                        </label>
                        <input
                            id={`h2h-${cat.id}`}
                            type="number"
                            min={0}
                            max={50000}
                            step={cat.step}
                            value={inputs.spend[cat.id] || 0}
                            onChange={(e) =>
                                updateSpend(cat.id, parseInt(e.target.value || '0', 10))
                            }
                            className="w-full rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                        />
                    </div>
                ))}
            </div>

            {/* Contextual Canadian Wallet Toggles */}
            <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-gray-100 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                    <label htmlFor="h2h-grocer" className="text-gray-600 font-medium">
                        Primary grocer:
                    </label>
                    <select
                        id="h2h-grocer"
                        value={inputs.primaryGrocer}
                        onChange={(e) =>
                            setInputs((prev) => ({
                                ...prev,
                                primaryGrocer: e.target.value as PrimaryGrocer,
                            }))
                        }
                        className="rounded-lg border border-gray-300 bg-white px-2.5 py-1 text-xs sm:text-sm text-gray-900 focus:border-red-500 focus:outline-none"
                    >
                        <option value="mixed">Mixed / Other</option>
                        <option value="loblaws">Loblaws / No Frills</option>
                        <option value="sobeys">Sobeys / FreshCo</option>
                        <option value="costco">Costco (Mastercard only)</option>
                    </select>
                </div>

                {hasRogers && (
                    <label className="inline-flex items-center gap-1.5 cursor-pointer text-gray-700">
                        <input
                            type="checkbox"
                            checked={inputs.isRogersCustomer}
                            onChange={(e) =>
                                setInputs((prev) => ({ ...prev, isRogersCustomer: e.target.checked }))
                            }
                            className="h-4 w-4 accent-red-600 rounded"
                        />
                        Rogers / Fido / Shaw customer (2% rate)
                    </label>
                )}

                {hasTangerine && (
                    <label className="inline-flex items-center gap-1.5 cursor-pointer text-gray-700">
                        <input
                            type="checkbox"
                            checked={inputs.hasTangerineSavings}
                            onChange={(e) =>
                                setInputs((prev) => ({
                                    ...prev,
                                    hasTangerineSavings: e.target.checked,
                                }))
                            }
                            className="h-4 w-4 accent-red-600 rounded"
                        />
                        Tangerine Savings (3rd 2% category)
                    </label>
                )}
            </div>
        </section>
    );
}
