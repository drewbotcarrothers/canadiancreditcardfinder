import { useMemo, useState } from 'react';
import { isUsDollarCard } from '../lib/hubs';
import {
    calculateCardValue,
    defaultSpendCalcInputs,
    encodeCalculatorParams,
    getProgramConfig,
    SPEND_CATEGORIES,
    SPEND_PRESETS,
    totalMonthlySpend,
    type CalcHorizon,
    type PrimaryGrocer,
    type SpendCalcInputs,
    type SpendCategoryId,
} from '../lib/spendCalculator';
import type { CreditCard } from '../lib/types';

interface CardWorthCalculatorProps {
    card: CreditCard;
}

function formatCad(amount: number, showSign = false): string {
    const rounded = Math.round(amount);
    const abs = Math.abs(rounded).toLocaleString('en-CA');
    if (rounded < 0) return `-$${abs}`;
    if (showSign && rounded > 0) return `+$${abs}`;
    return `$${abs}`;
}

function formatUsd(amount: number, showSign = false): string {
    const rounded = Math.round(amount);
    const abs = Math.abs(rounded).toLocaleString('en-CA');
    if (rounded < 0) return `-US$${abs}`;
    if (showSign && rounded > 0) return `+US$${abs}`;
    return `US$${abs}`;
}

function totalAmortizedInterest(principal: number, annualRatePct: number, months: number): number {
    if (principal <= 0 || months <= 0 || annualRatePct <= 0) return 0;
    const r = annualRatePct / 100 / 12;
    const payment = (principal * r) / (1 - Math.pow(1 + r, -months));
    return Math.max(0, payment * months - principal);
}

function monthlyAmortizedPayment(principal: number, annualRatePct: number, months: number): number {
    if (principal <= 0 || months <= 0) return 0;
    if (annualRatePct <= 0) return principal / months;
    const r = annualRatePct / 100 / 12;
    return (principal * r) / (1 - Math.pow(1 + r, -months));
}

function RewardsCardCalculator({ card }: { card: CreditCard }) {
    const isRogers = card.slug.startsWith('rogers-');
    const isTangerine = card.slug.startsWith('tangerine-');
    const progConfig = useMemo(() => getProgramConfig(card.rewardsProgram), [card.rewardsProgram]);

    const [inputs, setInputs] = useState<SpendCalcInputs>(() => ({
        ...defaultSpendCalcInputs(),
        isRogersCustomer: isRogers,
    }));
    const [showBreakdown, setShowBreakdown] = useState(false);

    const res = useMemo(() => calculateCardValue(card, inputs), [card, inputs]);

    if (!res) {
        return null;
    }

    const monthlyTotal = totalMonthlySpend(inputs.spend);
    const annualTotal = monthlyTotal * 12;
    const fullCalcHref = `/finder/?${encodeCalculatorParams(inputs).toString()}`;

    const updateSpend = (cat: SpendCategoryId, val: number) => {
        const clamped = Number.isFinite(val) ? Math.max(0, Math.min(50000, Math.round(val))) : 0;
        setInputs((prev) => ({
            ...prev,
            spend: { ...prev.spend, [cat]: clamped },
        }));
    };

    const applyPreset = (presetId: string) => {
        const preset = SPEND_PRESETS.find((p) => p.id === presetId);
        if (!preset) return;
        setInputs((prev) => ({
            ...prev,
            spend: { ...preset.spend },
            primaryGrocer: preset.primaryGrocer ?? prev.primaryGrocer,
        }));
    };

    const updatePointValue = (rawVal: number) => {
        if (!progConfig) return;
        if (!Number.isFinite(rawVal) || rawVal <= 0) return;
        const clamped = Math.max(progConfig.minCents, Math.min(progConfig.maxCents, rawVal));
        setInputs((prev) => ({
            ...prev,
            customPointValues: {
                ...prev.customPointValues,
                [progConfig.key]: clamped,
            },
        }));
    };

    const resetPointValue = () => {
        if (!progConfig) return;
        setInputs((prev) => {
            const next = { ...prev.customPointValues };
            delete next[progConfig.key];
            return { ...prev, customPointValues: next };
        });
    };

    const isCustomCpp =
        Boolean(progConfig) &&
        typeof inputs.customPointValues[progConfig!.key] === 'number' &&
        inputs.customPointValues[progConfig!.key] !== progConfig!.defaultCents;

    let verdictText: string;
    let verdictTone: 'green' | 'amber' | 'red';
    if (res.annualFee === 0 && res.netValue >= 0) {
        verdictText =
            inputs.horizon === 'year1' && res.firstYearFeeWaived
                ? 'First-year fee waived — positive net value'
                : '$0 annual fee — every dollar earned is net return';
        verdictTone = 'green';
    } else if (res.netValue >= 25) {
        verdictText = `Yes — rewards comfortably cover the ${formatCad(res.annualFee)} fee`;
        verdictTone = 'green';
    } else if (res.netValue >= 0) {
        verdictText = `Roughly breaks even after the ${formatCad(res.annualFee)} fee`;
        verdictTone = 'amber';
    } else {
        verdictText = `Hard to justify the ${formatCad(res.annualFee)} fee at this spend`;
        verdictTone = 'red';
    }

    const verdictBadgeClass =
        verdictTone === 'green'
            ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
            : verdictTone === 'amber'
              ? 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
              : 'bg-red-500/20 text-red-200 border border-red-400/30';

    return (
        <section
            id="worth-it-calculator"
            className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 lg:p-8 mb-8 scroll-mt-24"
            aria-labelledby="worth-calc-heading"
        >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-red-600 mb-1">
                        Personal Value Calculator
                    </p>
                    <h2 id="worth-calc-heading" className="text-2xl font-bold text-gray-900">
                        Is the {card.creditCardName} worth it for you?
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                        Plug in your monthly spending to estimate your net annual return after fees and foreign transaction charges.
                    </p>
                </div>
                <div
                    className="inline-flex rounded-xl bg-gray-100 p-1 shrink-0 self-start"
                    role="group"
                    aria-label="Calculation horizon"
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
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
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

            {/* Live Verdict Banner */}
            <div className="rounded-xl bg-gray-900 text-white p-5 mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                        Estimated {inputs.horizon === 'year1' ? 'Year 1' : 'ongoing annual'} net value on{' '}
                        {formatCad(monthlyTotal)}/mo ({formatCad(annualTotal)}/yr)
                    </p>
                    <div className="flex flex-wrap items-baseline gap-3 mt-1">
                        <p
                            className={`text-3xl sm:text-4xl font-extrabold leading-tight ${
                                res.netValue >= 0 ? 'text-emerald-400' : 'text-red-400'
                            }`}
                        >
                            {formatCad(res.netValue, true)}
                            <span className="text-sm font-medium text-gray-400">/yr</span>
                        </p>
                        <span className="text-xs font-semibold text-gray-300 bg-white/10 rounded-full px-2.5 py-1">
                            {res.effectiveReturnPct.toFixed(2)}% net return
                        </span>
                    </div>
                    <span
                        className={`inline-block mt-2.5 text-xs font-semibold rounded-full px-3 py-1 ${verdictBadgeClass}`}
                    >
                        {verdictText}
                    </span>
                </div>
                <a
                    href={fullCalcHref}
                    className="inline-flex items-center justify-center rounded-lg bg-red-600 hover:bg-red-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors shrink-0"
                >
                    See if another card beats it →
                </a>
            </div>

            {/* 4 Formula Summary Pills */}
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Spend rewards</dt>
                    <dd className="text-lg font-bold text-gray-900 mt-0.5">
                        {formatCad(res.annualGrossRewards, true)}
                    </dd>
                    <p className="text-[11px] text-gray-500 truncate mt-0.5">
                        {res.programLabel}
                        {!res.isCashBack && ` @ ${res.centsPerPoint}¢/pt`}
                    </p>
                </div>

                {inputs.horizon === 'year1' ? (
                    <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                        <dt className="text-xs text-gray-500">Welcome bonus</dt>
                        <dd className="text-lg font-bold text-red-600 mt-0.5">
                            {res.welcomeBonusValue > 0 ? formatCad(res.welcomeBonusValue, true) : '$0'}
                        </dd>
                        <p className="text-[11px] text-gray-500 mt-0.5">
                            {res.welcomeBonusValue > 0 ? 'Estimated 1st-year offer' : 'No listed cash/pts bonus'}
                        </p>
                    </div>
                ) : (
                    <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                        <dt className="text-xs text-gray-500">Avg. earn rate</dt>
                        <dd className="text-lg font-bold text-gray-900 mt-0.5">
                            {annualTotal > 0 ? `${((res.annualGrossRewards / annualTotal) * 100).toFixed(2)}%` : '0.00%'}
                        </dd>
                        <p className="text-[11px] text-gray-500 mt-0.5">Before fees &amp; FX</p>
                    </div>
                )}

                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Annual fee</dt>
                    <dd className="text-lg font-bold text-gray-900 mt-0.5">
                        {res.annualFee > 0 ? `-${formatCad(res.annualFee)}` : '$0'}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                        {inputs.horizon === 'year1' && res.firstYearFeeWaived
                            ? 'First year waived'
                            : card.annualFeeDisplay}
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">FX fees ({res.fxFeePercent}%)</dt>
                    <dd
                        className={`text-lg font-bold mt-0.5 ${
                            res.fxFeePercent === 0 ? 'text-emerald-700' : 'text-gray-900'
                        }`}
                    >
                        {res.annualFxCost > 0 ? `-${formatCad(res.annualFxCost)}` : '$0'}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                        {res.fxFeePercent === 0
                            ? 'No foreign transaction fee'
                            : `On ${formatCad(inputs.spend.foreign * 12)}/yr foreign spend`}
                    </p>
                </div>
            </dl>

            {res.acceptanceWarning && (
                <div className="mb-5 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs sm:text-sm text-amber-900">
                    <strong>Acceptance note:</strong> {res.acceptanceWarning}
                </div>
            )}

            {/* Quick Budget Presets */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-xs font-medium text-gray-500">Quick budgets:</span>
                {SPEND_PRESETS.map((preset) => (
                    <button
                        key={preset.id}
                        type="button"
                        onClick={() => applyPreset(preset.id)}
                        className="rounded-full border border-gray-200 bg-gray-50 hover:bg-gray-100 hover:border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 transition-colors cursor-pointer"
                    >
                        {preset.label}
                    </button>
                ))}
            </div>

            {/* 8-Category Monthly Spend Inputs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {SPEND_CATEGORIES.map((cat) => (
                    <div key={cat.id}>
                        <label
                            htmlFor={`worth-${cat.id}`}
                            className="block text-xs font-medium text-gray-600 mb-1 truncate"
                            title={cat.hint}
                        >
                            {cat.shortLabel} ($/mo)
                        </label>
                        <input
                            id={`worth-${cat.id}`}
                            type="number"
                            min={0}
                            max={50000}
                            step={cat.step}
                            value={inputs.spend[cat.id] || 0}
                            onChange={(e) => updateSpend(cat.id, parseInt(e.target.value || '0', 10))}
                            className="w-full rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                        />
                    </div>
                ))}
            </div>

            {/* Contextual Canadian Wallet & Point Value Controls */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-4 border-t border-gray-100 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                    <label htmlFor="worth-grocer" className="text-gray-600 font-medium">
                        Primary grocer:
                    </label>
                    <select
                        id="worth-grocer"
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

                {isRogers && (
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

                {isTangerine && (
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

                {!res.isCashBack && progConfig && (
                    <div className="flex flex-wrap items-center gap-2">
                        <label htmlFor="worth-cpp" className="text-gray-600 font-medium">
                            Point value:
                        </label>
                        <div className="inline-flex items-center gap-1">
                            <input
                                id="worth-cpp"
                                type="number"
                                min={progConfig.minCents}
                                max={progConfig.maxCents}
                                step={progConfig.stepCents}
                                value={res.centsPerPoint}
                                onChange={(e) => updatePointValue(parseFloat(e.target.value))}
                                className="w-20 rounded-lg border border-gray-300 bg-white px-2 py-1 text-xs sm:text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none"
                            />
                            <span className="text-gray-500 text-xs">¢/pt</span>
                        </div>
                        {progConfig.travelCents > progConfig.defaultCents &&
                            res.centsPerPoint !== progConfig.travelCents && (
                                <button
                                    type="button"
                                    onClick={() => updatePointValue(progConfig.travelCents)}
                                    className="text-xs font-medium text-red-600 hover:text-red-700 underline underline-offset-2 cursor-pointer"
                                >
                                    Try {progConfig.travelCents}¢ travel value
                                </button>
                            )}
                        {isCustomCpp && (
                            <button
                                type="button"
                                onClick={resetPointValue}
                                className="text-xs text-gray-500 hover:text-gray-800 underline underline-offset-2 cursor-pointer"
                            >
                                Reset to {progConfig.defaultCents}¢ floor
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Expandable Category Math Breakdown */}
            <div className="mt-4 pt-4 border-t border-gray-100">
                <button
                    type="button"
                    onClick={() => setShowBreakdown((prev) => !prev)}
                    aria-expanded={showBreakdown}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors cursor-pointer"
                >
                    <span>{showBreakdown ? 'Hide' : 'Show'} category math breakdown</span>
                    <svg
                        className={`w-4 h-4 transition-transform ${showBreakdown ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                        />
                    </svg>
                </button>

                {showBreakdown && (
                    <div className="mt-4">
                        <div className="overflow-x-auto rounded-xl border border-gray-200">
                            <table className="w-full text-left text-xs sm:text-sm">
                                <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                                    <tr>
                                        <th className="py-2.5 px-3 font-semibold">Category</th>
                                        <th className="py-2.5 px-3 font-semibold text-right">Annual spend</th>
                                        <th className="py-2.5 px-3 font-semibold text-right">Earn rate</th>
                                        <th className="py-2.5 px-3 font-semibold text-right">Est. rewards</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {res.breakdown.map((item) => {
                                        const isPicked = res.selectedDynamicCategories.includes(item.category);
                                        return (
                                            <tr key={item.category} className="bg-white">
                                                <td className="py-2 px-3 font-medium text-gray-900">
                                                    <span>{item.label}</span>
                                                    {isPicked && (
                                                        <span className="ml-2 inline-block rounded-full bg-orange-100 text-orange-800 px-2 py-0.5 text-[10px] font-semibold">
                                                            2% pick
                                                        </span>
                                                    )}
                                                    {item.capHit && (
                                                        <span className="ml-2 inline-block rounded-full bg-amber-100 text-amber-800 px-2 py-0.5 text-[10px] font-semibold">
                                                            Cap hit
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="py-2 px-3 text-right text-gray-600">
                                                    {formatCad(item.annualSpend)}
                                                </td>
                                                <td className="py-2 px-3 text-right font-medium text-gray-800">
                                                    {item.rateDisplay}
                                                </td>
                                                <td className="py-2 px-3 text-right font-semibold text-gray-900">
                                                    {formatCad(item.dollarsEarned)}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                        {res.note && (
                            <p className="mt-3 text-xs text-gray-600">
                                <strong>Card math note:</strong> {res.note}
                            </p>
                        )}
                        {!res.isCashBack && progConfig && (
                            <p className="mt-1.5 text-xs text-gray-500">
                                <strong>Point floor:</strong> {progConfig.floorNote}.
                            </p>
                        )}
                    </div>
                )}

                <p className="mt-3 text-[11px] text-gray-500">
                    Estimates use published earn rates and conservative base point floors. Welcome bonuses, caps, and merchant categories change — confirm terms on the issuer&apos;s page before applying.
                </p>
            </div>
        </section>
    );
}

function UsdCardCalculator({ card }: { card: CreditCard }) {
    const [annualUsdSpend, setAnnualUsdSpend] = useState(3000);
    const [cadCardFxPct, setCadCardFxPct] = useState(2.5);

    const isBmoUsd = card.slug === 'bmo-u-s-dollar-mastercard';
    const baseUsdFee = Number.isFinite(card.annualFee) && card.annualFee > 0 ? card.annualFee : 0;
    const bmoRebateEarned = isBmoUsd && annualUsdSpend >= 3000;
    const effectiveFee = bmoRebateEarned ? 0 : baseUsdFee;

    const avoidedFx = (annualUsdSpend * cadCardFxPct) / 100;
    const netUsdSavings = avoidedFx - effectiveFee;
    const breakEvenSpend = cadCardFxPct > 0 && baseUsdFee > 0 ? (baseUsdFee / (cadCardFxPct / 100)) : 0;

    const hasRewardsProgram =
        Boolean(card.rewardsProgram) && !/^(n\/a|none|-)$/i.test(card.rewardsProgram.trim());

    return (
        <section
            id="worth-it-calculator"
            className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 lg:p-8 mb-8 scroll-mt-24"
            aria-labelledby="worth-calc-heading"
        >
            <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-red-600 mb-1">
                    U.S. Dollar Fee Break-Even Calculator
                </p>
                <h2 id="worth-calc-heading" className="text-2xl font-bold text-gray-900">
                    Does the {card.creditCardName} annual fee pay for itself?
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                    Most Canadian-dollar credit cards add a 2.5% foreign transaction fee on U.S. purchases. Enter your annual U.S. dollar spend to see if USD billing clears this card&apos;s annual fee.
                </p>
            </div>

            <div className="rounded-xl bg-gray-900 text-white p-5 mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                        Estimated net annual USD savings on {formatUsd(annualUsdSpend)}/yr spend
                    </p>
                    <p
                        className={`text-3xl sm:text-4xl font-extrabold leading-tight mt-1 ${
                            netUsdSavings >= 0 ? 'text-emerald-400' : 'text-red-400'
                        }`}
                    >
                        {formatUsd(netUsdSavings, true)}
                        <span className="text-sm font-medium text-gray-400">/yr</span>
                    </p>
                    <span
                        className={`inline-block mt-2.5 text-xs font-semibold rounded-full px-3 py-1 ${
                            netUsdSavings >= 0
                                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                                : 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
                        }`}
                    >
                        {bmoRebateEarned
                            ? 'Clears the US$3,000 threshold — annual fee rebated next year'
                            : netUsdSavings >= 0
                              ? `Clears the ${formatUsd(baseUsdFee)} annual fee in avoided FX fees`
                              : `Need ${formatUsd(breakEvenSpend)}/yr USD spend to break even at ${cadCardFxPct}% FX`}
                    </span>
                </div>
                <a
                    href="/best/us-dollar/"
                    className="inline-flex items-center justify-center rounded-lg bg-red-600 hover:bg-red-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors shrink-0"
                >
                    Compare U.S. dollar cards →
                </a>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Avoided FX fees ({cadCardFxPct}%)</dt>
                    <dd className="text-lg font-bold text-emerald-700 mt-0.5">
                        {formatUsd(avoidedFx, true)}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">Compared to a standard CAD card</p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Effective annual fee</dt>
                    <dd className="text-lg font-bold text-gray-900 mt-0.5">
                        {effectiveFee > 0 ? `-${formatUsd(effectiveFee)}` : 'US$0'}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                        {bmoRebateEarned
                            ? `Rebated next year (listed ${formatUsd(baseUsdFee)})`
                            : card.annualFeeDisplay}
                    </p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Break-even USD spend</dt>
                    <dd className="text-lg font-bold text-gray-900 mt-0.5">
                        {breakEvenSpend > 0 ? `${formatUsd(breakEvenSpend)}/yr` : 'US$0/yr'}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                        {isBmoUsd ? 'Fee rebated at US$3,000/yr spend' : 'Pure FX fee break-even'}
                    </p>
                </div>
            </dl>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                    <div className="flex items-center justify-between mb-1">
                        <label htmlFor="usd-annual-spend" className="text-xs font-medium text-gray-700">
                            Annual U.S. dollar spend (US$/yr)
                        </label>
                        <span className="text-xs font-bold text-gray-900">
                            {formatUsd(annualUsdSpend)}/yr
                        </span>
                    </div>
                    <input
                        id="usd-annual-spend"
                        type="number"
                        min={0}
                        max={200000}
                        step={250}
                        value={annualUsdSpend}
                        onChange={(e) => {
                            const v = parseInt(e.target.value || '0', 10);
                            setAnnualUsdSpend(Number.isFinite(v) ? Math.max(0, Math.min(200000, v)) : 0);
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 mb-2"
                    />
                    <div className="flex flex-wrap gap-1.5">
                        {[1000, 3000, 6000, 12000].map((amt) => (
                            <button
                                key={amt}
                                type="button"
                                onClick={() => setAnnualUsdSpend(amt)}
                                className={`rounded-full px-2.5 py-0.5 text-xs font-medium border cursor-pointer transition-colors ${
                                    annualUsdSpend === amt
                                        ? 'border-red-600 bg-red-50 text-red-700'
                                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                US${amt.toLocaleString('en-CA')}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label htmlFor="usd-fx-compare" className="block text-xs font-medium text-gray-700 mb-1">
                        Compare against CAD card FX fee
                    </label>
                    <select
                        id="usd-fx-compare"
                        value={cadCardFxPct}
                        onChange={(e) => setCadCardFxPct(parseFloat(e.target.value))}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                    >
                        <option value={2.5}>2.5% (typical Canadian credit card)</option>
                        <option value={3.0}>3.0% (some retail/bank cards)</option>
                        <option value={1.5}>1.5% (discounted FX rate)</option>
                        <option value={0}>0.0% (no-FX Canadian dollar card)</option>
                    </select>
                    <p className="mt-2 text-xs text-gray-500">
                        Don&apos;t already hold USD? A{' '}
                        <a
                            href="/no-foreign-transaction-fee-credit-cards/"
                            className="text-red-600 hover:text-red-700 underline underline-offset-2 font-medium"
                        >
                            no-foreign-transaction-fee CAD card
                        </a>{' '}
                        lets you pay from Canadian dollars with 0% FX markup.
                    </p>
                </div>
            </div>

            {hasRewardsProgram && (
                <p className="text-xs text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2.5 mb-2">
                    <strong>Note:</strong> This card also earns <strong>{card.rewardsProgram}</strong> on eligible USD purchases, which adds value on top of the pure FX savings above.
                </p>
            )}

            <p className="text-[11px] text-gray-500">
                Assumes you pay the USD statement in full from existing U.S. dollars; converting CAD at a bank counter to pay a USD bill adds spread costs.
            </p>
        </section>
    );
}

function LowInterestCardCalculator({ card }: { card: CreditCard }) {
    const hasPrintedApr = Number.isFinite(card.purchaseInterestRate) && card.purchaseInterestRate > 0;
    const [balance, setBalance] = useState(3000);
    const [months, setMonths] = useState(12);
    const [benchmarkApr, setBenchmarkApr] = useState(20.99);
    const [customCardApr, setCustomCardApr] = useState(hasPrintedApr ? card.purchaseInterestRate : 12.99);

    const cardApr = hasPrintedApr ? card.purchaseInterestRate : customCardApr;
    const annualFee = Number.isFinite(card.annualFee) && card.annualFee > 0 ? card.annualFee : 0;
    const proratedFee = annualFee * (months / 12);

    const cardInterest = totalAmortizedInterest(balance, cardApr, months);
    const benchmarkInterest = totalAmortizedInterest(balance, benchmarkApr, months);
    const monthlyPayment = monthlyAmortizedPayment(balance, cardApr, months);

    const grossInterestSaved = benchmarkInterest - cardInterest;
    const netSavings = grossInterestSaved - proratedFee;

    let verdictText: string;
    let verdictTone: 'green' | 'amber' | 'red';
    if (cardApr >= benchmarkApr) {
        verdictText = `Listed purchase rate (${cardApr.toFixed(2)}%) is not lower than ${benchmarkApr.toFixed(2)}%`;
        verdictTone = 'red';
    } else if (netSavings > 0) {
        verdictText = `Yes — saves an estimated ${formatCad(netSavings)} over ${months} months after fees`;
        verdictTone = 'green';
    } else {
        verdictText = `The ${formatCad(annualFee)}/yr fee outweighs interest savings on this balance`;
        verdictTone = 'amber';
    }

    const verdictBadgeClass =
        verdictTone === 'green'
            ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
            : verdictTone === 'amber'
              ? 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
              : 'bg-red-500/20 text-red-200 border border-red-400/30';

    return (
        <section
            id="worth-it-calculator"
            className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 lg:p-8 mb-8 scroll-mt-24"
            aria-labelledby="worth-calc-heading"
        >
            <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-red-600 mb-1">
                    Interest Savings Calculator
                </p>
                <h2 id="worth-calc-heading" className="text-2xl font-bold text-gray-900">
                    How much interest could the {card.creditCardName} save you?
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                    Estimate your interest savings over a typical Canadian credit card when paying down a carried balance in equal monthly payments.
                </p>
            </div>

            <div className="rounded-xl bg-gray-900 text-white p-5 mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                        Estimated net savings on {formatCad(balance)} paid over {months} months
                    </p>
                    <p
                        className={`text-3xl sm:text-4xl font-extrabold leading-tight mt-1 ${
                            netSavings > 0 ? 'text-emerald-400' : 'text-red-400'
                        }`}
                    >
                        {formatCad(netSavings, true)}
                    </p>
                    <span
                        className={`inline-block mt-2.5 text-xs font-semibold rounded-full px-3 py-1 ${verdictBadgeClass}`}
                    >
                        {verdictText}
                    </span>
                </div>
                <a
                    href="/best/low-interest/"
                    className="inline-flex items-center justify-center rounded-lg bg-red-600 hover:bg-red-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors shrink-0"
                >
                    Compare low-interest cards →
                </a>
            </div>

            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">This card ({cardApr.toFixed(2)}%)</dt>
                    <dd className="text-lg font-bold text-gray-900 mt-0.5">{formatCad(cardInterest)}</dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                        ~{formatCad(monthlyPayment)}/mo payoff
                    </p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Typical card ({benchmarkApr.toFixed(2)}%)</dt>
                    <dd className="text-lg font-bold text-gray-900 mt-0.5">
                        {formatCad(benchmarkInterest)}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">Benchmark interest cost</p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Annual fee ({months} mo)</dt>
                    <dd className="text-lg font-bold text-gray-900 mt-0.5">
                        {proratedFee > 0 ? `-${formatCad(proratedFee)}` : '$0'}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">{card.annualFeeDisplay} listed</p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Gross interest saved</dt>
                    <dd
                        className={`text-lg font-bold mt-0.5 ${
                            grossInterestSaved > 0 ? 'text-emerald-700' : 'text-gray-900'
                        }`}
                    >
                        {formatCad(grossInterestSaved, true)}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">Before annual fee</p>
                </div>
            </dl>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                <div>
                    <label htmlFor="li-balance" className="block text-xs font-medium text-gray-700 mb-1">
                        Carried balance ($)
                    </label>
                    <input
                        id="li-balance"
                        type="number"
                        min={100}
                        max={50000}
                        step={250}
                        value={balance}
                        onChange={(e) => {
                            const v = parseInt(e.target.value || '0', 10);
                            setBalance(Number.isFinite(v) ? Math.max(0, Math.min(50000, v)) : 0);
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                    />
                    <div className="flex flex-wrap gap-1.5 mt-2">
                        {[1500, 3000, 5000, 10000].map((amt) => (
                            <button
                                key={amt}
                                type="button"
                                onClick={() => setBalance(amt)}
                                className={`rounded-full px-2 py-0.5 text-[11px] font-medium border cursor-pointer transition-colors ${
                                    balance === amt
                                        ? 'border-red-600 bg-red-50 text-red-700'
                                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                ${(amt / 1000).toFixed(amt % 1000 === 0 ? 0 : 1)}k
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label htmlFor="li-months" className="block text-xs font-medium text-gray-700 mb-1">
                        Months to pay off
                    </label>
                    <input
                        id="li-months"
                        type="number"
                        min={1}
                        max={60}
                        step={1}
                        value={months}
                        onChange={(e) => {
                            const v = parseInt(e.target.value || '1', 10);
                            setMonths(Number.isFinite(v) ? Math.max(1, Math.min(60, v)) : 12);
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                    />
                    <div className="flex flex-wrap gap-1.5 mt-2">
                        {[6, 12, 18, 24].map((m) => (
                            <button
                                key={m}
                                type="button"
                                onClick={() => setMonths(m)}
                                className={`rounded-full px-2 py-0.5 text-[11px] font-medium border cursor-pointer transition-colors ${
                                    months === m
                                        ? 'border-red-600 bg-red-50 text-red-700'
                                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                {m} mo
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label htmlFor="li-benchmark" className="block text-xs font-medium text-gray-700 mb-1">
                        Comparison card APR (%)
                    </label>
                    <input
                        id="li-benchmark"
                        type="number"
                        min={5}
                        max={30}
                        step={0.5}
                        value={benchmarkApr}
                        onChange={(e) => {
                            const v = parseFloat(e.target.value);
                            if (Number.isFinite(v)) setBenchmarkApr(Math.max(1, Math.min(35, v)));
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                    />
                    {!hasPrintedApr && (
                        <div className="mt-2">
                            <label htmlFor="li-custom-apr" className="block text-[11px] text-gray-600 mb-1">
                                This card&apos;s rate ({card.purchaseInterestRateDisplay || 'variable'}) — edit %:
                            </label>
                            <input
                                id="li-custom-apr"
                                type="number"
                                min={0}
                                max={30}
                                step={0.25}
                                value={customCardApr}
                                onChange={(e) => {
                                    const v = parseFloat(e.target.value);
                                    if (Number.isFinite(v)) setCustomCardApr(Math.max(0, Math.min(35, v)));
                                }}
                                className="w-24 rounded-lg border border-gray-300 bg-white px-2 py-1 text-xs font-semibold text-gray-900"
                            />
                        </div>
                    )}
                </div>
            </div>

            <p className="text-xs text-gray-600 mt-2">
                Always pay your statement in full? A low interest rate saves $0 when you carry no balance — use the{' '}
                <a
                    href="/finder/?mode=calculator"
                    className="text-red-600 hover:text-red-700 font-medium underline underline-offset-2"
                >
                    Spend Calculator
                </a>{' '}
                to see how much a rewards or cash-back card could earn instead.
            </p>
            <p className="mt-2 text-[11px] text-gray-500">
                Estimates assume equal monthly payments with no new purchases added. Promotional 0% balance transfer fees and variable prime-rate shifts are not included — confirm current rates on the issuer&apos;s page.
            </p>
        </section>
    );
}

export default function CardWorthCalculator({ card }: CardWorthCalculatorProps) {
    if (isUsDollarCard(card)) {
        return <UsdCardCalculator card={card} />;
    }

    const supportsRewardsCalc = useMemo(
        () => calculateCardValue(card, defaultSpendCalcInputs()) !== null,
        [card],
    );
    if (supportsRewardsCalc) {
        return <RewardsCardCalculator card={card} />;
    }

    return <LowInterestCardCalculator card={card} />;
}
