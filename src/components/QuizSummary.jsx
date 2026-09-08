import React from 'react';
import { Trophy, RotateCcw, XCircle, Volume2, ArrowRight } from 'lucide-react';
import { speakGerman } from '../utils/speech';

export default function QuizSummary({ summary, onRestart, onRetryMissed }) {
  const { score, total, missed, level } = summary;
  const percentage = Math.round((score / total) * 100);

  const getMessage = () => {
    if (percentage === 100) return { title: 'Perfekt! 🌟', subtitle: 'You scored 100%! Flawless victory!' };
    if (percentage >= 80) return { title: 'Ausgezeichnet! 🎉', subtitle: 'Great job! You have a solid grasp of this vocabulary.' };
    if (percentage >= 60) return { title: 'Gut gemacht! 👍', subtitle: 'Good effort! Review the missed words to master them.' };
    return { title: 'Weiter üben! 💪', subtitle: 'Keep practicing! Practice makes perfect.' };
  };

  const msg = getMessage();

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl text-center animate-fadeIn">
      <div className="w-20 h-20 bg-gradient-to-tr from-amber-400 to-rose-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-md shadow-amber-500/20">
        <Trophy size={40} className="text-white animate-bounce" />
      </div>

      {level && (
        <div className="inline-flex items-center gap-1.5 mb-3">
          <span className={`text-xs font-extrabold px-3 py-1 rounded-full border ${
            level === 'A2'
              ? 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800'
              : level === 'A1'
              ? 'bg-sky-100 text-sky-700 border-sky-300 dark:bg-sky-950 dark:text-sky-300 dark:border-sky-800'
              : 'bg-violet-100 text-violet-700 border-violet-300 dark:bg-violet-950 dark:text-violet-300 dark:border-violet-800'
          }`}>
            CEFR Level: {level === 'ALL' ? 'All Levels (A1 + A2)' : level}
          </span>
        </div>
      )}

      <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-2">
        {msg.title}
      </h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 max-w-md mx-auto">
        {msg.subtitle}
      </p>

      <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <p className="text-xs text-slate-400 font-semibold uppercase">Score</p>
          <p className="text-2xl sm:text-3xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
            {score}/{total}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <p className="text-xs text-slate-400 font-semibold uppercase">Accuracy</p>
          <p className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            {percentage}%
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <p className="text-xs text-slate-400 font-semibold uppercase">Missed</p>
          <p className="text-2xl sm:text-3xl font-black text-rose-600 dark:text-rose-400 mt-1">
            {missed.length}
          </p>
        </div>
      </div>

      {missed.length > 0 && (
        <div className="mb-8 text-left bg-slate-50 dark:bg-slate-800/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
          <h4 className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-3 flex items-center gap-1.5">
            <XCircle size={16} />
            <span>Words to Review ({missed.length})</span>
          </h4>

          <div className="space-y-2 max-h-48 overflow-y-auto pr-1 scrollbar-thin">
            {missed.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded border ${
                    item.level === 'A2'
                      ? 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-sky-100 text-sky-700 border-sky-300 dark:bg-sky-950 dark:text-sky-300'
                  }`}>
                    {item.level || 'A1'}
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {item.article ? `${item.article} ` : ''}{item.word}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 ml-1">({item.english})</span>
                </div>

                <button
                  onClick={() => speakGerman(item.fullGerman || `${item.article} ${item.word}`)}
                  className="p-1.5 rounded-lg text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-colors cursor-pointer"
                  title="Listen"
                >
                  <Volume2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {missed.length > 0 && (
          <button
            onClick={() => onRetryMissed(missed)}
            className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
          >
            <RotateCcw size={18} />
            <span>Retry Missed Words ({missed.length})</span>
          </button>
        )}

        <button
          onClick={onRestart}
          className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
        >
          <RotateCcw size={18} />
          <span>New Round</span>
        </button>
      </div>
    </div>
  );
}
