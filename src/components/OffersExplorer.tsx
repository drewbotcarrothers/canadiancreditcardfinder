import { useMemo, useState } from 'react';

export interface OfferExplorerItem {
    slug: string;
    name: string;
    issuer: string;
    network: string | null;
    rewardsProgram: string;
    annualFee: number;
    annualFeeDisplay: string;
    firstYearFree: boolean;
    isNoFee: boolean;
    isTravel: boolean;
    isCashBack: boolean;
    advertisedValue: number;
    valueText: string;
    estimatedYear1Net: number | null;
    offerText: string;
    deadlineIso: string | null;
    deadlineLabel: string | null;
    daysUntilDeadline: number | null;
}

interface OffersExplorerProps {
    offers: OfferExplorerItem[];
}

type QuickFilter = 'all' | 'fyf' | 'no-fee' | 'travel' | 'cash-back' | 'deadline';
type SortKey = 'advertised' | 'year1-net' | 'fee-low' | 'deadline';

function formatCad(amount: number, showSign = false): string {
    const rounded = Math.round(amount);
    const abs = Math.abs(rounded).toLocaleString('en-CA');
    if (rounded < 0) return `-$${abs}`;
    if (showSign && rounded > 0) return `+$${abs}`;
    return `$${abs}`;
}

export default function OffersExplorer({ offers }: OffersExplorerProps) {
    const [quickFilter, setQuickFilter] = useState<QuickFilter>('all');
    const [issuerFilter, setIssuerFilter] = useState<string>('all');
    const [networkFilter, setNetworkFilter] = useState<string>('all');
    const [sortBy, setSortBy] = useState<SortKey>('advertised');
    const [query, setQuery] = useState<string>('');

    const issuers = useMemo(() => {
        const set = new Set<string>();
        for (const item of offers) {
            if (item.issuer) set.add(item.issuer);
        }
        return [...set].sort((a, b) => a.localeCompare(b));
    }, [offers]);

    const counts = useMemo(
        () => ({
            all: offers.length,
            fyf: offers.filter((o) => o.firstYearFree).length,
            'no-fee': offers.filter((o) => o.isNoFee).length,
            travel: offers.filter((o) => o.isTravel).length,
            'cash-back': offers.filter((o) => o.isCashBack).length,
            deadline: offers.filter((o) => o.deadlineIso !== null).length,
        }),
        [offers],
    );

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        const list = offers.filter((item) => {
            if (quickFilter === 'fyf' && !item.firstYearFree) return false;
            if (quickFilter === 'no-fee' && !item.isNoFee) return false;
            if (quickFilter === 'travel' && !item.isTravel) return false;
            if (quickFilter === 'cash-back' && !item.isCashBack) return false;
            if (quickFilter === 'deadline' && item.deadlineIso === null) return false;

            if (issuerFilter !== 'all' && item.issuer !== issuerFilter) return false;
            if (networkFilter !== 'all' && item.network !== networkFilter) return false;

            if (q) {
                const hay = `${item.name} ${item.issuer} ${item.rewardsProgram} ${item.offerText}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        });

        const sorted = [...list];
        sorted.sort((a, b) => {
            switch (sortBy) {
                case 'year1-net': {
                    const aNet = a.estimatedYear1Net ?? Number.NEGATIVE_INFINITY;
                    const bNet = b.estimatedYear1Net ?? Number.NEGATIVE_INFINITY;
                    return bNet - aNet || b.advertisedValue - a.advertisedValue || a.name.localeCompare(b.name);
                }
                case 'fee-low': {
                    const aEff = a.firstYearFree ? 0 : a.annualFee;
                    const bEff = b.firstYearFree ? 0 : b.annualFee;
                    return aEff - bEff || b.advertisedValue - a.advertisedValue || a.name.localeCompare(b.name);
                }
                case 'deadline': {
                    const aTime = a.deadlineIso ? Date.parse(a.deadlineIso) : Number.POSITIVE_INFINITY;
                    const bTime = b.deadlineIso ? Date.parse(b.deadlineIso) : Number.POSITIVE_INFINITY;
                    return aTime - bTime || b.advertisedValue - a.advertisedValue || a.name.localeCompare(b.name);
                }
                case 'advertised':
                default:
                    return (
                        b.advertisedValue - a.advertisedValue ||
                        (b.estimatedYear1Net ?? -9999) - (a.estimatedYear1Net ?? -9999) ||
                        a.annualFee - b.annualFee ||
                        a.name.localeCompare(b.name)
                    );
            }
        });
        return sorted;
    }, [offers, quickFilter, issuerFilter, networkFilter, sortBy, query]);

    const hasActiveFilters =
        quickFilter !== 'all' || issuerFilter !== 'all' || networkFilter !== 'all' || query.trim() !== '';

    const resetFilters = () => {
        setQuickFilter('all');
        setIssuerFilter('all');
        setNetworkFilter('all');
        setQuery('');
        setSortBy('advertised');
    };

    const quickPills: { id: QuickFilter; label: string; count: number }[] = [
        { id: 'all', label: 'All offers', count: counts.all },
        { id: 'fyf', label: 'First-Year Free', count: counts.fyf },
        { id: 'no-fee', label: '$0 Annual Fee', count: counts['no-fee'] },
        { id: 'travel', label: 'Travel & Points', count: counts.travel },
        { id: 'cash-back', label: 'Cash Back', count: counts['cash-back'] },
        { id: 'deadline', label: 'Expiring / Deadlines', count: counts.deadline },
    ];

    return (
        <section
            className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 lg:p-8 mb-8"
            aria-labelledby="offers-explorer-heading"
        >
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-5">
                <div>
                    <h2 id="offers-explorer-heading" className="text-2xl font-bold text-gray-900">
                        Active Canadian welcome bonuses
                    </h2>
                    <p className="text-sm text-gray-600 mt-1 max-w-2xl">
                        Filter by first-year fee waiver, card type, issuer, or expiry date. Estimated Year-1 net
                        value models an everyday $2,100/mo Canadian budget minus Year-1 fees and FX costs.
                    </p>
                </div>
                <a
                    href="/finder/?mode=calculator&h=year1"
                    className="inline-flex items-center justify-center rounded-lg bg-red-600 hover:bg-red-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors shrink-0 self-start md:self-auto"
                >
                    Personalize Year-1 value →
                </a>
            </div>

            {/* Quick Filter Pills */}
            <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Quick offer filters">
                {quickPills.map((pill) => {
                    const active = quickFilter === pill.id;
                    return (
                        <button
                            key={pill.id}
                            type="button"
                            onClick={() => setQuickFilter(pill.id)}
                            className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                                active
                                    ? 'border-gray-900 bg-gray-900 text-white'
                                    : 'border-gray-300 bg-white text-gray-700 hover:border-red-600 hover:text-red-600'
                            }`}
                        >
                            {pill.label}{' '}
                            <span className={active ? 'text-gray-300' : 'text-gray-400'}>
                                ({pill.count})
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Secondary Controls: Search, Issuer, Network, Sort */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pb-5 mb-5 border-b border-gray-100">
                <div>
                    <label htmlFor="offers-search" className="block text-xs font-medium text-gray-600 mb-1">
                        Search offers
                    </label>
                    <input
                        id="offers-search"
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Aeroplan, Scene+, 0%, TD..."
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                    />
                </div>

                <div>
                    <label htmlFor="offers-issuer" className="block text-xs font-medium text-gray-600 mb-1">
                        Issuer
                    </label>
                    <select
                        id="offers-issuer"
                        value={issuerFilter}
                        onChange={(e) => setIssuerFilter(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none"
                    >
                        <option value="all">All issuers</option>
                        {issuers.map((iss) => (
                            <option key={iss} value={iss}>
                                {iss}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="offers-network" className="block text-xs font-medium text-gray-600 mb-1">
                        Network
                    </label>
                    <select
                        id="offers-network"
                        value={networkFilter}
                        onChange={(e) => setNetworkFilter(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none"
                    >
                        <option value="all">All networks</option>
                        <option value="Visa">Visa</option>
                        <option value="Mastercard">Mastercard</option>
                        <option value="American Express">American Express</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="offers-sort" className="block text-xs font-medium text-gray-600 mb-1">
                        Sort by
                    </label>
                    <select
                        id="offers-sort"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortKey)}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-red-500 focus:outline-none"
                    >
                        <option value="advertised">Highest advertised value</option>
                        <option value="year1-net">Highest est. Year-1 net value</option>
                        <option value="fee-low">Lowest Year-1 annual fee</option>
                        <option value="deadline">Soonest apply-by deadline</option>
                    </select>
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-sm">
                <p className="text-gray-600">
                    Showing <strong className="text-gray-900">{filtered.length}</strong> of{' '}
                    {offers.length} active offers
                </p>
                {hasActiveFilters && (
                    <button
                        type="button"
                        onClick={resetFilters}
                        className="text-xs font-semibold text-red-600 hover:text-red-700 underline underline-offset-2 cursor-pointer"
                    >
                        Reset filters
                    </button>
                )}
            </div>

            {filtered.length === 0 ? (
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-8 text-center">
                    <p className="text-gray-700 font-medium mb-2">
                        No active welcome offers match those filters.
                    </p>
                    <button
                        type="button"
                        onClick={resetFilters}
                        className="inline-flex items-center rounded-lg bg-gray-900 text-white px-4 py-2 text-xs font-semibold hover:bg-gray-800 cursor-pointer"
                    >
                        Show all {offers.length} offers
                    </button>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead>
                            <tr className="border-b border-gray-200 text-gray-500 text-xs uppercase tracking-wider">
                                <th scope="col" className="py-2.5 pr-2 font-semibold w-8">
                                    #
                                </th>
                                <th scope="col" className="py-2.5 pr-3 font-semibold">
                                    Card
                                </th>
                                <th scope="col" className="py-2.5 pr-3 font-semibold">
                                    Advertised bonus
                                </th>
                                <th scope="col" className="py-2.5 pr-3 font-semibold">
                                    Est. Yr-1 net
                                </th>
                                <th scope="col" className="py-2.5 pr-3 font-semibold">
                                    Offer details
                                </th>
                                <th scope="col" className="py-2.5 pr-3 font-semibold">
                                    Annual fee
                                </th>
                                <th scope="col" className="py-2.5 font-semibold text-right">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filtered.map((item, idx) => (
                                <tr key={item.slug} className="hover:bg-gray-50/70 transition-colors">
                                    <td className="py-3.5 pr-2 align-top text-gray-400 tabular-nums">
                                        {idx + 1}
                                    </td>
                                    <td className="py-3.5 pr-3 align-top min-w-[170px] max-w-[230px]">
                                        <a
                                            href={`/card/${item.slug}/`}
                                            className="font-semibold text-gray-900 hover:text-red-600 underline decoration-gray-300 hover:decoration-red-600 underline-offset-2 transition-colors"
                                        >
                                            {item.name}
                                        </a>
                                        <span className="block text-xs text-gray-500 mt-0.5">
                                            {item.issuer}
                                            {item.network && item.network !== item.issuer
                                                ? ` · ${item.network}`
                                                : ''}
                                        </span>
                                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                                            {item.firstYearFree && (
                                                <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 px-2 py-0.5 text-[10px] font-bold">
                                                    First-Year Free
                                                </span>
                                            )}
                                            {item.isNoFee && (
                                                <span className="inline-block rounded-full bg-blue-50 border border-blue-200 text-blue-800 px-2 py-0.5 text-[10px] font-bold">
                                                    $0 Fee
                                                </span>
                                            )}
                                            {item.deadlineLabel && (
                                                <span
                                                    className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                                        item.daysUntilDeadline !== null &&
                                                        item.daysUntilDeadline <= 30
                                                            ? 'bg-red-50 border border-red-200 text-red-700'
                                                            : 'bg-amber-50 border border-amber-200 text-amber-800'
                                                    }`}
                                                >
                                                    Ends {item.deadlineLabel}
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="py-3.5 pr-3 align-top whitespace-nowrap">
                                        {item.advertisedValue > 0 ? (
                                            <span className="font-bold text-gray-900 text-base tabular-nums">
                                                {formatCad(item.advertisedValue)}
                                            </span>
                                        ) : (
                                            <span className="inline-block text-xs font-semibold text-gray-600 bg-gray-100 rounded-md px-2 py-1 max-w-[130px] whitespace-normal leading-tight">
                                                {item.valueText || 'Points / Intro APR'}
                                            </span>
                                        )}
                                    </td>
                                    <td className="py-3.5 pr-3 align-top whitespace-nowrap">
                                        {item.estimatedYear1Net !== null ? (
                                            <span
                                                className={`font-bold tabular-nums ${
                                                    item.estimatedYear1Net >= 0
                                                        ? 'text-emerald-700'
                                                        : 'text-red-600'
                                                }`}
                                            >
                                                {formatCad(item.estimatedYear1Net, true)}
                                            </span>
                                        ) : (
                                            <span className="text-xs text-gray-400">—</span>
                                        )}
                                    </td>
                                    <td className="py-3.5 pr-3 align-top text-gray-700 max-w-xs">
                                        <p className="leading-snug text-xs sm:text-sm">{item.offerText}</p>
                                    </td>
                                    <td className="py-3.5 pr-3 align-top whitespace-nowrap">
                                        {item.firstYearFree ? (
                                            <div>
                                                <span className="font-semibold text-emerald-700">
                                                    $0 yr 1
                                                </span>
                                                <span className="block text-[11px] text-gray-500">
                                                    then {item.annualFeeDisplay}
                                                </span>
                                            </div>
                                        ) : (
                                            <span className="font-medium text-gray-800">
                                                {item.annualFeeDisplay}
                                            </span>
                                        )}
                                    </td>
                                    <td className="py-3.5 align-top text-right whitespace-nowrap">
                                        <a
                                            href={`/card/${item.slug}/#worth-it-calculator`}
                                            className="inline-flex items-center rounded-lg border border-gray-300 bg-white hover:border-red-600 hover:text-red-600 px-2.5 py-1.5 text-xs font-semibold text-gray-700 transition-colors"
                                        >
                                            Calculate →
                                        </a>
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
