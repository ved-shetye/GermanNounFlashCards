import React from 'react';
import { Search, ArrowRightLeft, Layers } from 'lucide-react';

export default function CategorySelector({
  sheets,
  selectedSheet,
  setSelectedSheet,
  direction,
  setDirection,
  searchTerm,
  setSearchTerm,
  totalCount,
  activeMode
}) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xs mb-6 transition-colors">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Left: Category / Sheet Selection */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 mr-2 shrink-0">
            <Layers size={15} />
            <span>Category:</span>
          </div>

          <button
            onClick={() => setSelectedSheet('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedSheet === 'ALL'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            All Categories ({totalCount})
          </button>

          {sheets.map((sheet) => (
            <button
              key={sheet}
              onClick={() => setSelectedSheet(sheet)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedSheet === sheet
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {sheet}
            </button>
          ))}
        </div>

        {/* Right: Direction & Search */}
        <div className="flex flex-wrap items-center gap-3">
          {activeMode === 'wordQuiz' && (
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-medium border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setDirection('de-en')}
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
                onClick={() => setDirection('en-de')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  direction === 'en-de'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                🇬🇧 EN ➔ 🇩🇪 DE
              </button>
            </div>
          )}

          {/* Search Box */}
          <div className="relative flex-1 sm:flex-initial sm:w-48">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search word..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/50"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
