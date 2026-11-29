import React from 'react';
import { BookOpen, Flame, Sun, Moon, Sparkles, Award, Table2, MessageSquareQuote, Languages } from 'lucide-react';

export default function Header({
  activeSection,
  setActiveSection,
  streak,
  darkMode,
  setDarkMode,
  selectedLevel,
  setSelectedLevel,
  a1Count,
  a2Count
}) {
  const totalCount = (a1Count || 0) + (a2Count || 0);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 transition-colors shadow-xs mb-4 sm:mb-6">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-3">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          {/* Logo & Title & Mobile Controls */}
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 p-[2px] shadow-sm shadow-indigo-500/10 shrink-0">
                <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[14px] flex items-center justify-center">
                  <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-indigo-600 text-base sm:text-lg tracking-tight">
                    DE
                  </span>
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 min-w-0">
                  <h1 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
                    Deutsch Meister
                  </h1>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/80 whitespace-nowrap shrink-0">
                    <Sparkles size={11} className="text-indigo-500" />
                    German Practice
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">
                  German Nouns, Verbs, Phrases & Flashcards
                </p>
              </div>
            </div>

            {/* Mobile Controls (Streak + Theme) */}
            <div className="flex items-center gap-1.5 lg:hidden shrink-0">
              <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/40 px-2 py-1 rounded-xl border border-amber-200 dark:border-amber-900 text-xs font-bold text-amber-600 dark:text-amber-400 shrink-0">
                <Flame size={14} />
                <span>{streak}</span>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
                title="Toggle Theme"
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>

          {/* Level Switcher & Top-Level Section Tabs Container */}
          <div className="flex flex-wrap items-center gap-2 justify-between lg:justify-end min-w-0">
            {/* CEFR Level Selector (for Nouns Section) */}
            {activeSection === 'nouns' && (
              <div className="flex items-center flex-wrap gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 max-w-full">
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

            {/* Main Section Tabs: Nouns | Verbs | Phrases | Translate */}
            <div className="flex flex-wrap items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 w-full sm:w-auto justify-between sm:justify-start">
              <button
                type="button"
                onClick={() => setActiveSection('nouns')}
                className={`flex-1 sm:flex-initial justify-center px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  activeSection === 'nouns'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <BookOpen size={14} />
                <span>Nouns</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveSection('verbs')}
                className={`flex-1 sm:flex-initial justify-center px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  activeSection === 'verbs'
                    ? 'bg-white dark:bg-slate-900 text-violet-600 dark:text-violet-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Table2 size={14} />
                <span>Verbs</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveSection('phrases')}
                className={`flex-1 sm:flex-initial justify-center px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  activeSection === 'phrases'
                    ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <MessageSquareQuote size={14} />
                <span>Phrases</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveSection('translate')}
                className={`flex-1 sm:flex-initial justify-center px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  activeSection === 'translate'
                    ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Languages size={14} />
                <span>Translate</span>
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
