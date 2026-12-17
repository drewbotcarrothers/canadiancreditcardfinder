import { useMemo, useState } from 'react';

interface BtPreset {
    id: string;
    label: string;
    promoApr: number;
    promoMonths: number;
    transferFeePct: number;
    revertApr: number;
    annualFee: number;
    cardHref?: string;
    note: string;
}

const BT_PRESETS: readonly BtPreset[] = [
    {
        id: 'mbna-true-line',
        label: 'MBNA True Line (0% / 12 mo)',
        promoApr: 0,
        promoMonths: 12,
        transferFeePct: 3,
        revertApr: 12.99,
        annualFee: 0,
        cardHref: '/card/mbna-true-line-mastercard/',
        note: 'Typical Canadian 0% for 12 months promo, 3% transfer fee, $0 annual fee, 12.99% standard rate.',
    },
    {
        id: 'scotiabank-value',
        label: 'Scotiabank Value Visa (0.99% / 9 mo)',
        promoApr: 0.99,
        promoMonths: 9,
        transferFeePct: 1,
        revertApr: 13.99,
        annualFee: 29,
        cardHref: '/card/scotiabank-value-visa-card/',
        note: 'Illustrative 0.99% for 9 months promo, 1% transfer fee, $29 annual fee, 13.99% standard rate.',
    },
    {
        id: 'cibc-select',
        label: 'CIBC Select Visa (0% / 10 mo)',
        promoApr: 0,
        promoMonths: 10,
        transferFeePct: 1,
        revertApr: 13.99,
        annualFee: 29,
        cardHref: '/card/cibc-select-visa-card/',
        note: 'Illustrative 0% for 10 months promo, 1% transfer fee, $29 annual fee, 13.99% standard rate.',
    },
    {
        id: 'low-rate-ongoing',
        label: 'Ongoing Low-Rate Card (8.9%–10.9%)',
        promoApr: 8.9,
        promoMonths: 12,
        transferFeePct: 0,
        revertApr: 8.9,
        annualFee: 35,
        cardHref: '/card/national-bank-syncro-mastercard/',
        note: 'No promo window or transfer fee — steady low rate like National Bank Syncro (~8.90%, $35 fee).',
    },
];

function formatCad(amount: number, showSign = false): string {
    const rounded = Math.round(amount);
    const abs = Math.abs(rounded).toLocaleString('en-CA');
    if (rounded < 0) return `-$${abs}`;
    if (showSign && rounded > 0) return `+$${abs}`;
    return `$${abs}`;
}

function amortizedTotalInterest(principal: number, annualRatePct: number, months: number): number {
    if (principal <= 0 || months <= 0 || annualRatePct <= 0) return 0;
    const r = annualRatePct / 100 / 12;
    const pmt = (principal * r) / (1 - Math.pow(1 + r, -months));
    return Math.max(0, pmt * months - principal);
}

/**
 * Simulates a 2-phase equal-payment payoff:
 * Phase 1: `promoMonths` at `promoApr`
 * Phase 2: remaining months (if `totalMonths > promoMonths`) at `revertApr`.
 * Finds the fixed monthly payment that clears the balance to $0 in exactly `totalMonths`
 * via binary search, and reports exact promo interest, post-promo interest, and balance left
 * when the promo ends.
 */
function simulateTwoPhasePayoff(
    principal: number,
    totalMonths: number,
    promoApr: number,
    promoMonths: number,
    revertApr: number,
) {
    if (principal <= 0 || totalMonths <= 0) {
        return {
            monthlyPayment: 0,
            promoInterest: 0,
            postPromoInterest: 0,
            totalInterest: 0,
            balanceAtPromoEnd: 0,
        };
    }

    const r1 = Math.max(0, promoApr) / 100 / 12;
    const r2 = Math.max(0, revertApr) / 100 / 12;
    const pMonths = Math.min(totalMonths, Math.max(0, Math.round(promoMonths)));

    const runWithPayment = (pmt: number) => {
        let bal = principal;
        let promoInt = 0;
        let postInt = 0;
        let balAtPromoEnd = 0;

        for (let m = 1; m <= totalMonths; m++) {
            const rate = m <= pMonths ? r1 : r2;
            const interest = bal * rate;
            if (m <= pMonths) promoInt += interest;
            else postInt += interest;
            bal = bal + interest - pmt;
            if (m === pMonths) {
                balAtPromoEnd = Math.max(0, bal);
            }
        }
        return { endBal: bal, promoInt, postInt, balAtPromoEnd };
    };

    // Binary search for monthly payment that brings endBal to 0
    let lo = 0;
    let hi = principal * (1 + Math.max(r1, r2)) + 1;
    for (let i = 0; i < 60; i++) {
        const mid = (lo + hi) / 2;
        if (runWithPayment(mid).endBal > 0) {
            lo = mid;
        } else {
            hi = mid;
        }
    }

    const monthlyPayment = (lo + hi) / 2;
    const finalRun = runWithPayment(monthlyPayment);

    return {
        monthlyPayment,
        promoInterest: finalRun.promoInt,
        postPromoInterest: finalRun.postInt,
        totalInterest: finalRun.promoInt + finalRun.postInt,
        balanceAtPromoEnd: pMonths < totalMonths ? finalRun.balAtPromoEnd : 0,
    };
}

export default function BalanceTransferCalculator() {
    const [activePreset, setActivePreset] = useState<string>(BT_PRESETS[0].id);
    const [balance, setBalance] = useState<number>(5000);
    const [months, setMonths] = useState<number>(12);
    const [currentApr, setCurrentApr] = useState<number>(20.99);
    const [promoApr, setPromoApr] = useState<number>(BT_PRESETS[0].promoApr);
    const [promoMonths, setPromoMonths] = useState<number>(BT_PRESETS[0].promoMonths);
    const [transferFeePct, setTransferFeePct] = useState<number>(BT_PRESETS[0].transferFeePct);
    const [revertApr, setRevertApr] = useState<number>(BT_PRESETS[0].revertApr);
    const [annualFee, setAnnualFee] = useState<number>(BT_PRESETS[0].annualFee);

    const applyPreset = (preset: BtPreset) => {
        setActivePreset(preset.id);
        setPromoApr(preset.promoApr);
        setPromoMonths(preset.promoMonths);
        setTransferFeePct(preset.transferFeePct);
        setRevertApr(preset.revertApr);
        setAnnualFee(preset.annualFee);
    };

    const math = useMemo(() => {
        const currentInterest = amortizedTotalInterest(balance, currentApr, months);
        const currentMonthlyPmt =
            months > 0 && currentApr > 0
                ? (balance * (currentApr / 100 / 12)) /
                  (1 - Math.pow(1 + currentApr / 100 / 12, -months))
                : months > 0
                  ? balance / months
                  : 0;

        const transferFeeDollars = (balance * transferFeePct) / 100;
        const proratedAnnualFee = annualFee * (months / 12);

        // Balance transfer fee is added to the transferred balance in Canada
        const sim = simulateTwoPhasePayoff(
            balance + transferFeeDollars,
            months,
            promoApr,
            promoMonths,
            revertApr,
        );

        const totalNewCost = transferFeeDollars + sim.totalInterest + proratedAnnualFee;
        const netSavings = currentInterest - totalNewCost;

        return {
            currentInterest,
            currentMonthlyPmt,
            transferFeeDollars,
            proratedAnnualFee,
            promoInterest: sim.promoInterest,
            postPromoInterest: sim.postPromoInterest,
            totalNewInterest: sim.totalInterest,
            newMonthlyPmt: sim.monthlyPayment,
            balanceAtPromoEnd: sim.balanceAtPromoEnd,
            totalNewCost,
            netSavings,
        };
    }, [balance, months, currentApr, promoApr, promoMonths, transferFeePct, revertApr, annualFee]);

    const currentPresetObj = BT_PRESETS.find((p) => p.id === activePreset) ?? null;

    return (
        <div className="space-y-6">
            {/* Quick Canadian Card Presets */}
            <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                    Load a typical Canadian offer
                </p>
                <div className="flex flex-wrap gap-2">
                    {BT_PRESETS.map((preset) => {
                        const selected = activePreset === preset.id;
                        return (
                            <button
                                key={preset.id}
                                type="button"
                                onClick={() => applyPreset(preset)}
                                className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                                    selected
                                        ? 'border-gray-900 bg-gray-900 text-white'
                                        : 'border-gray-300 bg-white text-gray-700 hover:border-red-600 hover:text-red-600'
                                }`}
                            >
                                {preset.label}
                            </button>
                        );
                    })}
                </div>
                {currentPresetObj && (
                    <p className="mt-2 text-xs text-gray-500">
                        {currentPresetObj.note}{' '}
                        {currentPresetObj.cardHref && (
                            <a
                                href={currentPresetObj.cardHref}
                                className="text-red-600 hover:text-red-700 font-medium underline underline-offset-2"
                            >
                                Read full card review →
                            </a>
                        )}
                    </p>
                )}
            </div>

            {/* Live Verdict Banner */}
            <div className="rounded-xl bg-gray-900 text-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Estimated net savings paying off {formatCad(balance)} over {months} months
                    </p>
                    <p
                        className={`text-4xl font-extrabold tracking-tight mt-1 ${
                            math.netSavings > 0 ? 'text-emerald-400' : 'text-red-400'
                        }`}
                    >
                        {formatCad(math.netSavings, true)}
                        <span className="ml-2 text-sm font-medium text-gray-400">CAD saved</span>
                    </p>
                    <span
                        className={`inline-block mt-2.5 text-xs font-semibold rounded-full px-3 py-1 ${
                            math.netSavings > 0
                                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                                : 'bg-red-500/20 text-red-200 border border-red-400/30'
                        }`}
                    >
                        {math.netSavings > 0
                            ? `Beats keeping your balance at ${currentApr}% even after the ${formatCad(math.transferFeeDollars)} transfer fee`
                            : 'Transfer fee and interest outweigh staying on your current card'}
                    </span>
                </div>
                <a
                    href="/best/balance-transfer/"
                    className="inline-flex items-center justify-center rounded-lg bg-red-600 hover:bg-red-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors shrink-0"
                >
                    Compare balance transfer cards →
                </a>
            </div>

            {/* 4 Metric Pills */}
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Current card interest</dt>
                    <dd className="text-lg font-bold text-gray-900 mt-0.5">
                        {formatCad(math.currentInterest)}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                        ~{formatCad(math.currentMonthlyPmt)}/mo at {currentApr}%
                    </p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">Transfer fee ({transferFeePct}%)</dt>
                    <dd className="text-lg font-bold text-gray-900 mt-0.5">
                        {formatCad(math.transferFeeDollars)}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">Upfront one-time fee</p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">New card interest + fee</dt>
                    <dd className="text-lg font-bold text-gray-900 mt-0.5">
                        {formatCad(math.totalNewInterest + math.proratedAnnualFee)}
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                        {math.proratedAnnualFee > 0
                            ? `Incl. ${formatCad(math.proratedAnnualFee)} prorated AF`
                            : 'Promo + post-promo interest'}
                    </p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
                    <dt className="text-xs text-gray-500">New monthly payoff</dt>
                    <dd className="text-lg font-bold text-emerald-700 mt-0.5">
                        ~{formatCad(math.newMonthlyPmt)}/mo
                    </dd>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                        Clears debt in {months} months
                    </p>
                </div>
            </dl>

            {months > promoMonths && math.balanceAtPromoEnd > 5 && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs sm:text-sm text-amber-900">
                    <strong>Promo expiry warning:</strong> At month {promoMonths}, roughly{' '}
                    <strong>{formatCad(math.balanceAtPromoEnd)}</strong> will still remain and revert to{' '}
                    <strong>{revertApr}%</strong> (adding about{' '}
                    <strong>{formatCad(math.postPromoInterest)}</strong> in post-promo interest). Paying{' '}
                    <strong>~{formatCad((balance + math.transferFeeDollars) / Math.max(1, promoMonths))}/mo</strong>{' '}
                    clears the full balance before the promo ends.
                </div>
            )}

            {/* Input Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                <div>
                    <label htmlFor="bt-balance" className="block text-xs font-semibold text-gray-700 mb-1">
                        Balance to transfer ($)
                    </label>
                    <input
                        id="bt-balance"
                        type="number"
                        min={200}
                        max={100000}
                        step={250}
                        value={balance}
                        onChange={(e) => {
                            const v = parseInt(e.target.value || '0', 10);
                            setBalance(Number.isFinite(v) ? Math.max(0, Math.min(100000, v)) : 0);
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                    />
                    <div className="flex flex-wrap gap-1.5 mt-2">
                        {[2000, 5000, 10000, 15000].map((amt) => (
                            <button
                                key={amt}
                                type="button"
                                onClick={() => setBalance(amt)}
                                className={`rounded-full px-2 py-0.5 text-[11px] font-medium border cursor-pointer ${
                                    balance === amt
                                        ? 'border-red-600 bg-red-50 text-red-700'
                                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                ${(amt / 1000).toFixed(0)}k
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label htmlFor="bt-months" className="block text-xs font-semibold text-gray-700 mb-1">
                        Months to pay off
                    </label>
                    <input
                        id="bt-months"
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
                        {[6, 10, 12, 18, 24].map((m) => (
                            <button
                                key={m}
                                type="button"
                                onClick={() => setMonths(m)}
                                className={`rounded-full px-2 py-0.5 text-[11px] font-medium border cursor-pointer ${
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
                    <label htmlFor="bt-current-apr" className="block text-xs font-semibold text-gray-700 mb-1">
                        Current card APR (%)
                    </label>
                    <input
                        id="bt-current-apr"
                        type="number"
                        min={5}
                        max={35}
                        step={0.5}
                        value={currentApr}
                        onChange={(e) => {
                            const v = parseFloat(e.target.value);
                            if (Number.isFinite(v)) setCurrentApr(Math.max(0, Math.min(35, v)));
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                    />
                </div>

                <div>
                    <label htmlFor="bt-promo-apr" className="block text-xs font-semibold text-gray-700 mb-1">
                        Promo transfer APR (%)
                    </label>
                    <input
                        id="bt-promo-apr"
                        type="number"
                        min={0}
                        max={25}
                        step={0.25}
                        value={promoApr}
                        onChange={(e) => {
                            setActivePreset('custom');
                            const v = parseFloat(e.target.value);
                            if (Number.isFinite(v)) setPromoApr(Math.max(0, Math.min(30, v)));
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none"
                    />
                </div>

                <div>
                    <label htmlFor="bt-promo-months" className="block text-xs font-semibold text-gray-700 mb-1">
                        Promo duration (months)
                    </label>
                    <input
                        id="bt-promo-months"
                        type="number"
                        min={1}
                        max={36}
                        step={1}
                        value={promoMonths}
                        onChange={(e) => {
                            setActivePreset('custom');
                            const v = parseInt(e.target.value || '1', 10);
                            if (Number.isFinite(v)) setPromoMonths(Math.max(1, Math.min(36, v)));
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none"
                    />
                </div>

                <div>
                    <label htmlFor="bt-fee-pct" className="block text-xs font-semibold text-gray-700 mb-1">
                        Transfer fee (%) &amp; Revert APR (%)
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                        <input
                            id="bt-fee-pct"
                            type="number"
                            min={0}
                            max={10}
                            step={0.5}
                            aria-label="Balance transfer fee percentage"
                            value={transferFeePct}
                            onChange={(e) => {
                                setActivePreset('custom');
                                const v = parseFloat(e.target.value);
                                if (Number.isFinite(v)) setTransferFeePct(Math.max(0, Math.min(10, v)));
                            }}
                            className="w-full rounded-lg border border-gray-300 bg-white px-2.5 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none"
                        />
                        <input
                            id="bt-revert-apr"
                            type="number"
                            min={0}
                            max={30}
                            step={0.5}
                            aria-label="Revert APR after promo"
                            value={revertApr}
                            onChange={(e) => {
                                setActivePreset('custom');
                                const v = parseFloat(e.target.value);
                                if (Number.isFinite(v)) setRevertApr(Math.max(0, Math.min(35, v)));
                            }}
                            className="w-full rounded-lg border border-gray-300 bg-white px-2.5 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none"
                        />
                    </div>
                </div>
            </div>

            <p className="text-[11px] text-gray-500">
                Assumes no new purchases are charged to the balance-transfer card (new purchases typically lose their interest-free grace period while a balance is carried) and equal monthly payments until paid off.
            </p>
        </div>
    );
}
