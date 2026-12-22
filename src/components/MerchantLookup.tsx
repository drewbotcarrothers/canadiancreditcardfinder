import { useMemo, useState } from 'react';
import {
    MERCHANT_CATEGORIES,
    MERCHANT_DIRECTORY,
    STORE_GUIDES,
    type AcceptanceStatus,
    type MerchantCategory,
} from '../lib/merchants';

export interface LookupCardSummary {
    slug: string;
    name: string;
    annualFeeDisplay: string;
}

interface MerchantLookupProps {
    cards: Record<string, LookupCardSummary>;
}

type QuickFilter = 'all' | 'amex-yes' | 'amex-no' | 'grocery-yes' | 'mc-grocery';

function statusBadge(label: string, status: AcceptanceStatus) {
    if (status === 'yes') {
        return (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 whitespace-nowrap">
                {label} ✓
            </span>
        );
    }
    if (status === 'online-only') {
        return (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-semibold text-amber-800 whitespace-nowrap">
                {label} (Online)
            </span>
        );
    }
    return (
        <span className="inline-flex items-center gap-1 rounded-full bg-red-50 border border-red-200 px-2.5 py-0.5 text-xs font-semibold text-red-700 whitespace-nowrap">
            No {label}
        </span>
    );
}

export default function MerchantLookup({ cards }: MerchantLookupProps) {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState<MerchantCategory | 'All'>('All');
    const [quickFilter, setQuickFilter] = useState<QuickFilter>('all');

    const stats = useMemo(() => {
        const total = MERCHANT_DIRECTORY.length;
        const amexYes = MERCHANT_DIRECTORY.filter((m) => m.amex === 'yes').length;
        const amexNo = MERCHANT_DIRECTORY.filter((m) => m.amex === 'no').length;
        const grocery = MERCHANT_DIRECTORY.filter((m) => m.codesAsGrocery === 'yes').length;
        return { total, amexYes, amexNo, grocery };
    }, []);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return MERCHANT_DIRECTORY.filter((m) => {
            if (category !== 'All' && m.category !== category) return false;
            if (quickFilter === 'amex-yes' && m.amex !== 'yes') return false;
            if (quickFilter === 'amex-no' && m.amex !== 'no') return false;
            if (quickFilter === 'grocery-yes' && m.codesAsGrocery !== 'yes') return false;
            if (quickFilter === 'mc-grocery' && m.codesAsGrocery !== 'mastercard-only') return false;
            if (!q) return true;
            const haystack = [
                m.name,
                ...(m.aliases ?? []),
                m.category,
                m.mccBadge,
                m.quickTip,
            ]
                .join(' ')
                .toLowerCase();
            return haystack.includes(q);
        });
    }, [query, category, quickFilter]);

    const resetAll = () => {
        setQuery('');
        setCategory('All');
        setQuickFilter('all');
    };

    return (
        <div className="space-y-6">
            {/* Quick KPI strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl bg-white border border-gray-200 p-4 shadow-sm">
                    <p className="text-xs font-medium text-gray-500">Canadian Merchants</p>
                    <p className="text-2xl font-bold text-gray-900 mt-0.5">{stats.total}</p>
                </div>
                <div className="rounded-xl bg-white border border-gray-200 p-4 shadow-sm">
                    <p className="text-xs font-medium text-gray-500">Accept American Express</p>
                    <p className="text-2xl font-bold text-emerald-700 mt-0.5">{stats.amexYes}</p>
                </div>
                <div className="rounded-xl bg-white border border-gray-200 p-4 shadow-sm">
                    <p className="text-xs font-medium text-gray-500">No Amex (Visa/MC only)</p>
                    <p className="text-2xl font-bold text-red-600 mt-0.5">{stats.amexNo}</p>
                </div>
                <div className="rounded-xl bg-white border border-gray-200 p-4 shadow-sm">
                    <p className="text-xs font-medium text-gray-500">Code as Grocery</p>
                    <p className="text-2xl font-bold text-gray-900 mt-0.5">{stats.grocery} (+Walmart MC)</p>
                </div>
            </div>

            {/* Search & Filters */}
            <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                        <label htmlFor="merchant-search" className="sr-only">
                            Search Canadian store or biller
                        </label>
                        <input
                            id="merchant-search"
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search Costco, Walmart, No Frills, FreshCo, Chexy, LCBO, Tim Hortons..."
                            className="w-full rounded-xl border border-gray-300 bg-gray-50 focus:bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
                        />
                    </div>
                    {(query || category !== 'All' || quickFilter !== 'all') && (
                        <button
                            type="button"
                            onClick={resetAll}
                            className="rounded-xl border border-gray-300 bg-white hover:bg-gray-50 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors shrink-0"
                        >
                            Reset filters
                        </button>
                    )}
                </div>

                {/* Quick rule filters */}
                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500 mr-1">
                        Quick Filter:
                    </span>
                    {(
                        [
                            ['all', 'All Merchants'],
                            ['amex-yes', 'Amex Accepted ✓'],
                            ['amex-no', 'No Amex ✕'],
                            ['grocery-yes', 'Codes as Grocery'],
                            ['mc-grocery', 'MC-Only Grocery (Walmart)'],
                        ] as [QuickFilter, string][]
                    ).map(([id, label]) => (
                        <button
                            key={id}
                            type="button"
                            onClick={() => setQuickFilter(id)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                                quickFilter === id
                                    ? 'bg-red-600 text-white shadow-sm'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {/* Category pills */}
                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-gray-100">
                    <button
                        type="button"
                        onClick={() => setCategory('All')}
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                            category === 'All'
                                ? 'bg-gray-900 text-white'
                                : 'bg-white border border-gray-200 text-gray-700 hover:border-gray-300'
                        }`}
                    >
                        All Categories
                    </button>
                    {MERCHANT_CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setCategory(cat)}
                            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                                category === cat
                                    ? 'bg-gray-900 text-white'
                                    : 'bg-white border border-gray-200 text-gray-700 hover:border-gray-300'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Result count */}
            <div className="flex items-center justify-between text-sm text-gray-600">
                <p>
                    Showing <span className="font-bold text-gray-900">{filtered.length}</span> of{' '}
                    {MERCHANT_DIRECTORY.length} Canadian stores &amp; billers
                </p>
                <a href="/store/" className="text-xs font-semibold text-red-600 hover:underline">
                    Browse all {STORE_GUIDES.length} full store guides →
                </a>
            </div>

            {/* Results grid */}
            {filtered.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
                    <p className="text-base font-semibold text-gray-900 mb-1">
                        No Canadian store matched “{query}”
                    </p>
                    <p className="text-sm text-gray-600 mb-4">
                        Try searching a parent banner (like Loblaws, Sobeys, Costco, Walmart, or Rogers) or reset filters.
                    </p>
                    <button
                        type="button"
                        onClick={resetAll}
                        className="rounded-lg bg-red-600 hover:bg-red-700 px-4 py-2 text-sm font-semibold text-white"
                    >
                        Show all {MERCHANT_DIRECTORY.length} stores
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filtered.map((m) => (
                        <article
                            key={m.name}
                            className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between gap-4 hover:border-red-200 transition-colors"
                        >
                            <div>
                                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                                    <div>
                                        <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                                            {m.category}
                                        </p>
                                        <h3 className="text-lg font-bold text-gray-900 leading-snug">
                                            {m.storeSlug ? (
                                                <a
                                                    href={`/store/${m.storeSlug}/`}
                                                    className="hover:text-red-600 transition-colors"
                                                >
                                                    {m.name}
                                                </a>
                                            ) : (
                                                m.name
                                            )}
                                        </h3>
                                    </div>
                                    <span
                                        className={`text-[11px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${
                                            m.codesAsGrocery === 'yes'
                                                ? 'bg-emerald-100 text-emerald-800'
                                                : m.codesAsGrocery === 'mastercard-only'
                                                  ? 'bg-amber-100 text-amber-900'
                                                  : 'bg-gray-100 text-gray-700'
                                        }`}
                                    >
                                        {m.mccBadge}
                                    </span>
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5 mb-3">
                                    {statusBadge('Visa', m.visa)}
                                    {statusBadge('Mastercard', m.mastercard)}
                                    {statusBadge('Amex', m.amex)}
                                </div>

                                <p className="text-sm text-gray-700 leading-relaxed">{m.quickTip}</p>
                            </div>

                            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 mr-0.5">
                                        Top picks:
                                    </span>
                                    {m.topCardSlugs.map((slug) => {
                                        const c = cards[slug];
                                        if (!c) return null;
                                        return (
                                            <a
                                                key={slug}
                                                href={`/card/${slug}/`}
                                                className="inline-flex items-center gap-1 rounded-lg bg-gray-100 hover:bg-red-50 hover:text-red-700 px-2.5 py-1 text-xs font-medium text-gray-800 transition-colors"
                                            >
                                                <span>{c.name}</span>
                                                <span className="text-[10px] text-gray-500">
                                                    ({c.annualFeeDisplay})
                                                </span>
                                            </a>
                                        );
                                    })}
                                </div>
                                {m.storeSlug && (
                                    <div className="flex justify-end">
                                        <a
                                            href={`/store/${m.storeSlug}/`}
                                            className="text-xs font-semibold text-red-600 hover:underline"
                                        >
                                            Full {m.name} card guide →
                                        </a>
                                    </div>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
