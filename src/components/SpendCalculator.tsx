import { useEffect, useMemo, useState } from 'react';
import { useCompare } from '../hooks/useCompare';
import { useUrlSearchParams } from '../hooks/useUrlSearchParams';
import { CARD_IMAGE_HEIGHT, CARD_IMAGE_WIDTH } from '../lib/cardImage';
import {
    CALC_PROGRAMS,
    decodeCalculatorParams,
    defaultSpendCalcInputs,
    EDITABLE_POINT_PROGRAMS,
    encodeCalculatorParams,
    findBestTwoCardCombo,
    rankCardsBySpend,
    SPEND_CATEGORIES,
    SPEND_PRESETS,
    totalMonthlySpend,
    type CalcHorizon,
    type CalcIncomeTier,
    type CalcMaxFee,
    type CalcNetworkFilter,
    type CalcRewardsFilter,
    type CalculatedCardResult,
    type PrimaryGrocer,
    type SpendCalcInputs,
    type SpendCategoryId,
    type TwoCardCombo,
} from '../lib/spendCalculator';
import type { CreditCard } from '../lib/types';
import CardImage from './CardImage';

interface SpendCalculatorProps {
    cards: CreditCard[];
}

function formatCad(amount: number, showSign = false): string {
    const rounded = Math.round(amount);
    const abs = Math.abs(rounded).toLocaleString('en-CA');
    if (rounded < 0) return `-$${abs}`;
    if (showSign && rounded > 0) return `+$${abs}`;
    return `$${abs}`;
}

function formatCents(cents: number): string {
    if (Math.abs(cents - 100 / 150) < 0.005 || Math.abs(cents - 0.67) < 0.005) return '0.67¢';
    const str = Number.isInteger(cents) ? String(cents) : cents.toFixed(2).replace(/0$/, '');
    return `${str}¢`;
}

export default function SpendCalculator({ cards }: SpendCalculatorProps) {
    const { searchParams, replaceSearch } = useUrlSearchParams();
    const [inputs, setInputs] = useState<SpendCalcInputs>(() => decodeCalculatorParams(searchParams));
    const [showPointValues, setShowPointValues] = useState(false);
    const [expandedSlugs, setExpandedSlugs] = useState<Record<string, boolean>>({});
    const [visibleLimit, setVisibleLimit] = useState(10);
    const [copiedLink, setCopiedLink] = useState(false);

    // Sync inputs to URL query string (replaceState so typing/dragging doesn't pollute browser history)
    useEffect(() => {
        if (typeof window === 'undefined') return;
        const nextParams = encodeCalculatorParams(inputs);
        const currentQs = new URLSearchParams(window.location.search).toString();
        const nextQs = nextParams.toString();
        if (currentQs !== nextQs) {
            replaceSearch(nextParams);
        }
    }, [inputs, replaceSearch]);

    const ranked = useMemo(() => rankCardsBySpend(cards, inputs), [cards, inputs]);
    const bestCombo = useMemo(() => findBestTwoCardCombo(ranked, inputs), [ranked, inputs]);

    const monthlyTotal = totalMonthlySpend(inputs.spend);
    const annualTotal = monthlyTotal * 12;

    const customPointCount = useMemo(() => {
        return Object.entries(inputs.customPointValues).filter(([k, v]) => {
            const def = CALC_PROGRAMS.find((p) => p.key === k)?.defaultCents;
            return def !== undefined && Math.abs(v - def) > 0.001;
        }).length;
    }, [inputs.customPointValues]);

    const updateSpend = (category: SpendCategoryId, value: number) => {
        const clamped = Number.isFinite(value) ? Math.max(0, Math.min(50000, Math.round(value))) : 0;
        setInputs((prev) => ({
            ...prev,
            spend: {
                ...prev.spend,
                [category]: clamped,
            },
        }));
    };

    const applyPreset = (presetId: string) => {
        const preset = SPEND_PRESETS.find((p) => p.id === presetId);
        if (!preset) return;
        setInputs((prev) => ({
            ...prev,
            spend: { ...preset.spend },
            primaryGrocer: preset.primaryGrocer ?? 'mixed',
            networkFilter: preset.networkFilter ?? prev.networkFilter,
        }));
    };

    const applyTravelPointPreset = () => {
        const travelValues: Record<string, number> = {};
        for (const p of EDITABLE_POINT_PROGRAMS) {
            if (Math.abs(p.travelCents - p.defaultCents) > 0.001) {
                travelValues[p.key] = p.travelCents;
            }
        }
        setInputs((prev) => ({ ...prev, customPointValues: travelValues }));
    };

    const resetPointValues = () => {
        setInputs((prev) => ({ ...prev, customPointValues: {} }));
    };

    const resetAll = () => {
        setInputs(defaultSpendCalcInputs());
        setExpandedSlugs({});
        setVisibleLimit(10);
    };

    const toggleBreakdown = (slug: string) => {
        setExpandedSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
    };

    const handleCopyShareLink = async () => {
        if (typeof window === 'undefined') return;
        const params = encodeCalculatorParams(inputs);
        const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
        try {
            await navigator.clipboard.writeText(shareUrl);
            setCopiedLink(true);
            setTimeout(() => setCopiedLink(false), 2500);
        } catch {
            window.prompt('Copy this link to share your results:', shareUrl);
        }
    };

    const top3Slugs = ranked.slice(0, 3).map((r) => r.card.slug);
    const compareTop3Href =
        top3Slugs.length > 1 ? `/compare/?cards=${top3Slugs.join(',')}` : '/compare/';

    const bestCard = ranked[0] ?? null;
    const runnerUps = ranked.slice(1, visibleLimit);

    return (
        <div className="space-y-6">
            {/* Quick Spend Presets */}
            <section
                className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5"
                aria-label="Quick spend presets"
            >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <div>
                        <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
                            Start with a Canadian spending profile
                        </h2>
                        <p className="text-xs text-gray-500">
                            Pick a quick preset or dial in your exact monthly budget below.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={resetAll}
                        className="self-start sm:self-auto text-xs font-medium text-gray-500 hover:text-red-600 transition-colors"
                    >
                        Reset defaults
                    </button>
                </div>
                <div className="flex flex-wrap gap-2">
                    {SPEND_PRESETS.map((preset) => (
                        <button
                            key={preset.id}
                            type="button"
                            onClick={() => applyPreset(preset.id)}
                            className="text-left rounded-xl border border-gray-200 bg-gray-50 hover:border-red-500 hover:bg-red-50/60 px-3.5 py-2 transition-colors"
                        >
                            <span className="block text-sm font-semibold text-gray-900">{preset.label}</span>
                            <span className="block text-xs text-gray-500">{preset.description}</span>
                        </button>
                    ))}
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* LEFT COLUMN: Inputs & Filters */}
                <div className="lg:col-span-5 space-y-5">
                    {/* Monthly Spend Sliders */}
                    <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-6">
                        <div className="flex items-baseline justify-between gap-3 pb-4 mb-4 border-b border-gray-100">
                            <div>
                                <h2 className="text-lg font-bold text-gray-900">Monthly spending</h2>
                                <p className="text-xs text-gray-500">Enter CAD amounts put on your credit card</p>
                            </div>
                            <div className="text-right shrink-0">
                                <p className="text-lg font-bold text-gray-900">{formatCad(monthlyTotal)}/mo</p>
                                <p className="text-xs text-gray-500">{formatCad(annualTotal)}/yr</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {SPEND_CATEGORIES.map((cat) => {
                                const val = inputs.spend[cat.id] || 0;
                                return (
                                    <div key={cat.id}>
                                        <div className="flex items-center justify-between gap-2 mb-1">
                                            <label
                                                htmlFor={`spend-${cat.id}`}
                                                className="text-sm font-medium text-gray-800"
                                            >
                                                {cat.label}
                                                <span className="block text-[11px] font-normal text-gray-500">
                                                    {cat.hint}
                                                </span>
                                            </label>
                                            <div className="relative w-24 shrink-0">
                                                <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                                                    $
                                                </span>
                                                <input
                                                    id={`spend-${cat.id}`}
                                                    type="number"
                                                    min={0}
                                                    max={50000}
                                                    step={cat.step}
                                                    value={val}
                                                    onChange={(e) =>
                                                        updateSpend(cat.id, parseInt(e.target.value || '0', 10))
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white pl-6 pr-2 py-1.5 text-sm font-semibold text-gray-900 text-right focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                                                />
                                            </div>
                                        </div>
                                        <input
                                            type="range"
                                            aria-label={`${cat.label} monthly spend slider`}
                                            min={0}
                                            max={cat.maxMonthly}
                                            step={cat.step}
                                            value={Math.min(val, cat.maxMonthly)}
                                            onChange={(e) => updateSpend(cat.id, parseInt(e.target.value, 10))}
                                            className="w-full accent-red-600 h-1.5 bg-gray-200 rounded-lg cursor-pointer"
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    {/* Canadian Wallet Filters */}
                    <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-6 space-y-4">
                        <h2 className="text-lg font-bold text-gray-900">Your Canadian wallet profile</h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <div>
                                <label
                                    htmlFor="calc-grocer"
                                    className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1"
                                >
                                    Primary grocer
                                </label>
                                <select
                                    id="calc-grocer"
                                    value={inputs.primaryGrocer}
                                    onChange={(e) =>
                                        setInputs((prev) => ({
                                            ...prev,
                                            primaryGrocer: e.target.value as PrimaryGrocer,
                                        }))
                                    }
                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                                >
                                    <option value="mixed">Mixed / Metro / Other</option>
                                    <option value="loblaws">Loblaws / No Frills / Superstore</option>
                                    <option value="sobeys">Sobeys / Safeway / FreshCo</option>
                                    <option value="costco">Costco (Mastercard only)</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="calc-fee"
                                    className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1"
                                >
                                    Annual fee limit
                                </label>
                                <select
                                    id="calc-fee"
                                    value={inputs.maxFee}
                                    onChange={(e) =>
                                        setInputs((prev) => ({
                                            ...prev,
                                            maxFee: e.target.value as CalcMaxFee,
                                        }))
                                    }
                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                                >
                                    <option value="any">Any annual fee</option>
                                    <option value="0">$0 no-fee cards only</option>
                                    <option value="150">Up to $150/yr</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="calc-income"
                                    className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1"
                                >
                                    Personal income
                                </label>
                                <select
                                    id="calc-income"
                                    value={inputs.incomeTier}
                                    onChange={(e) =>
                                        setInputs((prev) => ({
                                            ...prev,
                                            incomeTier: e.target.value as CalcIncomeTier,
                                        }))
                                    }
                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                                >
                                    <option value="any">Any / don&apos;t filter</option>
                                    <option value="under60k">Under $60,000</option>
                                    <option value="60k">$60,000+ (Visa Infinite)</option>
                                    <option value="80k">$80,000+ (World Elite)</option>
                                    <option value="150k">$150,000+ (Privilege)</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="calc-network"
                                    className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1"
                                >
                                    Card network
                                </label>
                                <select
                                    id="calc-network"
                                    value={inputs.networkFilter}
                                    onChange={(e) =>
                                        setInputs((prev) => ({
                                            ...prev,
                                            networkFilter: e.target.value as CalcNetworkFilter,
                                        }))
                                    }
                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                                >
                                    <option value="all">All (Visa, MC & Amex)</option>
                                    <option value="no-amex">No American Express</option>
                                    <option value="mastercard">Mastercard only (Costco)</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="calc-rewards"
                                className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1"
                            >
                                Rewards type
                            </label>
                            <div className="grid grid-cols-3 gap-2" role="group" aria-label="Rewards type filter">
                                {(
                                    [
                                        ['all', 'All rewards'],
                                        ['cash-back', 'Cash back'],
                                        ['points', 'Points'],
                                    ] as [CalcRewardsFilter, string][]
                                ).map(([val, label]) => (
                                    <button
                                        key={val}
                                        type="button"
                                        onClick={() =>
                                            setInputs((prev) => ({ ...prev, rewardsFilter: val }))
                                        }
                                        className={`rounded-lg border px-3 py-2 text-xs sm:text-sm font-medium transition-colors ${
                                            inputs.rewardsFilter === val
                                                ? 'border-red-600 bg-red-50 text-red-700'
                                                : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                                        }`}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2.5 pt-2 border-t border-gray-100">
                            <label className="flex items-start gap-2.5 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={inputs.isRogersCustomer}
                                    onChange={(e) =>
                                        setInputs((prev) => ({ ...prev, isRogersCustomer: e.target.checked }))
                                    }
                                    className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-red-600"
                                />
                                <span className="text-sm text-gray-700 leading-snug">
                                    <strong className="font-medium text-gray-900">Rogers, Fido, Shaw or Comwave customer</strong>
                                    <span className="block text-xs text-gray-500">
                                        Unlocks 2% flat earn on Rogers Red cards
                                    </span>
                                </span>
                            </label>

                            <label className="flex items-start gap-2.5 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={inputs.hasTangerineSavings}
                                    onChange={(e) =>
                                        setInputs((prev) => ({ ...prev, hasTangerineSavings: e.target.checked }))
                                    }
                                    className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-red-600"
                                />
                                <span className="text-sm text-gray-700 leading-snug">
                                    <strong className="font-medium text-gray-900">Have a Tangerine Savings account</strong>
                                    <span className="block text-xs text-gray-500">
                                        Adds a 3rd 2% category on Tangerine cards
                                    </span>
                                </span>
                            </label>

                            <label className="flex items-start gap-2.5 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={inputs.includeStudentCards}
                                    onChange={(e) =>
                                        setInputs((prev) => ({
                                            ...prev,
                                            includeStudentCards: e.target.checked,
                                        }))
                                    }
                                    className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-red-600"
                                />
                                <span className="text-sm text-gray-700 leading-snug">
                                    <strong className="font-medium text-gray-900">Include student cards</strong>
                                </span>
                            </label>
                        </div>
                    </section>

                    {/* Collapsible Custom Point Values Drawer */}
                    <section className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                        <button
                            type="button"
                            onClick={() => setShowPointValues((open) => !open)}
                            aria-expanded={showPointValues}
                            className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-gray-50 transition-colors"
                        >
                            <div>
                                <span className="font-semibold text-gray-900 text-sm flex items-center gap-2">
                                    Customize point values (¢/point)
                                    {customPointCount > 0 && (
                                        <span className="inline-flex items-center rounded-full bg-red-100 text-red-700 px-2 py-0.5 text-[11px] font-semibold">
                                            {customPointCount} customized
                                        </span>
                                    )}
                                </span>
                                <span className="block text-xs text-gray-500 mt-0.5">
                                    Defaults use conservative base floors (e.g., 1¢ for Aeroplan & Amex MR). Adjust if you redeem flights for more.
                                </span>
                            </div>
                            <svg
                                className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${
                                    showPointValues ? 'rotate-180' : ''
                                }`}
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

                        {showPointValues && (
                            <div className="px-5 pb-5 pt-2 border-t border-gray-100 space-y-4">
                                <div className="flex flex-wrap gap-2">
                                    <button
                                        type="button"
                                        onClick={resetPointValues}
                                        className="rounded-lg border border-gray-300 bg-white hover:bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-800 transition-colors"
                                    >
                                        Conservative floors (default)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={applyTravelPointPreset}
                                        className="rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors"
                                    >
                                        Travel-optimized estimates
                                    </button>
                                </div>

                                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                                    {EDITABLE_POINT_PROGRAMS.map((prog) => {
                                        const currentVal =
                                            inputs.customPointValues[prog.key] ?? prog.defaultCents;
                                        return (
                                            <div
                                                key={prog.key}
                                                className="flex items-center justify-between gap-3 py-1.5 border-b border-gray-50 last:border-b-0"
                                            >
                                                <div className="min-w-0">
                                                    <label
                                                        htmlFor={`cpp-${prog.key}`}
                                                        className="block text-sm font-medium text-gray-900 truncate"
                                                    >
                                                        {prog.label}
                                                    </label>
                                                    <p className="text-[11px] text-gray-500 leading-snug">
                                                        {prog.floorNote}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-1 shrink-0">
                                                    <input
                                                        id={`cpp-${prog.key}`}
                                                        type="number"
                                                        min={prog.minCents}
                                                        max={prog.maxCents}
                                                        step={prog.stepCents}
                                                        value={Number(currentVal.toFixed(2))}
                                                        onChange={(e) => {
                                                            const next = parseFloat(e.target.value);
                                                            if (!Number.isFinite(next) || next <= 0) return;
                                                            setInputs((prev) => ({
                                                                ...prev,
                                                                customPointValues: {
                                                                    ...prev.customPointValues,
                                                                    [prog.key]: Math.min(10, next),
                                                                },
                                                            }));
                                                        }}
                                                        className="w-16 rounded-lg border border-gray-300 px-2 py-1 text-sm font-semibold text-right text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                                                    />
                                                    <span className="text-xs text-gray-500 w-4">¢</span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </section>
                </div>

                {/* RIGHT COLUMN: Ranked Results & 2-Card Combo */}
                <div className="lg:col-span-7 space-y-5">
                    {/* Top Results Bar: Horizon Toggle + Share + Compare */}
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div
                            className="inline-flex rounded-xl bg-gray-100 p-1 self-start"
                            role="group"
                            aria-label="Calculation time horizon"
                        >
                            {(
                                [
                                    ['ongoing', 'Year 2+ ongoing'],
                                    ['year1', 'Year 1 (+ welcome bonus)'],
                                ] as [CalcHorizon, string][]
                            ).map(([val, label]) => (
                                <button
                                    key={val}
                                    type="button"
                                    onClick={() => setInputs((prev) => ({ ...prev, horizon: val }))}
                                    className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
                                        inputs.horizon === val
                                            ? 'bg-white text-gray-900 shadow-sm'
                                            : 'text-gray-600 hover:text-gray-900'
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={handleCopyShareLink}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white hover:border-gray-400 hover:bg-gray-50 px-3 py-1.5 text-xs sm:text-sm font-medium text-gray-700 transition-colors"
                            >
                                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                                    />
                                </svg>
                                {copiedLink ? 'Link copied!' : 'Share results'}
                            </button>

                            {top3Slugs.length > 1 && (
                                <a
                                    href={compareTop3Href}
                                    className="inline-flex items-center rounded-lg bg-gray-900 hover:bg-gray-800 px-3 py-1.5 text-xs sm:text-sm font-semibold text-white transition-colors"
                                >
                                    Compare top {top3Slugs.length}
                                </a>
                            )}
                        </div>
                    </div>

                    {ranked.length === 0 ? (
                        <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                No rewards cards match those filters
                            </h3>
                            <p className="text-sm text-gray-600 mb-4">
                                Try relaxing your annual fee limit, income tier, or network filter.
                            </p>
                            <button
                                type="button"
                                onClick={resetAll}
                                className="rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2.5 text-sm transition-colors"
                            >
                                Reset filters
                            </button>
                        </div>
                    ) : (
                        <>
                            <p className="text-xs text-gray-500 px-1">
                                Ranked <strong className="text-gray-700">{ranked.length}</strong> Canadian rewards cards
                                for <strong className="text-gray-700">{formatCad(annualTotal)}/yr</strong> spend (
                                {inputs.horizon === 'year1'
                                    ? 'Year 1 including advertised welcome bonus & any first-year fee waiver'
                                    : 'Year 2+ ongoing rewards minus annual fee & FX fees'}
                                ).
                            </p>

                            {/* #1 Best Single Card */}
                            {bestCard && (
                                <RankedCardRow
                                    result={bestCard}
                                    rank={1}
                                    horizon={inputs.horizon}
                                    expanded={Boolean(expandedSlugs[bestCard.card.slug])}
                                    onToggleExpand={() => toggleBreakdown(bestCard.card.slug)}
                                    isTopPick
                                />
                            )}

                            {/* Best 2-Card Combo Optimizer */}
                            {bestCombo && (
                                <TwoCardComboPanel combo={bestCombo} horizon={inputs.horizon} />
                            )}

                            {/* Runner-up Ranked Cards */}
                            {runnerUps.length > 0 && (
                                <div className="space-y-3">
                                    <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500 px-1 pt-2">
                                        Next best cards for your spend
                                    </h3>
                                    {runnerUps.map((res, idx) => (
                                        <RankedCardRow
                                            key={res.card.slug}
                                            result={res}
                                            rank={idx + 2}
                                            horizon={inputs.horizon}
                                            expanded={Boolean(expandedSlugs[res.card.slug])}
                                            onToggleExpand={() => toggleBreakdown(res.card.slug)}
                                        />
                                    ))}
                                </div>
                            )}

                            {ranked.length > visibleLimit && (
                                <div className="text-center pt-2">
                                    <button
                                        type="button"
                                        onClick={() => setVisibleLimit((n) => n + 10)}
                                        className="rounded-lg border border-gray-300 bg-white hover:bg-gray-50 px-6 py-2.5 text-sm font-semibold text-gray-800 transition-colors"
                                    >
                                        Show more cards ({ranked.length - visibleLimit} remaining)
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

// ---------------------------------------------------------------------------
// Single Ranked Card + Expandable Transparent Math Breakdown
// ---------------------------------------------------------------------------

function RankedCardRow({
    result,
    rank,
    horizon,
    expanded,
    onToggleExpand,
    isTopPick = false,
}: {
    result: CalculatedCardResult;
    rank: number;
    horizon: CalcHorizon;
    expanded: boolean;
    onToggleExpand: () => void;
    isTopPick?: boolean;
}) {
    const { compareCards, addCard, removeCard } = useCompare();
    const { card } = result;
    const isInCompare = compareCards.includes(card.slug);
    const canAddToCompare = compareCards.length < 3;
    const hasApplyLink = Boolean(card.productLink.trim());

    const handleCompareClick = () => {
        if (isInCompare) removeCard(card.slug);
        else if (canAddToCompare) addCard(card.slug);
    };

    const nonZeroBreakdown = result.breakdown.filter((b) => b.annualSpend > 0);

    return (
        <article
            className={`bg-white rounded-2xl overflow-hidden transition-shadow ${
                isTopPick
                    ? 'border-2 border-red-200 shadow-lg'
                    : 'border border-gray-200 shadow-sm hover:shadow-md'
            }`}
        >
            {isTopPick && (
                <div className="bg-red-600 text-white px-5 py-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider">
                        #1 Top single card for your spend
                    </span>
                    <span className="text-xs font-medium text-red-100">
                        {result.effectiveReturnPct.toFixed(2)}% net return
                    </span>
                </div>
            )}

            <div className="p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                    {/* Rank + Card Art */}
                    <div className="flex items-center gap-3 shrink-0">
                        {!isTopPick && (
                            <span className="w-7 h-7 rounded-full bg-gray-100 text-gray-700 font-bold text-xs flex items-center justify-center shrink-0">
                                #{rank}
                            </span>
                        )}
                        <a
                            href={`/card/${card.slug}/`}
                            className="relative block w-24 sm:w-28 aspect-[250/200] rounded-lg bg-gray-50 border border-gray-100 p-1.5 shrink-0"
                        >
                            <CardImage
                                src={card.imageFile}
                                alt={`${card.creditCardName} credit card`}
                                fill
                                priority={isTopPick}
                                width={CARD_IMAGE_WIDTH}
                                height={CARD_IMAGE_HEIGHT}
                            />
                        </a>
                    </div>

                    {/* Title + Metrics */}
                    <div className="flex-1 min-w-0 w-full">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                            <div className="min-w-0">
                                <a href={`/card/${card.slug}/`} className="block">
                                    <h3
                                        className={`font-bold text-gray-900 hover:text-red-600 transition-colors leading-snug ${
                                            isTopPick ? 'text-xl' : 'text-base sm:text-lg'
                                        }`}
                                    >
                                        {card.creditCardName}
                                    </h3>
                                </a>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    {card.issuer} · {result.network} · {result.programLabel}
                                    {!result.isCashBack && ` (${formatCents(result.centsPerPoint)}/pt)`}
                                    {result.minPersonalIncome > 0 &&
                                        ` · $${(result.minPersonalIncome / 1000).toFixed(0)}k+ income`}
                                </p>
                            </div>

                            {/* Net Annual Value Callout */}
                            <div className="sm:text-right shrink-0 bg-gray-50 sm:bg-transparent rounded-xl px-3 py-2 sm:p-0 border border-gray-100 sm:border-0">
                                <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                                    {horizon === 'year1' ? 'Est. Year 1 net' : 'Est. annual net'}
                                </p>
                                <p
                                    className={`font-extrabold leading-tight ${
                                        isTopPick ? 'text-2xl' : 'text-xl'
                                    } ${result.netValue >= 0 ? 'text-green-700' : 'text-red-600'}`}
                                >
                                    {formatCad(result.netValue, true)}
                                    <span className="text-xs font-medium text-gray-500">/yr</span>
                                </p>
                            </div>
                        </div>

                        {/* Quick Formula Pill Row */}
                        <div className="mt-3 flex flex-wrap gap-2 text-xs">
                            <span className="inline-flex items-center rounded-lg bg-green-50 text-green-800 border border-green-100 px-2.5 py-1 font-medium">
                                Spend rewards: {formatCad(result.annualGrossRewards, true)}
                            </span>
                            {horizon === 'year1' && result.welcomeBonusValue > 0 && (
                                <span className="inline-flex items-center rounded-lg bg-red-50 text-red-700 border border-red-100 px-2.5 py-1 font-medium">
                                    Welcome bonus: {formatCad(result.welcomeBonusValue, true)}
                                </span>
                            )}
                            <span className="inline-flex items-center rounded-lg bg-gray-100 text-gray-700 px-2.5 py-1 font-medium">
                                Annual fee:{' '}
                                {result.annualFee === 0
                                    ? horizon === 'year1' && result.firstYearFeeWaived
                                        ? '$0 (1st yr waived)'
                                        : '$0'
                                    : `-${formatCad(result.annualFee)}`}
                            </span>
                            {result.annualFxCost > 0 ? (
                                <span className="inline-flex items-center rounded-lg bg-amber-50 text-amber-800 border border-amber-100 px-2.5 py-1 font-medium">
                                    FX fees ({result.fxFeePercent}%): -{formatCad(result.annualFxCost)}
                                </span>
                            ) : result.fxFeePercent === 0 ? (
                                <span className="inline-flex items-center rounded-lg bg-blue-50 text-blue-700 border border-blue-100 px-2.5 py-1 font-medium">
                                    0% FX fee
                                </span>
                            ) : null}
                        </div>

                        {result.acceptanceWarning && (
                            <p className="mt-2.5 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                                {result.acceptanceWarning}
                            </p>
                        )}

                        {/* Actions + Expand Math Button */}
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-gray-100">
                            <button
                                type="button"
                                onClick={onToggleExpand}
                                aria-expanded={expanded}
                                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors"
                            >
                                {expanded ? 'Hide math breakdown' : 'Show math breakdown'}
                                <svg
                                    className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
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

                            <div className="flex flex-wrap items-center gap-2">
                                <a
                                    href={`/card/${card.slug}/`}
                                    className="rounded-lg border border-gray-300 bg-white hover:bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-colors"
                                >
                                    Review
                                </a>
                                <button
                                    type="button"
                                    onClick={handleCompareClick}
                                    disabled={!isInCompare && !canAddToCompare}
                                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                        isInCompare
                                            ? 'border-red-600 bg-red-50 text-red-700'
                                            : canAddToCompare
                                              ? 'border-red-600 text-red-600 hover:bg-red-50'
                                              : 'border-gray-200 text-gray-400 cursor-not-allowed'
                                    }`}
                                >
                                    {isInCompare ? 'In compare' : 'Compare'}
                                </button>
                                {hasApplyLink && (
                                    <a
                                        href={card.productLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="rounded-lg bg-red-600 hover:bg-red-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                                    >
                                        Apply
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Expandable Transparent Math Table */}
                {expanded && (
                    <div className="mt-4 pt-4 border-t border-gray-200 bg-gray-50/70 -mx-4 sm:-mx-5 px-4 sm:px-5 pb-1">
                        <div className="overflow-x-auto">
                            <table className="min-w-full text-xs text-left">
                                <thead>
                                    <tr className="border-b border-gray-200 text-gray-500">
                                        <th className="py-1.5 pr-3 font-semibold">Category</th>
                                        <th className="py-1.5 px-2 font-semibold text-right">Annual spend</th>
                                        <th className="py-1.5 px-2 font-semibold text-right">Rate</th>
                                        <th className="py-1.5 pl-2 font-semibold text-right">Est. value</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {nonZeroBreakdown.map((item) => (
                                        <tr key={item.category}>
                                            <td className="py-1.5 pr-3 text-gray-800 font-medium">
                                                {item.label}
                                                {result.selectedDynamicCategories.includes(item.category) && (
                                                    <span className="ml-1.5 text-[10px] font-semibold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">
                                                        2% pick
                                                    </span>
                                                )}
                                                {item.capHit && (
                                                    <span className="ml-1.5 text-[10px] font-semibold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">
                                                        Cap reached
                                                    </span>
                                                )}
                                            </td>
                                            <td className="py-1.5 px-2 text-right text-gray-600">
                                                {formatCad(item.annualSpend)}
                                            </td>
                                            <td className="py-1.5 px-2 text-right text-gray-700">
                                                {item.rateDisplay}
                                            </td>
                                            <td className="py-1.5 pl-2 text-right font-semibold text-gray-900">
                                                {formatCad(item.dollarsEarned, true)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot className="border-t border-gray-300 font-semibold text-gray-900">
                                    {horizon === 'year1' && result.welcomeBonusValue > 0 && (
                                        <tr>
                                            <td colSpan={3} className="py-1.5 pr-2 text-red-700">
                                                Estimated welcome bonus
                                            </td>
                                            <td className="py-1.5 pl-2 text-right text-red-700">
                                                {formatCad(result.welcomeBonusValue, true)}
                                            </td>
                                        </tr>
                                    )}
                                    {result.annualFxCost > 0 && (
                                        <tr>
                                            <td colSpan={3} className="py-1.5 pr-2 text-amber-800">
                                                Foreign transaction fee ({result.fxFeePercent}%)
                                            </td>
                                            <td className="py-1.5 pl-2 text-right text-amber-800">
                                                -{formatCad(result.annualFxCost)}
                                            </td>
                                        </tr>
                                    )}
                                    <tr>
                                        <td colSpan={3} className="py-1.5 pr-2 text-gray-700">
                                            Annual fee
                                            {horizon === 'year1' && result.firstYearFeeWaived
                                                ? ' (first year rebated)'
                                                : ''}
                                        </td>
                                        <td className="py-1.5 pl-2 text-right text-gray-700">
                                            {result.annualFee > 0 ? `-${formatCad(result.annualFee)}` : '$0'}
                                        </td>
                                    </tr>
                                    <tr className="border-t border-gray-300">
                                        <td colSpan={3} className="py-2 pr-2 font-bold text-gray-900">
                                            Net estimated annual value
                                        </td>
                                        <td
                                            className={`py-2 pl-2 text-right font-bold ${
                                                result.netValue >= 0 ? 'text-green-700' : 'text-red-600'
                                            }`}
                                        >
                                            {formatCad(result.netValue, true)}
                                        </td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                        {result.note && (
                            <p className="mt-2.5 text-xs text-gray-600 leading-relaxed">{result.note}</p>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}

// ---------------------------------------------------------------------------
// Best 2-Card Combo Panel
// ---------------------------------------------------------------------------

function TwoCardComboPanel({ combo, horizon }: { combo: TwoCardCombo; horizon: CalcHorizon }) {
    const [showSplit, setShowSplit] = useState(false);
    const compareHref = `/compare/?cards=${combo.primary.card.slug},${combo.secondary.card.slug}`;
    const primaryCats = combo.allocations.filter((a) => a.assignedTo === 'primary');
    const secondaryCats = combo.allocations.filter((a) => a.assignedTo === 'secondary');

    return (
        <section
            className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl p-5 sm:p-6 shadow-md"
            aria-label="Best 2-card wallet combination"
        >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                    <span className="inline-block rounded-full bg-red-600 text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 mb-2">
                        2-Card Wallet Optimizer
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold leading-snug">
                        Earn {formatCad(combo.gainOverBestSingle, true)}/yr more with a 2-card combo
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-300 mt-1">
                        Pair{' '}
                        <a
                            href={`/card/${combo.primary.card.slug}/`}
                            className="text-white font-semibold underline underline-offset-2 hover:text-red-300"
                        >
                            {combo.primary.card.creditCardName}
                        </a>{' '}
                        with{' '}
                        <a
                            href={`/card/${combo.secondary.card.slug}/`}
                            className="text-white font-semibold underline underline-offset-2 hover:text-red-300"
                        >
                            {combo.secondary.card.creditCardName}
                        </a>
                        .
                    </p>
                </div>

                <div className="sm:text-right shrink-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                        {horizon === 'year1' ? 'Combined Year 1 net' : 'Combined annual net'}
                    </p>
                    <p className="text-2xl font-extrabold text-green-400">
                        {formatCad(combo.combinedNetValue, true)}
                        <span className="text-xs font-medium text-gray-300">/yr</span>
                    </p>
                    <p className="text-xs text-gray-400">
                        Combined fee: {formatCad(combo.combinedFee)}/yr
                    </p>
                </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-white/10 border border-white/10 p-3">
                    <p className="font-semibold text-white mb-1 truncate">
                        Card 1: {combo.primary.card.creditCardName}
                    </p>
                    <p className="text-gray-300">
                        Use for:{' '}
                        <strong className="text-white">
                            {primaryCats.map((c) => c.label).join(', ')}
                        </strong>
                    </p>
                </div>
                <div className="rounded-xl bg-white/10 border border-white/10 p-3">
                    <p className="font-semibold text-white mb-1 truncate">
                        Card 2: {combo.secondary.card.creditCardName}
                    </p>
                    <p className="text-gray-300">
                        Use for:{' '}
                        <strong className="text-white">
                            {secondaryCats.map((c) => c.label).join(', ')}
                        </strong>
                    </p>
                </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <button
                    type="button"
                    onClick={() => setShowSplit((s) => !s)}
                    className="text-xs font-semibold text-gray-200 hover:text-white underline underline-offset-2"
                >
                    {showSplit ? 'Hide category split' : 'See category-by-category split'}
                </button>
                <a
                    href={compareHref}
                    className="inline-flex items-center rounded-lg bg-red-600 hover:bg-red-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                >
                    Compare these 2 cards →
                </a>
            </div>

            {showSplit && (
                <div className="mt-3 pt-3 border-t border-white/10 overflow-x-auto">
                    <table className="min-w-full text-xs text-left">
                        <thead>
                            <tr className="text-gray-400 border-b border-white/10">
                                <th className="py-1 pr-3 font-medium">Category</th>
                                <th className="py-1 px-2 font-medium">Swipe</th>
                                <th className="py-1 px-2 font-medium text-right">Rate</th>
                                <th className="py-1 pl-2 font-medium text-right">Net value</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-gray-200">
                            {combo.allocations.map((al) => (
                                <tr key={al.category}>
                                    <td className="py-1.5 pr-3">{al.label}</td>
                                    <td className="py-1.5 px-2 font-medium text-white">
                                        {al.assignedTo === 'primary'
                                            ? combo.primary.card.creditCardName
                                            : combo.secondary.card.creditCardName}
                                    </td>
                                    <td className="py-1.5 px-2 text-right">{al.rateDisplay}</td>
                                    <td className="py-1.5 pl-2 text-right font-semibold text-green-300">
                                        {formatCad(al.netDollars, true)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}
