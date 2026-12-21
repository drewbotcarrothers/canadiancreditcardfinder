import { useEffect, useMemo, useState } from 'react';
import {
    CALCULATOR_POINT_PROGRAMS,
    formatCentsPerPoint,
    pointsValueCad,
    type CalculatorPointProgram,
} from '../lib/pointValues';

type CalcMode = 'balance' | 'redemption';

const QUICK_BALANCES = [10000, 25000, 50000, 75000, 100000] as const;

function formatCad(amount: number): string {
    return new Intl.NumberFormat('en-CA', {
        style: 'currency',
        currency: 'CAD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount);
}

function parseWholePoints(raw: string): number | null {
    const cleaned = raw.replace(/[\s,]/g, '').trim();
    if (!cleaned) return null;
    if (!/^\d+$/.test(cleaned)) return NaN;
    const num = Number(cleaned);
    return Number.isSafeInteger(num) ? num : NaN;
}

interface PointsValueCalculatorProps {
    initialProgramId?: string;
}

export default function PointsValueCalculator({ initialProgramId }: PointsValueCalculatorProps = {}) {
    const initialProg =
        (initialProgramId
            ? CALCULATOR_POINT_PROGRAMS.find((p) => p.id === initialProgramId)
            : null) ?? CALCULATOR_POINT_PROGRAMS[0];

    const [mode, setMode] = useState<CalcMode>('balance');
    const [programId, setProgramId] = useState<string>(initialProg.id);
    const [balance, setBalance] = useState<string>('50000');
    const [customCpp, setCustomCpp] = useState<number>(initialProg.defaultCents);

    // Redemption CPP checker state
    const [cashPrice, setCashPrice] = useState<string>('520');
    const [taxesPaid, setTaxesPaid] = useState<string>('120');
    const [pointsCost, setPointsCost] = useState<string>('30000');

    // Sync initial URL query params (?program=aeroplan&points=50000)
    useEffect(() => {
        if (typeof window === 'undefined') return;
        const params = new URLSearchParams(window.location.search);
        const paramProg = params.get('program')?.trim().toLowerCase();
        if (paramProg) {
            const match = CALCULATOR_POINT_PROGRAMS.find((p) => p.id === paramProg);
            if (match) {
                setProgramId(match.id);
                setCustomCpp(match.defaultCents);
            }
        }
        const paramPts = params.get('points');
        if (paramPts && /^\d{1,9}$/.test(paramPts.trim())) {
            setBalance(paramPts.trim());
        }
        const paramMode = params.get('tab');
        if (paramMode === 'redemption') {
            setMode('redemption');
        }
    }, []);

    const program: CalculatorPointProgram =
        CALCULATOR_POINT_PROGRAMS.find((item) => item.id === programId) ??
        CALCULATOR_POINT_PROGRAMS[0];

    const handleProgramChange = (nextId: string) => {
        setProgramId(nextId);
        const nextProg =
            CALCULATOR_POINT_PROGRAMS.find((item) => item.id === nextId) ??
            CALCULATOR_POINT_PROGRAMS[0];
        setCustomCpp(nextProg.defaultCents);
    };

    const balanceResult = useMemo(() => {
        const parsed = parseWholePoints(balance);
        if (parsed === null) return { status: 'empty' as const };
        if (Number.isNaN(parsed)) return { status: 'invalid' as const };
        const effectiveCpp =
            Number.isFinite(customCpp) && customCpp > 0 ? customCpp : program.defaultCents;
        const dollars = pointsValueCad(parsed, effectiveCpp);
        const floorDollars = pointsValueCad(parsed, program.floorCents);
        const highDollars = pointsValueCad(parsed, program.highCents);
        return {
            status: 'ok' as const,
            points: parsed,
            effectiveCpp,
            dollars,
            floorDollars,
            highDollars,
        };
    }, [balance, customCpp, program]);

    const redemptionResult = useMemo(() => {
        const cash = parseFloat(cashPrice.replace(/[\s,$]/g, ''));
        const taxes = parseFloat((taxesPaid || '0').replace(/[\s,$]/g, ''));
        const pts = parseWholePoints(pointsCost);

        if (!Number.isFinite(cash) || cash <= 0 || pts === null || Number.isNaN(pts) || pts <= 0) {
            return { status: 'invalid' as const };
        }
        const cleanTaxes = Number.isFinite(taxes) && taxes >= 0 ? taxes : 0;
        const netCovered = cash - cleanTaxes;
        const cpp = (netCovered / pts) * 100;

        let verdict: string;
        let tone: 'green' | 'amber' | 'red';
        if (netCovered <= 0) {
            verdict = 'Taxes & fees exceed the cash price — pay cash instead';
            tone = 'red';
        } else if (cpp >= program.typicalCents - 0.001) {
            verdict =
                program.kind === 'fixed' && program.typicalCents === program.floorCents
                    ? `Matches or beats ${program.name}'s published ${formatCentsPerPoint(program.floorCents)} rate`
                    : `Strong value — beats ${program.name}'s typical ${formatCentsPerPoint(program.typicalCents)} benchmark`;
            tone = 'green';
        } else if (cpp >= program.floorCents - 0.001) {
            verdict = `Decent value — clears ${program.name}'s ${formatCentsPerPoint(program.floorCents)} conservative floor`;
            tone = 'amber';
        } else {
            verdict = `Below ${program.name}'s ${formatCentsPerPoint(program.floorCents)} baseline — consider paying cash`;
            tone = 'red';
        }

        return {
            status: 'ok' as const,
            cash,
            taxes: cleanTaxes,
            pts,
            netCovered,
            cpp,
            verdict,
            tone,
        };
    }, [cashPrice, taxesPaid, pointsCost, program]);

    const variablePrograms = useMemo(
        () => CALCULATOR_POINT_PROGRAMS.filter((p) => p.kind === 'variable'),
        [],
    );
    const fixedPrograms = useMemo(
        () => CALCULATOR_POINT_PROGRAMS.filter((p) => p.kind === 'fixed'),
        [],
    );

    const hasRange = program.highCents > program.floorCents + 1e-6;

    return (
        <div className="space-y-6">
            {/* Mode Switcher */}
            <div
                className="inline-flex rounded-xl bg-gray-100 p-1"
                role="tablist"
                aria-label="Points calculator mode"
            >
                <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'balance'}
                    onClick={() => setMode('balance')}
                    className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                        mode === 'balance'
                            ? 'bg-white text-gray-900 shadow-sm'
                            : 'text-gray-600 hover:text-gray-900'
                    }`}
                >
                    Balance → CAD Value
                </button>
                <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'redemption'}
                    onClick={() => setMode('redemption')}
                    className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                        mode === 'redemption'
                            ? 'bg-white text-gray-900 shadow-sm'
                            : 'text-gray-600 hover:text-gray-900'
                    }`}
                >
                    Check a Redemption (¢/pt)
                </button>
            </div>

            {/* Shared Program Selector */}
            <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <label htmlFor="points-program" className="block text-sm font-semibold text-gray-800">
                        Rewards Program
                    </label>
                    <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            program.kind === 'variable'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-emerald-100 text-emerald-800'
                        }`}
                    >
                        {program.kind === 'variable' ? 'Variable travel currency' : 'Published fixed floor'}
                    </span>
                </div>
                <select
                    id="points-program"
                    value={program.id}
                    onChange={(event) => handleProgramChange(event.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-base font-medium text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                >
                    <optgroup label="Airline & Hotel Points (Variable)">
                        {variablePrograms.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.name} ({item.rangeDisplay})
                            </option>
                        ))}
                    </optgroup>
                    <optgroup label="Fixed-Floor & Flexible Bank Points">
                        {fixedPrograms.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.name} ({item.rangeDisplay})
                            </option>
                        ))}
                    </optgroup>
                </select>
                <p className="mt-1.5 text-xs sm:text-sm text-gray-500">{program.basis}.</p>
            </div>

            {mode === 'balance' ? (
                <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
                    {/* Point Balance Input + Quick Presets */}
                    <div>
                        <label
                            htmlFor="points-balance"
                            className="block text-sm font-semibold text-gray-800 mb-1.5"
                        >
                            Point Balance
                        </label>
                        <input
                            id="points-balance"
                            inputMode="numeric"
                            autoComplete="off"
                            value={balance}
                            placeholder="50000"
                            onChange={(event) => setBalance(event.target.value)}
                            className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-lg font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                        />
                        <div className="flex flex-wrap gap-1.5 mt-2">
                            {QUICK_BALANCES.map((preset) => {
                                const active = parseWholePoints(balance) === preset;
                                return (
                                    <button
                                        key={preset}
                                        type="button"
                                        onClick={() => setBalance(String(preset))}
                                        className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors cursor-pointer ${
                                            active
                                                ? 'border-red-600 bg-red-50 text-red-700'
                                                : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
                                        }`}
                                    >
                                        {preset.toLocaleString('en-CA')} pts
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Redemption Scenarios + Custom Cents Per Point */}
                    <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                                Redemption valuation (¢ per point)
                            </span>
                            <div className="inline-flex items-center gap-1.5">
                                <label htmlFor="custom-cpp" className="text-xs text-gray-600">
                                    Custom:
                                </label>
                                <input
                                    id="custom-cpp"
                                    type="number"
                                    min={program.minCents}
                                    max={program.maxCents}
                                    step={program.stepCents}
                                    value={Math.round(customCpp * 100) / 100}
                                    onChange={(e) => {
                                        const val = parseFloat(e.target.value);
                                        if (Number.isFinite(val) && val > 0) {
                                            setCustomCpp(
                                                Math.max(0.01, Math.min(10, val)),
                                            );
                                        }
                                    }}
                                    className="w-20 rounded-lg border border-gray-300 bg-white px-2 py-1 text-xs font-semibold text-gray-900 focus:border-red-500 focus:outline-none"
                                />
                                <span className="text-xs text-gray-500">¢/pt</span>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {program.scenarios.map((scenario) => {
                                const isActive = Math.abs(customCpp - scenario.cents) < 0.005;
                                return (
                                    <button
                                        key={scenario.label}
                                        type="button"
                                        onClick={() => setCustomCpp(scenario.cents)}
                                        title={scenario.note}
                                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                                            isActive
                                                ? 'border-gray-900 bg-gray-900 text-white'
                                                : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                                        }`}
                                    >
                                        {scenario.label}
                                    </button>
                                );
                            })}
                        </div>
                        <p className="text-xs text-gray-600">{program.whereValueComesFrom}</p>
                    </div>

                    {/* Result Card */}
                    <div
                        className="rounded-xl bg-gray-900 text-white p-5 sm:p-6"
                        aria-live="polite"
                    >
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                            Estimated Canadian-dollar value
                        </p>
                        {balanceResult.status === 'empty' && (
                            <p className="text-lg text-gray-300">
                                Enter a point balance to see the estimate.
                            </p>
                        )}
                        {balanceResult.status === 'invalid' && (
                            <p className="text-lg text-amber-300">
                                Enter a whole number of points (e.g. 50,000).
                            </p>
                        )}
                        {balanceResult.status === 'ok' &&
                            balanceResult.dollars === 0 &&
                            balanceResult.points > 0 && (
                                <p className="text-lg text-white">
                                    Under 1¢ ({balanceResult.points.toLocaleString('en-CA')}{' '}
                                    {program.name} ×{' '}
                                    {formatCentsPerPoint(balanceResult.effectiveCpp)}).
                                </p>
                            )}
                        {balanceResult.status === 'ok' &&
                            (balanceResult.dollars > 0 || balanceResult.points === 0) && (
                                <>
                                    <p className="text-4xl font-extrabold text-emerald-400 tracking-tight">
                                        {formatCad(balanceResult.dollars)}
                                        <span className="ml-2 text-sm font-medium text-gray-400">
                                            CAD
                                        </span>
                                    </p>
                                    <p className="mt-1.5 text-sm text-gray-300">
                                        {balanceResult.points.toLocaleString('en-CA')}{' '}
                                        {/\bpoints$/i.test(program.name)
                                            ? program.name
                                            : `${program.name} points`}{' '}
                                        × {formatCentsPerPoint(balanceResult.effectiveCpp)} ={' '}
                                        {formatCad(balanceResult.dollars)}
                                    </p>

                                    {hasRange && balanceResult.points > 0 && (
                                        <div className="mt-4 pt-3.5 border-t border-white/15 grid grid-cols-2 gap-3 text-xs">
                                            <div>
                                                <span className="text-gray-400 block">
                                                    Conservative floor (
                                                    {formatCentsPerPoint(program.floorCents)})
                                                </span>
                                                <span className="font-bold text-white text-sm">
                                                    {formatCad(balanceResult.floorDollars)}
                                                </span>
                                            </div>
                                            <div>
                                                <span className="text-gray-400 block">
                                                    Strong travel value (
                                                    {formatCentsPerPoint(program.highCents)})
                                                </span>
                                                <span className="font-bold text-white text-sm">
                                                    {formatCad(balanceResult.highDollars)}
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}
                    </div>
                </form>
            ) : (
                <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
                    <p className="text-sm text-gray-600">
                        Enter a specific flight or hotel quote to see whether redeeming{' '}
                        <strong>{program.name}</strong> beats paying cash.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label
                                htmlFor="redemption-cash"
                                className="block text-xs font-semibold text-gray-700 mb-1"
                            >
                                Cash price avoided (CAD)
                            </label>
                            <input
                                id="redemption-cash"
                                inputMode="decimal"
                                value={cashPrice}
                                onChange={(e) => setCashPrice(e.target.value)}
                                placeholder="520"
                                className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-base font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="redemption-taxes"
                                className="block text-xs font-semibold text-gray-700 mb-1"
                            >
                                Taxes &amp; fees still paid (CAD)
                            </label>
                            <input
                                id="redemption-taxes"
                                inputMode="decimal"
                                value={taxesPaid}
                                onChange={(e) => setTaxesPaid(e.target.value)}
                                placeholder="120"
                                className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-base font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="redemption-points"
                                className="block text-xs font-semibold text-gray-700 mb-1"
                            >
                                Points required
                            </label>
                            <input
                                id="redemption-points"
                                inputMode="numeric"
                                value={pointsCost}
                                onChange={(e) => setPointsCost(e.target.value)}
                                placeholder="30000"
                                className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-base font-semibold text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                            />
                        </div>
                    </div>

                    <div
                        className="rounded-xl bg-gray-900 text-white p-5 sm:p-6"
                        aria-live="polite"
                    >
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                            Redemption value
                        </p>
                        {redemptionResult.status === 'invalid' ? (
                            <p className="text-base text-gray-300">
                                Enter a positive cash price and point cost to calculate cents per
                                point.
                            </p>
                        ) : (
                            <>
                                <p
                                    className={`text-4xl font-extrabold tracking-tight ${
                                        redemptionResult.tone === 'green'
                                            ? 'text-emerald-400'
                                            : redemptionResult.tone === 'amber'
                                              ? 'text-amber-300'
                                              : 'text-red-400'
                                    }`}
                                >
                                    {redemptionResult.cpp.toFixed(2)}¢
                                    <span className="ml-1.5 text-base font-medium text-gray-400">
                                        per point
                                    </span>
                                </p>
                                <p className="mt-1.5 text-sm text-gray-300">
                                    ({formatCad(redemptionResult.cash)} −{' '}
                                    {formatCad(redemptionResult.taxes)}) ÷{' '}
                                    {redemptionResult.pts.toLocaleString('en-CA')} pts ={' '}
                                    <strong>{formatCad(redemptionResult.netCovered)}</strong> net
                                    cash saved
                                </p>
                                <span
                                    className={`inline-block mt-3 text-xs font-semibold rounded-full px-3 py-1 ${
                                        redemptionResult.tone === 'green'
                                            ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                                            : redemptionResult.tone === 'amber'
                                              ? 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
                                              : 'bg-red-500/20 text-red-200 border border-red-400/30'
                                    }`}
                                >
                                    {redemptionResult.verdict}
                                </span>
                            </>
                        )}
                    </div>
                </form>
            )}

            {/* Contextual Program Next Steps */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-100 text-xs sm:text-sm">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a
                        href={program.topCardHref}
                        className="font-semibold text-red-600 hover:text-red-700 underline underline-offset-2"
                    >
                        Top card: {program.topCardLabel} →
                    </a>
                    {program.guideHref && program.guideLabel && (
                        <a
                            href={program.guideHref}
                            className="font-medium text-gray-700 hover:text-red-600 underline underline-offset-2"
                        >
                            {program.guideLabel}
                        </a>
                    )}
                </div>
                <a
                    href="/finder/?mode=calculator"
                    className="font-semibold text-gray-900 hover:text-red-600 transition-colors"
                >
                    Compare cards by your monthly spend →
                </a>
            </div>
        </div>
    );
}
