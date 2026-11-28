import React, { useState, useMemo, useEffect } from 'react';
import {
  Volume2,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Lightbulb,
  Search,
  Eye,
  BookOpen
} from 'lucide-react';
import { NOUN_SYNONYM_GROUPS } from '../data/nounSynonymsData';
import { speakGerman } from '../utils/speech';

function shuffleArray(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getArticleBadgeClass(article) {
  switch (article) {
    case 'der':
      return 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-700';
    case 'die':
      return 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-700';
    case 'das':
      return 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700';
    default:
      return 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
  }
}

export default function NounSynonymFlashcards() {
  const [searchTerm, setSearchTerm] = useState('');
  const [randomMode, setRandomMode] = useState(false);
  const [alwaysShowGuide, setAlwaysShowGuide] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedGroupId, setSelectedGroupId] = useState(null);

  const filteredGroups = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return NOUN_SYNONYM_GROUPS;
    return NOUN_SYNONYM_GROUPS.filter((g) => {
      if (g.meaning.toLowerCase().includes(q)) return true;
      if (g.category.toLowerCase().includes(q)) return true;
      return g.nouns.some(
        (n) =>
          n.word.toLowerCase().includes(q) ||
          n.whenToUse.toLowerCase().includes(q)
      );
    });
  }, [searchTerm]);

  const [shuffledGroups, setShuffledGroups] = useState(() => NOUN_SYNONYM_GROUPS);

  useEffect(() => {
    setShuffledGroups(randomMode ? shuffleArray(filteredGroups) : filteredGroups);
    setSelectedGroupId(null);
    setIsFlipped(false);
  }, [filteredGroups, randomMode]);

  const orderedGroups = randomMode ? shuffledGroups : filteredGroups;

  const currentIndex = useMemo(() => {
    if (orderedGroups.length === 0) return -1;
    const idx = orderedGroups.findIndex((g) => g.id === selectedGroupId);
    return idx >= 0 ? idx : 0;
  }, [orderedGroups, selectedGroupId]);

  const currentGroup = currentIndex >= 0 ? orderedGroups[currentIndex] : null;

  const handleStep = (delta) => {
    if (orderedGroups.length <= 1) return;
    const nextIdx = (currentIndex + delta + orderedGroups.length) % orderedGroups.length;
    setSelectedGroupId(orderedGroups[nextIdx].id);
    setIsFlipped(false);
  };

  const handleSpeak = (e, text) => {
    e.stopPropagation();
    if (text) speakGerman(text);
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Top Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen size={16} className="text-indigo-500" />
            <span>Noun Synonyms & When to Use Which ({NOUN_SYNONYM_GROUPS.length} Groups)</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Similar German nouns grouped as flashcards with articles, plurals, nuances & real examples.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-52">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search noun or meaning..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/50"
            />
          </div>

          <button
            type="button"
            onClick={() => setAlwaysShowGuide((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              alwaysShowGuide
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Eye size={13} />
            <span>{alwaysShowGuide ? 'Study Guide Open' : 'Flashcard Flip'}</span>
          </button>

          <button
            type="button"
            onClick={() => setRandomMode((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              randomMode
                ? 'bg-violet-600 text-white border-violet-600 shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Shuffle size={13} />
            <span>{randomMode ? 'Random' : 'In Order'}</span>
          </button>
        </div>
      </div>

      {!currentGroup ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            No noun synonym groups match "{searchTerm}".
          </p>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>
              Group {currentIndex + 1} of {orderedGroups.length} • {currentGroup.category}
            </span>
            {!alwaysShowGuide && (
              <span>Tap card to flip between prompt & usage guide</span>
            )}
          </div>

          {alwaysShowGuide ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Shared Meaning
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                    {currentGroup.meaning}
                  </h2>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {currentGroup.nouns.length} similar nouns
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {currentGroup.nouns.map((n) => (
                  <div
                    key={`${n.article}_${n.word}`}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-xs font-extrabold px-2 py-0.5 rounded-lg border ${getArticleBadgeClass(n.article)}`}>
                          {n.article}
                        </span>
                        <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                          {n.word}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          (pl: {n.plural})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => handleSpeak(e, `${n.article} ${n.word}. ${n.example}`)}
                        className="p-1.5 rounded-lg text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-950 cursor-pointer shrink-0"
                        title="Listen"
                      >
                        <Volume2 size={16} />
                      </button>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {n.whenToUse}
                    </p>
                    <div className="pt-1.5 border-t border-slate-200/80 dark:border-slate-700/80 text-xs">
                      <p className="font-semibold text-slate-900 dark:text-white">„{n.example}“</p>
                      <p className="text-slate-500 dark:text-slate-400 italic">{n.exampleEn}</p>
                    </div>
                  </div>
                ))}
              </div>

              {currentGroup.tip && (
                <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
                  <Lightbulb size={16} className="text-amber-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>Quick Tip:</strong> {currentGroup.tip}
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div
              onClick={() => setIsFlipped((prev) => !prev)}
              className="w-full cursor-pointer perspective-1000"
            >
              <div
                className={`relative w-full transition-transform duration-500 transform-style-3d ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* FRONT */}
                <div
                  className={`w-full min-h-[340px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-md backface-hidden ${
                    isFlipped ? 'invisible pointer-events-none absolute inset-0' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                      {currentGroup.category}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      {currentGroup.nouns.length} similar nouns
                    </span>
                  </div>

                  <div className="text-center py-6 space-y-5">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                        How do you say:
                      </span>
                      <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                        {currentGroup.meaning}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-2xl mx-auto">
                      {currentGroup.nouns.map((n) => (
                        <button
                          key={`${n.article}_${n.word}`}
                          type="button"
                          onClick={(e) => handleSpeak(e, `${n.article} ${n.word}`)}
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-950 border border-slate-200 dark:border-slate-700 text-sm font-extrabold text-slate-900 dark:text-white transition-colors cursor-pointer"
                          title={`Pronounce ${n.article} ${n.word}`}
                        >
                          <span className={`text-[11px] font-extrabold px-1.5 py-0.5 rounded-md border ${getArticleBadgeClass(n.article)}`}>
                            {n.article}
                          </span>
                          <span>{n.word}</span>
                          <Volume2 size={14} className="text-indigo-500" />
                        </button>
                      ))}
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                      Think about when to use each noun above, then flip the card to see their differences and articles.
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-medium">
                    <RotateCw size={14} />
                    <span>Tap card to reveal when to use which</span>
                  </div>
                </div>

                {/* BACK */}
                <div
                  className={`w-full min-h-[340px] bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between rotate-y-180 backface-hidden border border-slate-800 shadow-xl space-y-4 ${
                    !isFlipped ? 'invisible pointer-events-none absolute inset-0' : ''
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                        Usage Breakdown
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-white">
                        {currentGroup.meaning}
                      </h3>
                    </div>
                    <span className="text-xs text-slate-400 inline-flex items-center gap-1">
                      <RotateCw size={13} />
                      Tap to flip back
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {currentGroup.nouns.map((n) => (
                      <div
                        key={`${n.article}_${n.word}`}
                        onClick={(e) => e.stopPropagation()}
                        className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className={`text-[11px] font-extrabold px-1.5 py-0.5 rounded border ${getArticleBadgeClass(n.article)}`}>
                              {n.article}
                            </span>
                            <span className="text-base font-extrabold text-amber-300">
                              {n.word}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              (pl: {n.plural})
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => handleSpeak(e, `${n.article} ${n.word}. ${n.example}`)}
                            className="p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer shrink-0"
                            title="Listen to example"
                          >
                            <Volume2 size={14} />
                          </button>
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          {n.whenToUse}
                        </p>
                        <div className="pt-1 border-t border-slate-700/80 text-xs">
                          <p className="font-semibold text-white">„{n.example}“</p>
                          <p className="text-slate-400 italic">{n.exampleEn}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {currentGroup.tip && (
                    <div className="p-3 rounded-2xl bg-amber-950/50 border border-amber-800/80 text-xs text-amber-200 flex items-start gap-2">
                      <Lightbulb size={15} className="text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>Tip:</strong> {currentGroup.tip}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Prev / Next Navigation */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-2xs cursor-pointer"
            >
              <ChevronLeft size={16} />
              <span>Previous Group</span>
            </button>

            <button
              type="button"
              onClick={() => handleStep(1)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors shadow-md cursor-pointer"
            >
              <span>{randomMode ? 'Next Random Group' : 'Next Group'}</span>
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Quick Jump Chips */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2.5">
              Jump to any noun synonym group:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {orderedGroups.map((g) => {
                const active = currentGroup.id === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      setSelectedGroupId(g.id);
                      setIsFlipped(false);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {g.meaning} ({g.nouns.map((n) => n.word).slice(0, 2).join(' / ')})
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
