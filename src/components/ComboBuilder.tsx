import { useEffect, useMemo, useState } from 'react';
import { findCuratedMatchup } from '../lib/matchupIndex';
import {
    calculateCardValue,
    decodeCalculatorParams,
    defaultSpendCalcInputs,
    encodeCalculatorParams,
    findBestTwoCardCombo,
    getProgramConfig,
    rankCardsBySpend,
    SPEND_CATEGORIES,
    SPEND_PRESETS,
    totalMonthlySpend,
    type CalcHorizon,
    type PrimaryGrocer,
    type SpendCalcInputs,
    type SpendCategoryId,
} from '../lib/spendCalculator';
import type { CreditCard } from '../lib/types';

interface ComboBuilderProps {
    cards: CreditCard[];
}

interface ComboPreset {
    id: string;
    label: string;
    subtitle: string;
    slugA: string;
    slugB: string;
    isRogers?: boolean;
    hasTangerine?: boolean;
}

const COMBO_PRESETS: readonly ComboPreset[] = [
    {
        id: 'cobalt-rogers',
        label: 'Cobalt + Rogers Red WE',
        subtitle: '5x food/groceries + 2% flat Mastercard (Costco)',
        slugA: 'american-express-cobalt-card',
        slugB: 'rogers-red-world-elite-mastercard',
        isRogers: true,
    },
    {
        id: 'cobalt-passport',
        label: 'Cobalt + Passport VI',
        subtitle: '5x dining/groceries + 0% FX Visa & 6 lounges',
        slugA: 'american-express-cobalt-card',
        slugB: 'scotiabank-passport-visa-infinite-plus-card',
    },
    {
        id: 'cobalt-td-aeroplan',
        label: 'Cobalt + TD Aeroplan VI',
        subtitle: '5x MR → Aeroplan + free Air Canada bag',
        slugA: 'american-express-cobalt-card',
        slugB: 'td-aeroplan-visa-infinite-card',
    },
    {
        id: 'no-fee-duo',
        label: 'Tangerine + Rogers Red WE ($0)',
        subtitle: '$0 total fee: three 2% categories + 2% flat',
        slugA: 'tangerine-money-back-credit-card',
        slugB: 'rogers-red-world-elite-mastercard',
        isRogers: true,
        hasTangerine: true,
    },
    {
        id: 'scotia-gold-rogers',
        label: 'Scotia Gold Amex + Rogers Red WE',
        subtitle: '6x Sobeys/5x dining + 0% FX + Costco MC',
        slugA: 'scotiabank-gold-american-express-card',
        slugB: 'rogers-red-world-elite-mastercard',
        isRogers: true,
    },
    {
        id: 'momentum-simplii',
        label: 'Momentum VI + Simplii ($120)',
        subtitle: '4% groceries/recurring bills + 4% restaurants',
        slugA: 'scotia-momentum-visa-infinite-plus-card',
        slugB: 'simplii-financial-cash-back-visa',
    },
];

function formatCad(amount: number, showSign = false): string {
    const rounded = Math.round(amount);
    const abs = Math.abs(rounded).toLocaleString('en-CA');
    if (rounded < 0) return `-$${abs}`;
    if (showSign && rounded > 0) return `+$${abs}`;
    return `$${abs}`;
}

export default function ComboBuilder({ cards }: ComboBuilderProps) {
    const sortedCards = useMemo(
        () => [...cards].sort((a, b) => a.creditCardName.localeCompare(b.creditCardName)),
        [cards],
    );
    const cardBySlug = useMemo(
        () => new Map<string, CreditCard>(cards.map((c) => [c.slug, c])),
        [cards],
    );

    const defaultA = cardBySlug.has(COMBO_PRESETS[0].slugA)
        ? COMBO_PRESETS[0].slugA
        : sortedCards[0]?.slug ?? '';
    const defaultB = cardBySlug.has(COMBO_PRESETS[0].slugB)
        ? COMBO_PRESETS[0].slugB
        : sortedCards[1]?.slug ?? '';

    const [slugA, setSlugA] = useState<string>(defaultA);
    const [slugB, setSlugB] = useState<string>(defaultB);
    const [inputs, setInputs] = useState<SpendCalcInputs>(() => ({
        ...defaultSpendCalcInputs(),
        isRogersCustomer: true,
    }));
    const [copied, setCopied] = useState(false);

    // Hydrate from URL query params (?a=...&b=...&g=...&h=...)
    useEffect(() => {
        if (typeof window === 'undefined') return;
        const params = new URLSearchParams(window.location.search);
        const paramA = params.get('a');
        const paramB = params.get('b');
        if (paramA && cardBySlug.has(paramA)) setSlugA(paramA);
        if (paramB && cardBySlug.has(paramB)) setSlugB(paramB);
        if (params.toString().length > 0) {
            const decoded = decodeCalculatorParams(params);
            // If URL didn't explicitly set rog but selected a Rogers card, keep helpful default
            const selectedRogers =
                (paramA ?? defaultA).startsWith('rogers-') ||
                (paramB ?? defaultB).startsWith('rogers-');
            setInputs({
                ...decoded,
                isRogersCustomer: params.has('rog') ? decoded.isRogersCustomer : selectedRogers,
            });
        }
    }, [cardBySlug, defaultA, defaultB]);

    const cardA = cardBySlug.get(slugA) ?? sortedCards[0];
    const cardB = cardBySlug.get(slugB) ?? sortedCards[1];

    const resA = useMemo(() => (cardA ? calculateCardValue(cardA, inputs) : null), [cardA, inputs]);
    const resB = useMemo(() => (cardB ? calculateCardValue(cardB, inputs) : null), [cardB, inputs]);

    const combined = useMemo(() => {
        if (!resA || !resB) return null;

        let combinedRewards = 0;
        let combinedFxCost = 0;
        let spendOnA = 0;
        let spendOnB = 0;

        const routing = SPEND_CATEGORIES.map((cat, idx) => {
            const aItem = resA.breakdown[idx];
            const bItem = resB.breakdown[idx];
            const annualSpend = aItem.annualSpend;
            const aFx = cat.id === 'foreign' ? (annualSpend * resA.fxFeePercent) / 100 : 0;
            const bFx = cat.id === 'foreign' ? (annualSpend * resB.fxFeePercent) / 100 : 0;
            const aNet = aItem.dollarsEarned - aFx;
            const bNet = bItem.dollarsEarned - bFx;

            const pickA = aNet >= bNet;
            const chosen = pickA ? aItem : bItem;
            const chosenFx = pickA ? aFx : bFx;
            const chosenNet = pickA ? aNet : bNet;

            combinedRewards += chosen.dollarsEarned;
            combinedFxCost += chosenFx;
            if (pickA) spendOnA += annualSpend;
            else spendOnB += annualSpend;

            return {
                category: cat.id,
                label: cat.shortLabel,
                annualSpend,
                assignedTo: (pickA ? 'A' : 'B') as 'A' | 'B',
                rateDisplay: chosen.rateDisplay,
                fxCost: chosenFx,
                grossDollars: chosen.dollarsEarned,
                netDollars: chosenNet,
            };
        });

        const sameCard = cardA.slug === cardB.slug;
        const combinedFee = sameCard ? resA.annualFee : resA.annualFee + resB.annualFee;
        const combinedWelcome = sameCard
            ? resA.welcomeBonusValue
            : resA.welcomeBonusValue + resB.welcomeBonusValue;
        const combinedNet = combinedRewards + combinedWelcome - combinedFee - combinedFxCost;
        const bestSingleNet = Math.max(resA.netValue, resB.netValue);
        const gainOverSingle = sameCard ? 0 : combinedNet - bestSingleNet;

        return {
            routing,
            combinedRewards,
            combinedFxCost,
            combinedFee,
            combinedWelcome,
            combinedNet,
            bestSingleNet,
            gainOverSingle,
            spendOnA,
            spendOnB,
            sameCard,
        };
    }, [resA, resB, cardA, cardB]);

    const curatedMatch = useMemo(
        () => (cardA && cardB && cardA.slug !== cardB.slug ? findCuratedMatchup([cardA.slug, cardB.slug]) : null),
        [cardA, cardB],
    );

    const hasRogers = slugA.startsWith('rogers-') || slugB.startsWith('rogers-');
    const hasTangerine = slugA.startsWith('tangerine-') || slugB.startsWith('tangerine-');

    const editablePrograms = useMemo(() => {
        const seen = new Set<string>();
        const list = [];
        for (const card of [cardA, cardB]) {
            if (!card) continue;
            const cfg = getProgramConfig(card.rewardsProgram);
            if (cfg && !cfg.isCashBack && !seen.has(cfg.key)) {
                seen.add(cfg.key);
                list.push(cfg);
            }
        }
        return list;
    }, [cardA, cardB]);

    const applyPreset = (preset: ComboPreset) => {
        if (cardBySlug.has(preset.slugA)) setSlugA(preset.slugA);
        if (cardBySlug.has(preset.slugB)) setSlugB(preset.slugB);
        setInputs((prev) => ({
            ...prev,
            isRogersCustomer: preset.isRogers ?? prev.isRogersCustomer,
            hasTangerineSavings: preset.hasTangerine ?? prev.hasTangerineSavings,
        }));
    };

    const handleOptimize = () => {
        const ranked = rankCardsBySpend(cards, inputs);
        const best = findBestTwoCardCombo(ranked, inputs);
        if (best) {
            setSlugA(best.primary.card.slug);
            setSlugB(best.secondary.card.slug);
        } else if (ranked.length >= 2) {
            setSlugA(ranked[0].card.slug);
            setSlugB(ranked[1].card.slug);
        }
    };

    const updateSpend = (cat: SpendCategoryId, val: number) => {
        const clamped = Number.isFinite(val) ? Math.max(0, Math.min(50000, Math.round(val))) : 0;
        setInputs((prev) => ({
            ...prev,
            spend: { ...prev.spend, [cat]: clamped },
        }));
    };

    const shareUrl = useMemo(() => {
        const params = encodeCalculatorParams(inputs);
        params.delete('mode');
        params.set('a', slugA);
        params.set('b', slugB);
        const qs = params.toString();
        const path = `/tools/credit-card-combo-builder/?${qs}`;
        if (typeof window !== 'undefined') {
            return `${window.location.origin}${path}`;
        }
        return `https://canadiancreditcardfinder.com${path}`;
    }, [inputs, slugA, slugB]);

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(shareUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2200);
        } catch {
            // Fallback silently if clipboard unavailable
        }
    };

    if (!cardA || !cardB || !resA || !resB || !combined) {
        return null;
    }

    const monthlyTotal = totalMonthlySpend(inputs.spend);
    const bothAmex = resA.network === 'American Express' && resB.network === 'American Express';
    const costcoNoMastercard =
        inputs.primaryGrocer === 'costco' &&
        resA.network !== 'Mastercard' &&
        resB.network !== 'Mastercard';

    return (
        <div className="space-y-6">
            {/* Popular Canadian Combo Presets + Auto-Optimize */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                        Popular Canadian 2-card combos
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {COMBO_PRESETS.map((preset) => {
                            const active =
                                (slugA === preset.slugA && slugB === preset.slugB) ||
                                (slugA === preset.slugB && slugB === preset.slugA);
                            return (
                                <button
                                    key={preset.id}
                                    type="button"
                                    onClick={() => applyPreset(preset)}
                                    title={preset.subtitle}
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
                <button
                    type="button"
                    onClick={handleOptimize}
                    className="inline-flex items-center justify-center rounded-lg bg-red-600 hover:bg-red-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors shrink-0 cursor-pointer self-start lg:self-end"
                >
                    Auto-find #1 combo for my spend ✨
                </button>
            </div>

            {/* Card 1 + Card 2 Selectors + Horizon Toggle */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-end bg-gray-50 border border-gray-200 rounded-xl p-4">
                <div>
                    <label htmlFor="combo-card-a" className="block text-xs font-bold uppercase tracking-wider text-indigo-700 mb-1">
                        Card 1 (Primary)
                    </label>
                    <select
                        id="combo-card-a"
                        value={slugA}
                        onChange={(e) => {
                            const next = e.target.value;
                            setSlugA(next);
                            if (next.startsWith('rogers-')) {
                                setInputs((prev) => ({ ...prev, isRogersCustomer: true }));
                            }
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none"
                    >
                        {sortedCards.map((c) => (
                            <option key={c.slug} value={c.slug}>
                                {c.creditCardName} ({c.annualFeeDisplay})
                            </option>
                        ))}
                    </select>
                    <div className="mt-1.5 flex items-center justify-between text-xs text-gray-500">
                        <span>
                            {resA.network} · {resA.programLabel}
                        </span>
                        <a href={`/card/${cardA.slug}/`} className="text-red-600 hover:underline font-medium">
                            Review →
                        </a>
                    </div>
                </div>

                <div className="flex md:flex-col items-center justify-center gap-2 pb-1">
                    <button
                        type="button"
                        onClick={() => {
                            setSlugA(slugB);
                            setSlugB(slugA);
                        }}
                        title="Swap Card 1 and Card 2"
                        className="rounded-lg border border-gray-300 bg-white hover:bg-gray-100 px-2.5 py-1.5 text-xs font-semibold text-gray-700 cursor-pointer"
                    >
                        ⇄ Swap
                    </button>
                </div>

                <div>
                    <label htmlFor="combo-card-b" className="block text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
                        Card 2 (Backup / Companion)
                    </label>
                    <select
                        id="combo-card-b"
                        value={slugB}
                        onChange={(e) => {
                            const next = e.target.value;
                            setSlugB(next);
                            if (next.startsWith('rogers-')) {
                                setInputs((prev) => ({ ...prev, isRogersCustomer: true }));
                            }
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none"
                    >
                        {sortedCards.map((c) => (
                            <option key={c.slug} value={c.slug}>
                                {c.creditCardName} ({c.annualFeeDisplay})
                            </option>
                        ))}
                    </select>
                    <div className="mt-1.5 flex items-center justify-between text-xs text-gray-500">
                        <span>
                            {resB.network} · {resB.programLabel}
                        </span>
                        <a href={`/card/${cardB.slug}/`} className="text-red-600 hover:underline font-medium">
                            Review →
                        </a>
                    </div>
                </div>
            </div>

            {/* Live Verdict Banner */}
            <div className="rounded-xl bg-gray-900 text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Combined {inputs.horizon === 'year1' ? 'Year 1' : 'ongoing annual'} net value on{' '}
                            {formatCad(monthlyTotal)}/mo ({formatCad(monthlyTotal * 12)}/yr)
                        </p>
                    </div>
                    <div className="flex flex-wrap items-baseline gap-3">
                        <p
                            className={`text-4xl font-extrabold tracking-tight ${
                                combined.combinedNet >= 0 ? 'text-emerald-400' : 'text-red-400'
                            }`}
                        >
                            {formatCad(combined.combinedNet, true)}
                            <span className="text-sm font-medium text-gray-400">/yr</span>
                        </p>
                        {!combined.sameCard && (
                            <span
                                className={`text-xs font-semibold rounded-full px-3 py-1 ${
                                    combined.gainOverSingle > 0
                                        ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                                        : 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
                                }`}
                            >
                                {combined.gainOverSingle > 0
                                    ? `+${formatCad(combined.gainOverSingle)}/yr extra over your best single card`
                                    : `${formatCad(combined.gainOverSingle)}/yr vs. carrying the better single card alone`}
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <div
                        className="inline-flex rounded-lg bg-white/10 p-1"
                        role="group"
                        aria-label="Combo time horizon"
                    >
                        {(
                            [
                                ['ongoing', 'Year 2+'],
                                ['year1', 'Year 1 (+ bonus)'],
                            ] as [CalcHorizon, string][]
                        ).map(([val, label]) => (
                            <button
                                key={val}
                                type="button"
                                onClick={() => setInputs((prev) => ({ ...prev, horizon: val }))}
                                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                                    inputs.horizon === val
                                        ? 'bg-white text-gray-900'
                                        : 'text-gray-300 hover:text-white'
                                }`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={handleCopyLink}
                        className="rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                        {copied ? 'Link copied ✓' : 'Share combo link'}
                    </button>
                </div>
            </div>

            {/* Network / Acceptance Checks */}
            {combined.sameCard && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs sm:text-sm text-amber-900">
                    <strong>Same card selected twice:</strong> Pick two different cards above to compare a 2-card wallet.
                </div>
            )}
            {bothAmex && !combined.sameCard && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs sm:text-sm text-amber-900">
                    <strong>Acceptance warning:</strong> Both cards are American Express. Most Canadians pair an Amex with a Visa or Mastercard backup for Loblaws, No Frills, Costco, and smaller merchants.
                </div>
            )}
            {costcoNoMastercard && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs sm:text-sm text-amber-900">
                    <strong>Costco warning:</strong> Neither selected card is a Mastercard — Costco Canada warehouses accept Mastercard only in-store.
                </div>
            )}
            {curatedMatch && (
                <div className="rounded-xl bg-gray-50 border border-gray-200 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs sm:text-sm">
                    <span className="text-gray-700">
                        Want to compare these two cards head-to-head instead of combining them?
                    </span>
                    <a
                        href={`/compare/${curatedMatch.slug}/`}
                        className="font-semibold text-red-600 hover:text-red-700 underline underline-offset-2 shrink-0"
                    >
                        Read {curatedMatch.label} →
                    </a>
                </div>
            )}

            {/* 4 Summary Formula Cards */}
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Combined rewards</dt>
                    <dd className="text-lg font-bold text-gray-900 mt-0.5">
                        {formatCad(combined.combinedRewards, true)}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                        Best card per category
                    </p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">
                        {inputs.horizon === 'year1' ? 'Combined bonuses' : 'Best single card'}
                    </dt>
                    <dd className="text-lg font-bold text-gray-900 mt-0.5">
                        {inputs.horizon === 'year1'
                            ? formatCad(combined.combinedWelcome, true)
                            : formatCad(combined.bestSingleNet, true)}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                        {inputs.horizon === 'year1'
                            ? 'Estimated Year-1 bonuses'
                            : resA.netValue >= resB.netValue
                              ? cardA.creditCardName.slice(0, 26)
                              : cardB.creditCardName.slice(0, 26)}
                    </p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Combined annual fees</dt>
                    <dd className="text-lg font-bold text-gray-900 mt-0.5">
                        {combined.combinedFee > 0 ? `-${formatCad(combined.combinedFee)}` : '$0'}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                        {formatCad(resA.annualFee)} + {formatCad(resB.annualFee)}
                    </p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Combined FX fees</dt>
                    <dd
                        className={`text-lg font-bold mt-0.5 ${
                            combined.combinedFxCost === 0 ? 'text-emerald-700' : 'text-gray-900'
                        }`}
                    >
                        {combined.combinedFxCost > 0 ? `-${formatCad(combined.combinedFxCost)}` : '$0'}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                        Routed to lower-FX card
                    </p>
                </div>
            </dl>

            {/* Category-by-Category Routing Table ("Which Card to Tap Where") */}
            <div>
                <h3 className="text-base font-bold text-gray-900 mb-1">
                    Which card to tap in every category
                </h3>
                <p className="text-xs text-gray-500 mb-3">
                    Automatically routes each spend bucket to whichever card earns higher net CAD value (rewards minus FX fees).
                </p>
                <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500 border-b border-gray-200">
                            <tr>
                                <th scope="col" className="py-2.5 px-3 font-semibold">Category</th>
                                <th scope="col" className="py-2.5 px-3 font-semibold text-right">Annual spend</th>
                                <th scope="col" className="py-2.5 px-3 font-semibold">Tap this card</th>
                                <th scope="col" className="py-2.5 px-3 font-semibold text-right">Earn rate</th>
                                <th scope="col" className="py-2.5 px-3 font-semibold text-right">Net value</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                            {combined.routing.map((row) => {
                                const isA = row.assignedTo === 'A';
                                return (
                                    <tr key={row.category}>
                                        <td className="py-2.5 px-3 font-medium text-gray-900">
                                            {row.label}
                                        </td>
                                        <td className="py-2.5 px-3 text-right text-gray-600 tabular-nums">
                                            {formatCad(row.annualSpend)}
                                        </td>
                                        <td className="py-2.5 px-3">
                                            <span
                                                className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${
                                                    isA
                                                        ? 'bg-indigo-50 text-indigo-800 border border-indigo-200'
                                                        : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                                }`}
                                            >
                                                {isA ? 'Card 1: ' : 'Card 2: '}
                                                {isA ? cardA.creditCardName : cardB.creditCardName}
                                            </span>
                                        </td>
                                        <td className="py-2.5 px-3 text-right font-medium text-gray-800 whitespace-nowrap">
                                            {row.rateDisplay}
                                            {row.fxCost > 0 && (
                                                <span className="block text-[10px] text-amber-700">
                                                    -{formatCad(row.fxCost)} FX
                                                </span>
                                            )}
                                        </td>
                                        <td
                                            className={`py-2.5 px-3 text-right font-bold tabular-nums ${
                                                row.netDollars >= 0 ? 'text-gray-900' : 'text-red-600'
                                            }`}
                                        >
                                            {formatCad(row.netDollars, row.netDollars < 0)}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Monthly Spend Inputs & Wallet Settings */}
            <div className="pt-4 border-t border-gray-100 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-gray-500">Quick budgets:</span>
                    {SPEND_PRESETS.map((preset) => (
                        <button
                            key={preset.id}
                            type="button"
                            onClick={() =>
                                setInputs((prev) => ({
                                    ...prev,
                                    spend: { ...preset.spend },
                                    primaryGrocer: preset.primaryGrocer ?? prev.primaryGrocer,
                                }))
                            }
                            className="rounded-full border border-gray-200 bg-gray-50 hover:bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 cursor-pointer"
                        >
                            {preset.label}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {SPEND_CATEGORIES.map((cat) => (
                        <div key={cat.id}>
                            <label
                                htmlFor={`combo-${cat.id}`}
                                className="block text-xs font-medium text-gray-600 mb-1 truncate"
                                title={cat.hint}
                            >
                                {cat.shortLabel} ($/mo)
                            </label>
                            <input
                                id={`combo-${cat.id}`}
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

                <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-2 text-xs sm:text-sm">
                    <div className="flex items-center gap-2">
                        <label htmlFor="combo-grocer" className="text-gray-600 font-medium">
                            Primary grocer:
                        </label>
                        <select
                            id="combo-grocer"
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
                                    setInputs((prev) => ({
                                        ...prev,
                                        isRogersCustomer: e.target.checked,
                                    }))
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

                    {editablePrograms.map((prog) => {
                        const currentVal = inputs.customPointValues[prog.key] ?? prog.defaultCents;
                        return (
                            <div key={prog.key} className="inline-flex items-center gap-1.5">
                                <label htmlFor={`combo-cpp-${prog.key}`} className="text-gray-600 font-medium">
                                    {prog.label}:
                                </label>
                                <input
                                    id={`combo-cpp-${prog.key}`}
                                    type="number"
                                    min={prog.minCents}
                                    max={prog.maxCents}
                                    step={prog.stepCents}
                                    value={currentVal}
                                    onChange={(e) => {
                                        const val = parseFloat(e.target.value);
                                        if (Number.isFinite(val) && val > 0) {
                                            setInputs((prev) => ({
                                                ...prev,
                                                customPointValues: {
                                                    ...prev.customPointValues,
                                                    [prog.key]: Math.max(
                                                        prog.minCents,
                                                        Math.min(prog.maxCents, val),
                                                    ),
                                                },
                                            }));
                                        }
                                    }}
                                    className="w-16 rounded-lg border border-gray-300 bg-white px-2 py-1 text-xs font-semibold text-gray-900"
                                />
                                <span className="text-xs text-gray-500">¢/pt</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
