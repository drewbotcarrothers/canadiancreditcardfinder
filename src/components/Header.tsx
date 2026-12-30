import { useEffect, useState } from 'react';
import { useCompare } from '../hooks/useCompare';
import { findCuratedMatchup } from '../lib/matchupIndex';

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isComparePage, setIsComparePage] = useState(false);
    const { compareCards, clearCards } = useCompare();
    const compareCount = compareCards.length;
    const curatedMatch = findCuratedMatchup(compareCards);
    const compareHref = curatedMatch ? `/compare/${curatedMatch.slug}/` : '/compare/';

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setIsComparePage(window.location.pathname.startsWith('/compare'));
        }
    }, []);

    return (
        <>
            <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <a href="/" className="flex items-center shrink-0" aria-label="Canadian Credit Card Finder home">
                            <picture>
                                {/* Very small phones (<300px): padded bear icon only, so the logo never crowds the menu button */}
                                <source
                                    type="image/webp"
                                    media="(max-width: 299px)"
                                    srcSet="/images/logo-icon-v2.webp 1x, /images/logo-icon-v2@2x.webp 2x"
                                    width={56}
                                    height={56}
                                />
                                <source
                                    media="(max-width: 299px)"
                                    srcSet="/images/logo-icon-v2.png 1x, /images/logo-icon-v2@2x.png 2x"
                                    width={56}
                                    height={56}
                                />
                                <source
                                    type="image/webp"
                                    srcSet="/images/logo-lockup-v2.webp 1x, /images/logo-lockup-v2@2x.webp 2x"
                                    width={344}
                                    height={56}
                                />
                                <img
                                    src="/images/logo-lockup-v2.png"
                                    srcSet="/images/logo-lockup-v2.png 1x, /images/logo-lockup-v2@2x.png 2x"
                                    alt="Canadian Credit Card Finder"
                                    width={344}
                                    height={56}
                                    fetchPriority="high"
                                    decoding="async"
                                    className="h-10 max-[359px]:h-9 md:h-12 lg:h-14 w-auto"
                                />
                            </picture>
                        </a>

                        <nav className="hidden md:flex items-center space-x-4 lg:space-x-5 text-sm lg:text-[15px]">
                            <a
                                href="/finder/"
                                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                            >
                                Finder
                            </a>
                            <a
                                href="/credit-card-offers/"
                                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                            >
                                Offers
                            </a>
                            <a
                                href="/store/"
                                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                            >
                                Stores
                            </a>
                            <a
                                href="/programs/"
                                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                            >
                                Programs
                            </a>
                            <a
                                href="/guides/"
                                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                            >
                                Guides
                            </a>
                            <a
                                href="/tools/"
                                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                            >
                                Tools
                            </a>
                            <a
                                href="/playbook/?utm_source=site&utm_medium=cta&utm_campaign=ebook&utm_content=nav"
                                className="bg-red-600 hover:bg-red-700 text-white font-semibold px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
                            >
                                $29 Playbook
                            </a>
                            <a
                                href={compareHref}
                                title={curatedMatch ? `Open full head-to-head: ${curatedMatch.label}` : undefined}
                                className="text-gray-600 hover:text-gray-900 font-medium transition-colors flex items-center"
                            >
                                Compare
                                {compareCount > 0 && (
                                    <span className="ml-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                        {compareCount}
                                    </span>
                                )}
                            </a>
                        </nav>

                        <button
                            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {mobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>

                    {mobileMenuOpen && (
                        <nav className="md:hidden py-4 border-t border-gray-200">
                            <div className="flex flex-col space-y-4">
                                <a
                                    href="/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Home
                                </a>
                                <a
                                    href="/finder/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Finder &amp; Spend Calculator
                                </a>
                                <a
                                    href="/credit-card-offers/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Card Offers This Month
                                </a>
                                <a
                                    href="/store/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Best Cards by Store
                                </a>
                                <a
                                    href="/programs/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Loyalty Programs
                                </a>
                                <a
                                    href="/guides/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Guides
                                </a>
                                <a
                                    href="/stacks/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Stacks
                                </a>
                                <a
                                    href="/tools/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    All Tools &amp; Calculators
                                </a>
                                <a
                                    href="/tools/merchant-acceptance/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Store &amp; Amex Lookup
                                </a>
                                <a
                                    href="/tools/annual-fee-calculator/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Annual Fee Break-Even Calculator
                                </a>
                                <a
                                    href="/tools/credit-card-combo-builder/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    2-Card Combo Builder
                                </a>
                                <a
                                    href="/tools/points-value-calculator/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Points Value Calculator
                                </a>
                                <a
                                    href="/tools/balance-transfer-calculator/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Balance Transfer Calculator
                                </a>
                                <a
                                    href="/tools/fx-fee-calculator/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Foreign Transaction Fee Calculator
                                </a>
                                <a
                                    href="/no-foreign-transaction-fee-credit-cards/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    No FX Fee Cards
                                </a>
                                <a
                                    href="/data/credit-card-index/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Credit Card Index
                                </a>
                                <a
                                    href="/about/"
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    About
                                </a>
                                <a
                                    href="/playbook/?utm_source=site&utm_medium=cta&utm_campaign=ebook&utm_content=nav-mobile"
                                    className="text-red-600 hover:text-red-700 font-semibold transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    $29 Card Playbook
                                </a>
                                <a
                                    href={compareHref}
                                    className="text-gray-600 hover:text-gray-900 font-medium transition-colors flex items-center"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {curatedMatch ? `Compare: ${curatedMatch.label}` : 'Compare'}
                                    {compareCount > 0 && (
                                        <span className="ml-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                            {compareCount}
                                        </span>
                                    )}
                                </a>
                            </div>
                        </nav>
                    )}
                </div>
            </header>

            {/* Floating Compare Bar when 1-3 cards are queued (hidden on /compare/* pages) */}
            {compareCount > 0 && !isComparePage && (
                <div
                    role="region"
                    aria-label="Compare tray"
                    className="fixed bottom-4 right-4 left-4 sm:left-auto z-40 max-w-md bg-gray-900 text-white rounded-xl shadow-xl border border-white/10 px-4 py-3 flex items-center justify-between gap-3"
                >
                    <div className="min-w-0">
                        <p className="text-xs font-semibold text-gray-300">
                            {compareCount} {compareCount === 1 ? 'card' : 'cards'} selected
                        </p>
                        {curatedMatch && (
                            <p className="text-xs font-bold text-emerald-400 truncate">
                                Full matchup: {curatedMatch.label}
                            </p>
                        )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={clearCards}
                            className="text-xs text-gray-400 hover:text-white px-2 py-1.5 cursor-pointer"
                        >
                            Clear
                        </button>
                        <a
                            href={compareHref}
                            className="rounded-lg bg-red-600 hover:bg-red-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                        >
                            {curatedMatch ? 'View Head-to-Head →' : 'Compare Now →'}
                        </a>
                    </div>
                </div>
            )}
        </>
    );
}
