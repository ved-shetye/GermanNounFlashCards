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

function shuffleArray(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function PhraseFlashcardView({ phrases, onCorrectAnswer, onIncorrectAnswer }) {
  const [direction, setDirection] = useState('de-en'); // 'de-en' | 'en-de'
  const [randomMode, setRandomMode] = useState(true);
  const [deck, setDeck] = useState(() => (phrases ? shuffleArray(phrases) : []));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [missedIds, setMissedIds] = useState([]);
  const [reviewMissedOnly, setReviewMissedOnly] = useState(false);

  useEffect(() => {
    setDeck(phrases ? (randomMode ? shuffleArray(phrases) : phrases) : []);
    setCurrentIndex(0);
    setIsFlipped(false);
    setReviewMissedOnly(false);
  }, [phrases, randomMode]);

  const activeDeck = useMemo(() => {
    if (reviewMissedOnly && missedIds.length > 0) {
      return deck.filter((p) => missedIds.includes(p.id));
    }
    return deck;
  }, [deck, reviewMissedOnly, missedIds]);

  const safeIndex = activeDeck.length > 0 ? Math.min(currentIndex, activeDeck.length - 1) : 0;
  const currentItem = activeDeck[safeIndex];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!currentItem) return;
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
  }, [currentItem, activeDeck.length]);

  if (!phrases || phrases.length === 0) {
    return (
      <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          No phrases available for flashcards.
        </p>
      </div>
    );
  }

  const getSpeakPhraseText = (item) => {
    if (!item) return '';
    return item.phraseTargets?.[0] || item.german;
  };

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

  const handleSpeak = (e, text, rate = 0.9) => {
    e.stopPropagation();
    if (text) speakGerman(text, rate);
  };

  const handleRating = (status) => {
    if (!currentItem) return;
    if (status === 'again' || status === 'hard') {
      setMissedIds((prev) => (prev.includes(currentItem.id) ? prev : [...prev, currentItem.id]));
      if (onIncorrectAnswer) onIncorrectAnswer();
    } else {
      setMissedIds((prev) => prev.filter((id) => id !== currentItem.id));
      if (onCorrectAnswer) onCorrectAnswer();
    }
    handleNext();
  };

  return (
    <div className="max-w-2xl mx-auto animate-fadeIn">
      {/* Top Toolbar */}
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

        <div className="flex flex-wrap items-center gap-2">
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
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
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

      {/* Counter */}
      <div className="flex items-center justify-between mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span>Card {safeIndex + 1} of {activeDeck.length}</span>
        <span>Tap card or press Space to flip</span>
      </div>

      {/* 3D Flip Card */}
      {currentItem && (
        <div
          onClick={() => setIsFlipped(!isFlipped)}
          className="w-full min-h-[320px] sm:min-h-[360px] cursor-pointer perspective-1000 mb-6"
        >
          <div
            className={`relative w-full h-full min-h-[320px] sm:min-h-[360px] rounded-3xl transition-transform duration-500 transform-style-3d shadow-md ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* FRONT */}
            <div className="absolute inset-0 w-full h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between backface-hidden">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  {currentItem.category}
                </span>

                {direction === 'de-en' && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => handleSpeak(e, getSpeakPhraseText(currentItem), 0.9)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 text-xs font-bold transition-colors cursor-pointer"
                      title="Listen to phrase"
                    >
                      <Volume2 size={16} />
                      <span>Listen</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleSpeak(e, getSpeakPhraseText(currentItem), 0.65)}
                      className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 text-xs font-bold transition-colors cursor-pointer"
                      title="Listen slowly"
                    >
                      0.65x
                    </button>
                  </div>
                )}
              </div>

              <div className="text-center py-6 space-y-3">
                {direction === 'de-en' ? (
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-snug">
                    {currentItem.german}
                  </h2>
                ) : (
                  <>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                      Translate to German Phrase
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-snug">
                      {currentItem.english}
                    </h2>
                  </>
                )}
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-medium">
                <RotateCw size={14} />
                <span>Tap to reveal {direction === 'de-en' ? 'meaning & example' : 'German phrase & audio'}</span>
              </div>
            </div>

            {/* BACK */}
            <div className="absolute inset-0 w-full h-full bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between rotate-y-180 backface-hidden border border-slate-800 shadow-xl">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-800 text-indigo-300 border border-slate-700">
                  {currentItem.category}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => handleSpeak(e, currentItem.exampleGerman, 0.9)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors cursor-pointer"
                    title="Listen to example sentence"
                  >
                    <Volume2 size={16} />
                    <span>Listen Sentence</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleSpeak(e, currentItem.exampleGerman, 0.65)}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                    title="Listen slowly"
                  >
                    0.65x
                  </button>
                </div>
              </div>

              <div className="text-center py-3 space-y-3">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-amber-300 leading-snug">
                    {direction === 'de-en' ? currentItem.english : currentItem.german}
                  </h3>
                  <p className="text-sm font-semibold text-slate-300 mt-1">
                    {direction === 'de-en' ? (
                      <>
                        Phrase: <span className="text-white font-bold">{currentItem.german}</span>
                      </>
                    ) : (
                      <>
                        Meaning: <span className="text-white font-bold">{currentItem.english}</span>
                      </>
                    )}
                  </p>
                </div>

                <div className="bg-slate-800/80 p-3.5 rounded-2xl border border-slate-700 text-xs space-y-1">
                  <p className="font-semibold text-white text-sm">
                    „{currentItem.exampleGerman}“
                  </p>
                  <p className="text-slate-400 italic">
                    {currentItem.exampleEnglish}
                  </p>
                </div>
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
