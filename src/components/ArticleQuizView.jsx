import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Volume2, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { speakGerman } from '../utils/speech';
import { sounds } from '../utils/soundEffects';

export default function ArticleQuizView({
  vocabList,
  onCorrectAnswer,
  onIncorrectAnswer,
  onCompleteQuiz
}) {
  // Freeze the noun list for this quiz round so items NEVER change mid-question
  const roundNouns = useMemo(() => {
    return vocabList.filter((item) => item.article && ['der', 'die', 'das'].includes(item.article.toLowerCase()));
  }, [vocabList]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [stats, setStats] = useState({ correct: 0, total: 0 });
  const [missed, setMissed] = useState([]);

  const currentItem = roundNouns[currentIndex];

  const feedbackTimeRef = useRef(0);

  useEffect(() => {
    setSelectedArticle(null);
    feedbackTimeRef.current = 0;
  }, [currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' && selectedArticle !== null) {
        if (Date.now() - feedbackTimeRef.current > 200) {
          e.preventDefault();
          handleNext();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArticle, currentIndex, roundNouns, stats, missed]);

  if (!roundNouns || roundNouns.length === 0) {
    return (
      <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <p className="text-slate-500 dark:text-slate-400 font-medium">No nouns with articles found in this sheet.</p>
      </div>
    );
  }

  const handleSelectArticle = (art) => {
    if (selectedArticle !== null) return; // Prevent double selection

    feedbackTimeRef.current = Date.now();
    setSelectedArticle(art);
    const isCorrect = art.toLowerCase() === currentItem.article.toLowerCase();

    if (isCorrect) {
      sounds.playCorrect();
      setStats((prev) => ({ ...prev, correct: prev.correct + 1, total: prev.total + 1 }));
      onCorrectAnswer(currentItem);
    } else {
      sounds.playIncorrect();
      setStats((prev) => ({ ...prev, total: prev.total + 1 }));
      setMissed((prev) => [...prev, currentItem]);
      onIncorrectAnswer(currentItem);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < roundNouns.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      sounds.triggerConfetti();
      onCompleteQuiz({
        score: stats.correct + (selectedArticle === currentItem.article ? 1 : 0),
        total: stats.total + 1,
        missed
      });
    }
  };

  const handleSpeak = () => {
    if (currentItem) {
      speakGerman(`${currentItem.article} ${currentItem.word}`);
    }
  };

  const isCorrect = selectedArticle && selectedArticle.toLowerCase() === currentItem.article.toLowerCase();

  return (
    <div className="max-w-2xl mx-auto">
      {/* Top Header */}
      <div className="flex items-center justify-between mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span>Article Trainer: Question {currentIndex + 1} of {roundNouns.length}</span>
        <span className="text-rose-600 dark:text-rose-400 font-bold">
          Score: {stats.correct}/{stats.total}
        </span>
      </div>

      <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full mb-6 overflow-hidden">
        <div
          className="bg-rose-500 h-full transition-all duration-300 rounded-full"
          style={{ width: `${((currentIndex + 1) / roundNouns.length) * 100}%` }}
        />
      </div>

      {/* Main Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-8 shadow-md transition-all">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md border shrink-0 ${
              currentItem.level === 'A2'
                ? 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800'
                : 'bg-sky-100 text-sky-700 border-sky-300 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800'
            }`}>
              {currentItem.level || 'A1'}
            </span>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900 truncate">
              {currentItem.sheet}
            </span>
          </div>
          <button
            onClick={handleSpeak}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-rose-50 dark:hover:bg-rose-950 text-xs font-bold transition-colors shrink-0 cursor-pointer"
            title="Audio Pronunciation"
          >
            <Volume2 size={16} />
            <span>Audio</span>
          </button>
        </div>

        {/* Noun Display */}
        <div className="text-center py-6">
          <span className="text-xs text-slate-400 font-medium block mb-1">Select the correct article:</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
            {selectedArticle ? (
              <span className={`mr-3 ${
                currentItem.article === 'der' ? 'text-blue-600 dark:text-blue-400' :
                currentItem.article === 'die' ? 'text-rose-600 dark:text-rose-400' :
                'text-emerald-600 dark:text-emerald-400'
              }`}>
                {currentItem.article}
              </span>
            ) : (
              <span className="text-slate-300 dark:text-slate-600 mr-3">___</span>
            )}
            {currentItem.word}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-base">
            "{currentItem.english}"
          </p>
        </div>

        {/* Article Choice Buttons */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 my-6">
          {/* DER (Masculine) */}
          <button
            type="button"
            onClick={() => handleSelectArticle('der')}
            disabled={selectedArticle !== null}
            className={`py-5 rounded-2xl font-black text-xl transition-all shadow-xs active:scale-95 flex flex-col items-center justify-center border-2 cursor-pointer ${
              selectedArticle === 'der'
                ? isCorrect
                  ? 'bg-blue-600 text-white border-blue-600 ring-4 ring-blue-500/30'
                  : 'bg-rose-600 text-white border-rose-600'
                : selectedArticle !== null && currentItem.article === 'der'
                ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border-blue-500'
                : 'bg-slate-50 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900/60'
            }`}
          >
            <span>der</span>
            <span className="text-[10px] font-semibold opacity-75 uppercase tracking-wider mt-0.5">Masculine</span>
          </button>

          {/* DIE (Feminine) */}
          <button
            type="button"
            onClick={() => handleSelectArticle('die')}
            disabled={selectedArticle !== null}
            className={`py-5 rounded-2xl font-black text-xl transition-all shadow-xs active:scale-95 flex flex-col items-center justify-center border-2 cursor-pointer ${
              selectedArticle === 'die'
                ? isCorrect
                  ? 'bg-rose-600 text-white border-rose-600 ring-4 ring-rose-500/30'
                  : 'bg-rose-600 text-white border-rose-600'
                : selectedArticle !== null && currentItem.article === 'die'
                ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-500'
                : 'bg-slate-50 hover:bg-rose-50 dark:bg-slate-800 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-900/60'
            }`}
          >
            <span>die</span>
            <span className="text-[10px] font-semibold opacity-75 uppercase tracking-wider mt-0.5">Feminine</span>
          </button>

          {/* DAS (Neuter) */}
          <button
            type="button"
            onClick={() => handleSelectArticle('das')}
            disabled={selectedArticle !== null}
            className={`py-5 rounded-2xl font-black text-xl transition-all shadow-xs active:scale-95 flex flex-col items-center justify-center border-2 cursor-pointer ${
              selectedArticle === 'das'
                ? isCorrect
                  ? 'bg-emerald-600 text-white border-emerald-600 ring-4 ring-emerald-500/30'
                  : 'bg-rose-600 text-white border-rose-600'
                : selectedArticle !== null && currentItem.article === 'das'
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-500'
                : 'bg-slate-50 hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60'
            }`}
          >
            <span>das</span>
            <span className="text-[10px] font-semibold opacity-75 uppercase tracking-wider mt-0.5">Neuter</span>
          </button>
        </div>

        {/* ALWAYS SHOW FULL ANSWER DETAILS ON SELECTION (Both Correct and Incorrect) */}
        {selectedArticle !== null && (
          <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 animate-fadeIn">
            <div className={`p-4 rounded-2xl border flex items-start gap-3.5 mb-4 ${
              isCorrect
                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
            }`}>
              {isCorrect ? (
                <CheckCircle2 size={24} className="text-emerald-500 shrink-0 mt-0.5" />
              ) : (
                <XCircle size={24} className="text-rose-500 shrink-0 mt-0.5" />
              )}

              <div className="space-y-1 text-sm text-left">
                <h4 className="font-bold text-base">
                  {isCorrect ? 'Ausgezeichnet! (Correct!)' : `Incorrect! The correct article is "${currentItem.article}"`}
                </h4>
                <p className="text-xs">
                  Full German: <span className="font-bold text-sm">{currentItem.article} {currentItem.word}</span>
                </p>
                <p className="text-xs">
                  English Meaning: <span className="font-bold">{currentItem.english}</span>
                </p>
                {currentItem.plural && (
                  <p className="text-xs opacity-90">Plural: <span className="font-semibold">{currentItem.plural}</span></p>
                )}
                {currentItem.example && (
                  <p className="text-xs italic opacity-80 mt-1">"{currentItem.example}"</p>
                )}
              </div>
            </div>

            <button
              onClick={handleNext}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md transition-all active:scale-98 cursor-pointer"
            >
              <span>Next Noun</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
