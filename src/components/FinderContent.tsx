import { useEffect, useMemo, useState } from 'react';
import { useUrlSearchParams } from '../hooks/useUrlSearchParams';
import { HUBS, type HubSlug } from '../lib/hubs';
import {
    applyFinderAnswer,
    FINDER_QUESTIONS,
    getNextQuestionId,
    getQuestionPath,
    isFinderComplete,
    recommendCards,
    retractLastFinderAnswer,
    summarizeAnswers,
    type FinderAnswers,
    type FinderQuestionId,
} from '../lib/finder';
import type { CreditCard } from '../lib/types';
import CardItem from './CardItem';
import FinderBestMatch from './FinderBestMatch';
import SpendCalculator from './SpendCalculator';

type FinderMode = 'quiz' | 'calculator';

interface FinderContentProps {
    cards: CreditCard[];
}

export default function FinderContent({ cards }: FinderContentProps) {
    const { searchParams, pushSearch } = useUrlSearchParams();
    const urlMode: FinderMode = searchParams.get('mode') === 'calculator' ? 'calculator' : 'quiz';
    const [mode, setMode] = useState<FinderMode>(urlMode);
    const [answers, setAnswers] = useState<FinderAnswers>({});

    useEffect(() => {
        setMode(urlMode);
    }, [urlMode]);

    const switchMode = (nextMode: FinderMode) => {
        if (nextMode === mode) return;
        setMode(nextMode);
        if (nextMode === 'calculator') {
            const params = new URLSearchParams();
            params.set('mode', 'calculator');
            pushSearch(params);
        } else {
            pushSearch(new URLSearchParams());
        }
    };

    const nextQuestionId = getNextQuestionId(answers);
    const complete = isFinderComplete(answers);
    const path = getQuestionPath(answers);
    const answeredCount = path.filter((id) => answers[id] != null).length;
    const totalSteps = answers.goal ? path.length : 5;
    const currentStep = complete ? totalSteps : Math.min(answeredCount + 1, totalSteps);
    const progressPercent = complete ? 100 : Math.round((answeredCount / totalSteps) * 100);

    const question = nextQuestionId ? FINDER_QUESTIONS[nextQuestionId] : null;
    const canGoBack = answeredCount > 0 || complete;

    const recommendation = useMemo(
        () => (complete ? recommendCards(cards, answers) : null),
        [complete, cards, answers],
    );

    const recap = complete ? summarizeAnswers(answers) : [];

    const handleChoice = (questionId: FinderQuestionId, value: string) => {
        setAnswers((current) => applyFinderAnswer(current, questionId, value));
    };

    const handleBack = () => {
        setAnswers((current) => retractLastFinderAnswer(current));
    };

    const handleRestart = () => {
        setAnswers({});
    };

    return (
        <div>
            {/* Mode Switcher: Simple Quiz vs Advanced Spend Calculator */}
            <div className="max-w-2xl mx-auto mb-8">
                <div
                    className="grid grid-cols-2 gap-2 p-1.5 bg-gray-200/80 rounded-2xl border border-gray-200"
                    role="tablist"
                    aria-label="Finder mode"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'quiz'}
                        onClick={() => switchMode('quiz')}
                        className={`rounded-xl px-4 py-3 text-left transition-all ${
                            mode === 'quiz'
                                ? 'bg-white text-gray-900 shadow-sm ring-1 ring-gray-200'
                                : 'text-gray-600 hover:text-gray-900'
                        }`}
                    >
                        <span className="block font-bold text-sm sm:text-base">Quick Quiz</span>
                        <span className="block text-xs text-gray-500 mt-0.5">
                            5 simple questions · 30 seconds
                        </span>
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'calculator'}
                        onClick={() => switchMode('calculator')}
                        className={`rounded-xl px-4 py-3 text-left transition-all ${
                            mode === 'calculator'
                                ? 'bg-white text-gray-900 shadow-sm ring-1 ring-gray-200'
                                : 'text-gray-600 hover:text-gray-900'
                        }`}
                    >
                        <span className="flex items-center gap-2 font-bold text-sm sm:text-base">
                            Spend Calculator
                            <span className="inline-flex items-center rounded-full bg-red-100 text-red-700 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide">
                                Exact $
                            </span>
                        </span>
                        <span className="block text-xs text-gray-500 mt-0.5">
                            Enter monthly spend · Net $/yr &amp; 2-card combos
                        </span>
                    </button>
                </div>
            </div>

            {mode === 'calculator' ? (
                <div className="max-w-7xl mx-auto">
                    <SpendCalculator cards={cards} />
                    <p className="mt-8 text-xs text-gray-500 leading-relaxed max-w-4xl">
                        Estimates use published earn rates, category caps, foreign transaction fees, and
                        conservative base point floors (all editable above). Annual travel/lifestyle credits,
                        partner offers, and approval odds are not guaranteed. Confirm current fees, earn rates,
                        and welcome offers on the issuer&apos;s site before you apply.
                    </p>
                </div>
            ) : (
                <div className="max-w-4xl mx-auto">
                    <div className="mb-6">
                        <div className="flex items-center justify-between gap-3 mb-2">
                            <p className="text-sm font-medium text-gray-600">
                                {complete ? 'Your matches' : `Step ${currentStep} of ${totalSteps}`}
                            </p>
                            {canGoBack && (
                                <button
                                    type="button"
                                    onClick={handleBack}
                                    className="text-sm font-medium text-gray-600 hover:text-red-600 transition-colors"
                                >
                                    Back
                                </button>
                            )}
                        </div>
                        <div
                            className="h-2 bg-gray-200 rounded-full overflow-hidden"
                            role="progressbar"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={progressPercent}
                            aria-label="Finder progress"
                        >
                            <div
                                className="h-full bg-red-600 rounded-full transition-all duration-200"
                                style={{ width: `${progressPercent}%` }}
                            />
                        </div>
                    </div>

                    {!complete && question && (
                        <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-8" aria-live="polite">
                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                                {question.title}
                            </h2>
                            {question.subtitle && (
                                <p className="text-gray-600 mb-6 leading-relaxed">{question.subtitle}</p>
                            )}

                            <div className="grid grid-cols-1 gap-3">
                                {question.choices.map((choice) => (
                                    <button
                                        key={choice.value}
                                        type="button"
                                        onClick={() => handleChoice(question.id, choice.value)}
                                        className="w-full text-left rounded-xl border-2 border-gray-200 bg-white px-4 py-4 min-h-16 hover:border-red-600 hover:bg-red-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                                    >
                                        <span className="block font-semibold text-gray-900 text-lg">
                                            {choice.label}
                                        </span>
                                        <span className="block text-sm text-gray-600 mt-1 leading-snug">
                                            {choice.description}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </section>
                    )}

                    {complete && recommendation && (
                        <ResultsPanel
                            recommendation={recommendation}
                            recap={recap}
                            choseAmex={answers.issuer === 'amex'}
                            onRestart={handleRestart}
                            onSwitchToCalculator={() => switchMode('calculator')}
                        />
                    )}

                    <p className="mt-8 text-xs text-gray-500 leading-relaxed">
                        This quiz is not financial advice and does not guarantee approval. Eligibility depends on
                        the issuer. Fees, rewards, and offers can change — confirm details on the card review page
                        and with the issuer before you apply.
                    </p>
                </div>
            )}
        </div>
    );
}

function ResultsPanel({
    recommendation,
    recap,
    choseAmex,
    onRestart,
    onSwitchToCalculator,
}: {
    recommendation: ReturnType<typeof recommendCards>;
    recap: { label: string; value: string }[];
    choseAmex: boolean;
    onRestart: () => void;
    onSwitchToCalculator: () => void;
}) {
    const { best, alternatives, relaxed, fallbackHubs } = recommendation;
    const compareSlugs = [best, ...alternatives]
        .filter((item): item is NonNullable<typeof item> => item != null)
        .slice(0, 3)
        .map((item) => item.card.slug);
    const compareHref = compareSlugs.length > 1 ? `/compare/?cards=${compareSlugs.join(',')}` : '/compare/';

    return (
        <section>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                        {best ? 'Cards that fit your answers' : 'No close match in this round'}
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        {best
                            ? 'One top match plus a few alternatives from our current Canadian card data. Offers are not guaranteed.'
                            : 'We could not find a card that fits those answers. Browse a related list below, or start over with different choices.'}
                    </p>
                </div>
                <button
                    type="button"
                    onClick={onRestart}
                    className="shrink-0 border-2 border-gray-300 text-gray-700 hover:border-red-600 hover:text-red-600 font-semibold py-2.5 px-5 rounded-lg transition-colors"
                >
                    Restart
                </button>
            </div>

            {recap.length > 0 && (
                <ul className="flex flex-wrap gap-2 mb-6">
                    {recap.map((item) => (
                        <li
                            key={item.label}
                            className="inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700"
                        >
                            <span className="font-medium">{item.value}</span>
                        </li>
                    ))}
                </ul>
            )}

            {relaxed.map((note) => (
                <p
                    key={note}
                    className="mb-4 text-sm text-gray-700 bg-gray-100 border border-gray-200 rounded-xl px-4 py-3"
                >
                    {note}
                </p>
            ))}

            {choseAmex && best && (
                <p className="mb-6 text-sm text-gray-700 bg-orange-50 border border-orange-100 rounded-xl px-4 py-3">
                    American Express is accepted at fewer merchants than Visa or Mastercard. Confirm the
                    places you shop most often take Amex before you apply.
                </p>
            )}

            {best && (
                <div className="mb-10">
                    <FinderBestMatch card={best.card} reason={best.reason} />
                </div>
            )}

            {alternatives.length > 0 && (
                <div className="mb-10">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Also consider</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {alternatives.map((item) => (
                            <CardItem
                                key={item.card.id}
                                card={item.card}
                                reason={item.reason}
                                showApply
                            />
                        ))}
                    </div>
                </div>
            )}

            {best && compareSlugs.length > 1 && (
                <div className="mb-8 text-center">
                    <a
                        href={compareHref}
                        className="inline-block bg-gray-900 hover:bg-gray-800 text-white py-3 px-8 rounded-lg font-semibold transition-colors"
                    >
                        Compare these cards
                    </a>
                </div>
            )}

            <div className="mb-8 rounded-2xl border border-red-100 bg-red-50/70 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h3 className="font-bold text-gray-900">Want exact annual dollar math?</h3>
                    <p className="text-sm text-gray-600 mt-0.5">
                        Enter your monthly groceries, dining, gas, and bills in the Spend Calculator to see exact net rewards and 2-card combos.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={onSwitchToCalculator}
                    className="shrink-0 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2.5 text-sm transition-colors"
                >
                    Open Spend Calculator →
                </button>
            </div>

            <RelatedHubs hubs={fallbackHubs} />
        </section>
    );
}

function RelatedHubs({ hubs }: { hubs: HubSlug[] }) {
    const related = HUBS.filter((hub) => hubs.includes(hub.slug));
    if (related.length === 0) {
        return null;
    }

    return (
        <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Related lists</h3>
            <div className="flex flex-wrap gap-2">
                {related.map((hub) => (
                    <a
                        key={hub.slug}
                        href={`/best/${hub.slug}/`}
                        className="inline-flex items-center rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:border-red-600 hover:text-red-600 transition-colors"
                    >
                        {hub.navLabel}
                    </a>
                ))}
                <a
                    href="/"
                    className="inline-flex items-center rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:border-red-600 hover:text-red-600 transition-colors"
                >
                    All cards
                </a>
            </div>
        </div>
    );
}
