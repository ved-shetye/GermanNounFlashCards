import React, { useRef } from 'react';
import { Search, ArrowRightLeft, Layers, ChevronLeft, ChevronRight } from 'lucide-react';

export default function CategorySelector({
  sheets,
  selectedSheet,
  setSelectedSheet,
  direction,
  setDirection,
  searchTerm,
  setSearchTerm,
  totalCount,
  activeMode,
  selectedLevel
}) {
  const scrollRef = useRef(null);

  const handleWheel = (e) => {
    if (scrollRef.current && e.deltaY !== 0) {
      scrollRef.current.scrollLeft += e.deltaY;
    }
  };

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  const getLevelBadge = () => {
    if (selectedLevel === 'A1') {
      return (
        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-300 dark:border-sky-800">
          A1
        </span>
      );
    }
    if (selectedLevel === 'A2') {
      return (
        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
          A2
        </span>
      );
    }
    return (
      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300 border border-violet-300 dark:border-violet-800">
        ALL
      </span>
    );
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 sm:p-4 shadow-xs mb-5 sm:mb-6 transition-colors min-w-0">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 min-w-0">
        {/* Left: Category / Sheet Selection */}
        <div className="flex items-center gap-1 flex-1 min-w-0 w-full">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 mr-1 shrink-0">
            <Layers size={15} />
            <span className="hidden sm:inline">Category:</span>
            {getLevelBadge()}
          </div>

          <button
            type="button"
            onClick={scrollLeft}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
            title="Scroll Left"
          >
            <ChevronLeft size={16} />
          </button>

          <div
            ref={scrollRef}
            onWheel={handleWheel}
            className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none flex-1 min-w-0 scroll-smooth"
          >
            <button
              onClick={() => setSelectedSheet('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all shrink-0 cursor-pointer ${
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
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                  selectedSheet === sheet
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {sheet}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollRight}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
            title="Scroll Right"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Right: Direction & Search */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0 w-full lg:w-auto">
          {activeMode === 'wordQuiz' && (
            <div className="flex items-center justify-between sm:justify-start bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-[11px] sm:text-xs font-medium border border-slate-200 dark:border-slate-700 w-full sm:w-auto">
              <button
                onClick={() => setDirection('de-en')}
                className={`flex-1 sm:flex-initial px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
                  direction === 'de-en'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                🇩🇪 DE ➔ 🇬🇧 EN
              </button>
              <ArrowRightLeft size={12} className="mx-1 text-slate-400 shrink-0" />
              <button
                onClick={() => setDirection('en-de')}
                className={`flex-1 sm:flex-initial px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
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
          <div className="relative w-full sm:w-48">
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
