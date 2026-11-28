import React, { useState, useEffect, useMemo } from 'react';
import {
  Volume2,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Check,
  ThumbsUp,
  Flame,
  AlertCircle,
  Shuffle,
  ArrowRightLeft,
  RotateCcw
} from 'lucide-react';
import { speakGerman } from '../utils/speech';
import { buildWorksheetItem } from '../data/verbWorksheetData';

function shuffleArray(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function VerbFlashcardView({ verbs, onCorrectAnswer, onIncorrectAnswer }) {
  const [direction, setDirection] = useState('de-en'); // 'de-en' | 'en-de'
  const [randomMode, setRandomMode] = useState(true);
  const [deck, setDeck] = useState(() => (verbs ? shuffleArray(verbs) : []));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [missedIds, setMissedIds] = useState([]);
  const [reviewMissedOnly, setReviewMissedOnly] = useState(false);

  useEffect(() => {
    setDeck(verbs ? (randomMode ? shuffleArray(verbs) : verbs) : []);
    setCurrentIndex(0);
    setIsFlipped(false);
    setReviewMissedOnly(false);
  }, [verbs, randomMode]);

  const activeDeck = useMemo(() => {
    if (reviewMissedOnly && missedIds.length > 0) {
      return deck.filter((v) => missedIds.includes(v.id));
    }
    return deck;
  }, [deck, reviewMissedOnly, missedIds]);

  const safeIndex = activeDeck.length > 0 ? Math.min(currentIndex, activeDeck.length - 1) : 0;
  const currentVerb = activeDeck[safeIndex];

  const exampleSentence = useMemo(() => {
    if (!currentVerb) return '';
    return buildWorksheetItem(currentVerb, 'praesens').fullSentence;
  }, [currentVerb]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!currentVerb) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIsFlipped(false);
        setCurrentIndex((prev) => (prev + 1) % activeDeck.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIsFlipped(false);
        setCurrentIndex((prev) => (prev - 1 + activeDeck.length) % activeDeck.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentVerb, activeDeck.length]);

  if (!verbs || verbs.length === 0) {
    return (
      <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          No verbs available for flashcards.
        </p>
      </div>
    );
  }

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % activeDeck.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + activeDeck.length) % activeDeck.length);
  };

  const handleShuffle = () => {
    setDeck((prev) => shuffleArray(prev));
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleSpeak = (e, text) => {
    e.stopPropagation();
    if (text) speakGerman(text);
  };

  const handleRating = (status) => {
    if (!currentVerb) return;

    if (status === 'again' || status === 'hard') {
      setMissedIds((prev) => (prev.includes(currentVerb.id) ? prev : [...prev, currentVerb.id]));
      if (onIncorrectAnswer) onIncorrectAnswer();
    } else {
      setMissedIds((prev) => prev.filter((id) => id !== currentVerb.id));
      if (onCorrectAnswer) onCorrectAnswer();
    }

    handleNext();
  };

  const getTypeBadgeClass = (type = '') => {
    if (type === 'modal') {
      return 'bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800';
    }
    if (type.includes('mixed')) {
      return 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800';
    }
    if (type.startsWith('irregular')) {
      return 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800';
    }
    return 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800';
  };

  return (
    <div className="max-w-2xl mx-auto animate-fadeIn">
      {/* Top Toolbar: Direction, Shuffle, Review Hard/Again */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-medium border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => {
              setDirection('de-en');
              setIsFlipped(false);
            }}
            className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
              direction === 'de-en'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            🇩🇪 DE ➔ 🇬🇧 EN
          </button>
          <ArrowRightLeft size={12} className="mx-1 text-slate-400" />
          <button
            type="button"
            onClick={() => {
              setDirection('en-de');
              setIsFlipped(false);
            }}
            className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
              direction === 'en-de'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            🇬🇧 EN ➔ 🇩🇪 DE
          </button>
        </div>

        <div className="flex items-center gap-2">
          {missedIds.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setReviewMissedOnly((prev) => !prev);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                reviewMissedOnly
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800 hover:bg-amber-100'
              }`}
            >
              <RotateCcw size={13} />
              <span>{reviewMissedOnly ? `All (${deck.length})` : `Practice Missed (${missedIds.length})`}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setRandomMode((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              randomMode
                ? 'bg-violet-600 text-white border-violet-600 shadow-2xs'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
            title="Toggle Random vs Ordered cards"
          >
            <Shuffle size={13} />
            <span>{randomMode ? 'Random: On' : 'In Order'}</span>
          </button>

          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold transition-colors cursor-pointer"
            title="Reshuffle deck"
          >
            <RotateCw size={13} />
            <span>Reshuffle</span>
          </button>
        </div>
      </div>

      {/* Card Counter */}
      <div className="flex items-center justify-between mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span>Card {safeIndex + 1} of {activeDeck.length}</span>
        <span>Tap card or press Space to flip</span>
      </div>

      {/* 3D Flip Card */}
      {currentVerb && (
        <div
          onClick={() => setIsFlipped(!isFlipped)}
          className="w-full min-h-[320px] sm:min-h-[360px] cursor-pointer group perspective-1000 mb-6"
        >
          <div
            className={`relative w-full h-full min-h-[320px] sm:min-h-[360px] rounded-3xl transition-transform duration-500 transform-style-3d shadow-md ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* FRONT */}
            <div className="absolute inset-0 w-full h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between backface-hidden">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md border ${getTypeBadgeClass(currentVerb.type)}`}>
                    {currentVerb.type}
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {currentVerb.topic}
                  </span>
                  {currentVerb.features && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                      {currentVerb.features}
                    </span>
                  )}
                </div>

                {direction === 'de-en' && (
                  <button
                    type="button"
                    onClick={(e) => handleSpeak(e, currentVerb.infinitive)}
                    className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition-colors cursor-pointer shrink-0"
                    title="Listen to infinitive"
                  >
                    <Volume2 size={20} />
                  </button>
                )}
              </div>

              <div className="text-center py-6 space-y-2.5">
                {direction === 'de-en' ? (
                  <>
                    <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
                      {currentVerb.infinitive}
                    </h2>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                      <span>Stem: {currentVerb.stem}</span>
                      {currentVerb.separablePrefix && (
                        <span>• Prefix: {currentVerb.separablePrefix}</span>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                      Translate to German Verb
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                      {currentVerb.english}
                    </h2>
                  </>
                )}
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-medium">
                <RotateCw size={14} />
                <span>Tap to reveal {direction === 'de-en' ? 'meaning & forms' : 'German verb & forms'}</span>
              </div>
            </div>

            {/* BACK */}
            <div className="absolute inset-0 w-full h-full bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between rotate-y-180 backface-hidden border border-slate-800 shadow-xl">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-indigo-300 border border-slate-700">
                    {currentVerb.topic}
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-emerald-300 border border-slate-700">
                    Perfekt: {currentVerb.auxiliary}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleSpeak(e, `${currentVerb.infinitive}. ${exampleSentence}`)}
                  className="p-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-colors cursor-pointer shrink-0"
                  title="Listen to verb & example"
                >
                  <Volume2 size={20} />
                </button>
              </div>

              <div className="text-center py-2 space-y-3">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-amber-300">
                    {direction === 'de-en' ? currentVerb.english : currentVerb.infinitive}
                  </h3>
                  <p className="text-sm font-semibold text-slate-300 mt-1">
                    {direction === 'de-en' ? (
                      <>
                        Verb: <span className="text-white font-bold">{currentVerb.infinitive}</span>
                      </>
                    ) : (
                      <>
                        Meaning: <span className="text-white font-bold">{currentVerb.english}</span>
                      </>
                    )}
                  </p>
                </div>

                {/* Quick 3-Tense Summary */}
                <div className="grid grid-cols-3 gap-2 text-left bg-slate-800/80 p-3 rounded-2xl border border-slate-700/80 text-xs">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-sky-400 block">Präsens (er)</span>
                    <span className="font-bold text-white">{currentVerb.praesens['er/sie/es']}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-amber-400 block">Präteritum (er)</span>
                    <span className="font-bold text-white">{currentVerb.praeteritum['er/sie/es']}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-emerald-400 block">Perfekt</span>
                    <span className="font-bold text-white">{currentVerb.perfekt['er/sie/es']}</span>
                  </div>
                </div>

                {exampleSentence && (
                  <p className="text-xs italic text-slate-300 bg-slate-800/50 px-3 py-2 rounded-xl border border-slate-800">
                    "{exampleSentence}"
                  </p>
                )}
              </div>

              <div className="text-center text-xs text-indigo-300">
                <span>Rate your recall below</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rating & Navigation Controls */}
      <div className="space-y-4">
        <div className="grid grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => handleRating('again')}
            className="py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-100 transition-all flex flex-col items-center gap-0.5 cursor-pointer"
          >
            <AlertCircle size={14} />
            <span>Again</span>
          </button>
          <button
            type="button"
            onClick={() => handleRating('hard')}
            className="py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-700 dark:text-amber-300 text-xs font-bold hover:bg-amber-100 transition-all flex flex-col items-center gap-0.5 cursor-pointer"
          >
            <Flame size={14} />
            <span>Hard</span>
          </button>
          <button
            type="button"
            onClick={() => handleRating('good')}
            className="py-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 text-blue-700 dark:text-blue-300 text-xs font-bold hover:bg-blue-100 transition-all flex flex-col items-center gap-0.5 cursor-pointer"
          >
            <ThumbsUp size={14} />
            <span>Good</span>
          </button>
          <button
            type="button"
            onClick={() => handleRating('easy')}
            className="py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100 transition-all flex flex-col items-center gap-0.5 cursor-pointer"
          >
            <Check size={14} />
            <span>Easy</span>
          </button>
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrev}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-2xs cursor-pointer"
          >
            <ChevronLeft size={16} />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors shadow-md cursor-pointer"
          >
            <span>Next Card</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
