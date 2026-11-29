import React, { useState } from 'react';
import { Volume2, RotateCw, ChevronLeft, ChevronRight, Check, ThumbsUp, Flame, AlertCircle } from 'lucide-react';
import { speakGerman } from '../utils/speech';

export default function FlashcardView({ vocabList, onMarkWordStatus }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentItem = vocabList[currentIndex];

  if (!vocabList || vocabList.length === 0) {
    return (
      <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <p className="text-slate-500 dark:text-slate-400 font-medium">No words available for flashcards.</p>
      </div>
    );
  }

  const handleSpeak = (e) => {
    e.stopPropagation();
    if (currentItem) {
      speakGerman(currentItem.fullGerman || `${currentItem.article} ${currentItem.word}`);
    }
  };

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % vocabList.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + vocabList.length) % vocabList.length);
  };

  const handleRating = (status) => {
    if (onMarkWordStatus && currentItem) {
      onMarkWordStatus(currentItem.id, status);
    }
    handleNext();
  };

  const getArticleBadge = (article) => {
    switch (article) {
      case 'der':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border-blue-300 dark:border-blue-700';
      case 'die':
        return 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-300 dark:border-rose-700';
      case 'das':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700';
      default:
        return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300 dark:border-slate-700';
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span>Card {currentIndex + 1} of {vocabList.length}</span>
        <span>Tap card to flip</span>
      </div>

      {/* 3D Flip Card */}
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className="w-full min-h-[300px] sm:min-h-[340px] cursor-pointer group perspective-1000 mb-6"
      >
        <div
          className={`relative w-full h-full min-h-[300px] sm:min-h-[340px] rounded-3xl transition-transform duration-500 transform-style-3d shadow-md ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT */}
          <div className="absolute inset-0 w-full h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 flex flex-col justify-between backface-hidden">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md border shrink-0 ${
                  currentItem.level === 'A2'
                    ? 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800'
                    : 'bg-sky-100 text-sky-700 border-sky-300 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800'
                }`}>
                  {currentItem.level || 'A1'}
                </span>
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 truncate">
                  {currentItem.sheet}
                </span>
              </div>
              <button
                onClick={handleSpeak}
                className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition-colors shrink-0 cursor-pointer"
                title="Audio Pronunciation"
              >
                <Volume2 size={20} />
              </button>
            </div>

            <div className="text-center py-6">
              {currentItem.article && (
                <span className={`inline-block text-lg font-bold px-3.5 py-1 rounded-xl border mb-3 ${getArticleBadge(currentItem.article)}`}>
                  {currentItem.article}
                </span>
              )}
              <h2 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
                {currentItem.word}
              </h2>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-medium">
              <RotateCw size={14} className="animate-spin-slow" />
              <span>Tap to reveal translation</span>
            </div>
          </div>

          {/* BACK */}
          <div className="absolute inset-0 w-full h-full bg-slate-900 text-white rounded-3xl p-8 flex flex-col justify-between rotate-y-180 backface-hidden border border-slate-800 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md border ${
                  currentItem.level === 'A2'
                    ? 'bg-emerald-900/60 text-emerald-300 border-emerald-700'
                    : 'bg-sky-900/60 text-sky-300 border-sky-700'
                }`}>
                  {currentItem.level || 'A1'}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-800 text-indigo-300">
                  {currentItem.section || 'Translation'}
                </span>
              </div>
              <button
                onClick={handleSpeak}
                className="p-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
                title="Audio Pronunciation"
              >
                <Volume2 size={20} />
              </button>
            </div>

            <div className="text-center py-4">
              <h3 className="text-3xl sm:text-4xl font-black text-amber-300 mb-2">
                {currentItem.english}
              </h3>
              <p className="text-base font-semibold text-slate-200">
                German: <span className="text-white font-bold">{currentItem.article ? `${currentItem.article} ` : ''}{currentItem.word}</span>
              </p>
              {currentItem.plural && (
                <p className="text-sm text-indigo-200 mt-1">
                  Plural: <span className="font-bold text-white">{currentItem.plural}</span>
                </p>
              )}
              {currentItem.example && (
                <p className="text-xs italic text-slate-300 mt-3 bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                  "{currentItem.example}"
                </p>
              )}
            </div>

            <div className="text-center text-xs text-indigo-300">
              <span>Rate your recall memory below</span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-4">
        <div className="grid grid-cols-4 gap-2">
          <button
            onClick={() => handleRating('again')}
            className="py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-100 transition-all flex flex-col items-center gap-0.5 cursor-pointer"
          >
            <AlertCircle size={14} />
            <span>Again</span>
          </button>
          <button
            onClick={() => handleRating('hard')}
            className="py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-700 dark:text-amber-300 text-xs font-bold hover:bg-amber-100 transition-all flex flex-col items-center gap-0.5 cursor-pointer"
          >
            <Flame size={14} />
            <span>Hard</span>
          </button>
          <button
            onClick={() => handleRating('good')}
            className="py-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 text-blue-700 dark:text-blue-300 text-xs font-bold hover:bg-blue-100 transition-all flex flex-col items-center gap-0.5 cursor-pointer"
          >
            <ThumbsUp size={14} />
            <span>Good</span>
          </button>
          <button
            onClick={() => handleRating('easy')}
            className="py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100 transition-all flex flex-col items-center gap-0.5 cursor-pointer"
          >
            <Check size={14} />
            <span>Easy</span>
          </button>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={handlePrev}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer"
          >
            <ChevronLeft size={16} />
            <span>Previous</span>
          </button>

          <button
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
