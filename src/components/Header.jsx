import React from 'react';
import { BookOpen, Flame, Sun, Moon, Sparkles, Volume2, Layers, Award, Table2 } from 'lucide-react';

export default function Header({
  activeMode,
  setActiveMode,
  streak,
  darkMode,
  setDarkMode,
  weakWordsCount,
  selectedLevel,
  setSelectedLevel,
  a1Count,
  a2Count
}) {
  const totalCount = (a1Count || 0) + (a2Count || 0);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 transition-colors shadow-xs mb-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          {/* Logo & Title & Mobile Controls */}
          <div className="flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center space-x-3 shrink-0">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 p-[2px] shadow-sm shadow-indigo-500/10 shrink-0">
                <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[14px] flex items-center justify-center">
                  <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-indigo-600 text-lg tracking-tight">
                    DE
                  </span>
                </div>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight whitespace-nowrap">
                    Deutsch Meister
                  </h1>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/80 whitespace-nowrap shrink-0">
                    <Sparkles size={11} className="text-indigo-500" />
                    German Practice
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  German Nouns, Verbs, Articles & Flashcards
                </p>
              </div>
            </div>

            {/* Mobile Controls (Streak + Theme) */}
            <div className="flex items-center gap-2 lg:hidden shrink-0">
              <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 rounded-xl border border-amber-200 dark:border-amber-900 text-xs font-bold text-amber-600 dark:text-amber-400 shrink-0">
                <Flame size={14} />
                <span>{streak}</span>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
                title="Toggle Theme"
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>

          {/* Level Switcher & Mode Tabs Container */}
          <div className="flex flex-wrap items-center gap-2.5 justify-between lg:justify-end">
            {/* CEFR Level Selector (for Noun / Vocab Modes) */}
            {activeMode !== 'verbs' && (
              <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
              <div className="flex items-center gap-1 px-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                <Award size={13} className="text-indigo-500" />
                <span className="hidden sm:inline">Level:</span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedLevel('ALL')}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedLevel === 'ALL'
                    ? 'bg-violet-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="All Levels (A1 + A2)"
              >
                <span>ALL</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  selectedLevel === 'ALL' ? 'bg-violet-700 text-violet-100' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}>
                  {totalCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedLevel('A1')}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedLevel === 'A1'
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="A1 Beginner Vocabulary"
              >
                <span>A1</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  selectedLevel === 'A1' ? 'bg-sky-700 text-sky-100' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}>
                  {a1Count}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedLevel('A2')}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedLevel === 'A2'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="A2 Elementary Vocabulary"
              >
                <span>A2</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  selectedLevel === 'A2' ? 'bg-emerald-700 text-emerald-100' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}>
                  {a2Count}
                </span>
              </button>
              </div>
            )}

            {/* Mode Navigation Tabs */}
            <div className="flex items-center overflow-x-auto pb-1 sm:pb-0 scrollbar-none gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
              <button
                onClick={() => setActiveMode('wordQuiz')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  activeMode === 'wordQuiz'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <BookOpen size={14} />
                <span>Word Quiz</span>
              </button>

              <button
                onClick={() => setActiveMode('articleQuiz')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  activeMode === 'articleQuiz'
                    ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Sparkles size={14} />
                <span>Der / Die / Das</span>
              </button>

              <button
                onClick={() => setActiveMode('audioQuiz')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  activeMode === 'audioQuiz'
                    ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Volume2 size={14} />
                <span>Audio Cards</span>
              </button>

              <button
                onClick={() => setActiveMode('flashcards')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  activeMode === 'flashcards'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Layers size={14} />
                <span>Flashcards</span>
              </button>

              <button
                onClick={() => setActiveMode('verbs')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  activeMode === 'verbs'
                    ? 'bg-white dark:bg-slate-900 text-violet-600 dark:text-violet-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Table2 size={14} />
                <span>Verbs</span>
              </button>

              <button
                onClick={() => setActiveMode('weakWords')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  activeMode === 'weakWords'
                    ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Flame size={14} />
                <span>Review ({weakWordsCount})</span>
              </button>
            </div>

            {/* Desktop Streak & Theme */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-amber-600 dark:text-amber-400">
                <Flame size={15} />
                <span>{streak} Streak</span>
              </div>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                title="Toggle Light/Dark Theme"
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
