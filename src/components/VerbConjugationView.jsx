import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Volume2, PenLine, BookOpen, Sparkles, Tag, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Shuffle, Grid3X3 } from 'lucide-react';
import { PRONOUNS } from '../data/verbsData';
import { speakGerman } from '../utils/speech';

function shuffleVerbs(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const PRONOUN_LABELS = {
  'ich': 'ich',
  'du': 'du',
  'er/sie/es': 'er / sie / es',
  'wir': 'wir',
  'ihr': 'ihr',
  'sie/Sie': 'sie / Sie'
};

export default function VerbConjugationView({ verbs, onPracticeVerb, onDrillVerb }) {
  const [randomMode, setRandomMode] = useState(true);
  const [shuffledVerbs, setShuffledVerbs] = useState(() => (verbs ? shuffleVerbs(verbs) : []));
  const [selectedVerbId, setSelectedVerbId] = useState(null);
  const [showAllRows, setShowAllRows] = useState(false);
  const inspectorRef = useRef(null);

  useEffect(() => {
    setShuffledVerbs(verbs ? shuffleVerbs(verbs) : []);
    setSelectedVerbId(null);
  }, [verbs]);

  const orderedVerbs = useMemo(() => {
    if (!verbs || verbs.length === 0) return [];
    return randomMode ? shuffledVerbs : verbs;
  }, [verbs, randomMode, shuffledVerbs]);

  const selectedIndex = useMemo(() => {
    if (orderedVerbs.length === 0) return -1;
    const idx = orderedVerbs.findIndex((v) => v.id === selectedVerbId);
    return idx >= 0 ? idx : 0;
  }, [orderedVerbs, selectedVerbId]);

  const selectedVerb = selectedIndex >= 0 ? orderedVerbs[selectedIndex] : null;

  const handleStepVerb = (delta) => {
    if (orderedVerbs.length <= 1) return;
    const nextIdx = (selectedIndex + delta + orderedVerbs.length) % orderedVerbs.length;
    setSelectedVerbId(orderedVerbs[nextIdx].id);
  };

  const handleToggleRandom = () => {
    if (!randomMode) {
      const next = shuffleVerbs(verbs || []);
      setShuffledVerbs(next);
    }
    setRandomMode((prev) => !prev);
  };

  if (!verbs || verbs.length === 0) {
    return (
      <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          No verbs match your current filter.
        </p>
      </div>
    );
  }

  const displayedVerbs = showAllRows ? verbs : verbs.slice(0, 60);

  const handleSelectVerb = (verb) => {
    setSelectedVerbId(verb.id);
    if (inspectorRef.current) {
      inspectorRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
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
    <div className="space-y-6 animate-fadeIn min-w-0">
      {/* Full 3-Tense Conjugation Card for Selected Verb */}
      {selectedVerb && (
        <div
          ref={inspectorRef}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-6 shadow-md min-w-0"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  {selectedVerb.topic}
                </span>
                <span className={`text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${getTypeBadgeClass(selectedVerb.type)}`}>
                  {selectedVerb.type}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  Stem: {selectedVerb.stem}{selectedVerb.separablePrefix ? ` (${selectedVerb.separablePrefix})` : ''}
                </span>
                {selectedVerb.features && (
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 inline-flex items-center gap-1">
                    <Tag size={11} />
                    {selectedVerb.features}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-baseline gap-3">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {selectedVerb.infinitive}
                </h2>
                <span className="text-sm sm:text-base font-medium text-slate-500 dark:text-slate-400">
                  — {selectedVerb.english}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-400 pt-1">
                <span>
                  Partizip II:{' '}
                  <strong className="text-emerald-600 dark:text-emerald-400 font-bold">
                    {selectedVerb.partizip2}
                  </strong>
                </span>
                <span>•</span>
                <span>
                  Perfekt Auxiliary:{' '}
                  <strong className="text-indigo-600 dark:text-indigo-400 font-bold">
                    {selectedVerb.auxiliary}
                  </strong>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {orderedVerbs.length > 1 && (
                <div className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={handleToggleRandom}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                      randomMode
                        ? 'bg-violet-600 text-white shadow-2xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                    title={randomMode ? 'Random order active (click for sequential)' : 'Sequential order (click for random)'}
                  >
                    <Shuffle size={12} />
                    <span>{randomMode ? 'Random' : 'In Order'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStepVerb(-1)}
                    className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
                    title="Previous Verb"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-1.5 tabular-nums">
                    {selectedIndex + 1} / {orderedVerbs.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStepVerb(1)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-xs font-bold shadow-2xs transition-colors cursor-pointer"
                    title={randomMode ? 'Next Random Verb' : 'Next Verb'}
                  >
                    <span>Next</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => speakGerman(selectedVerb.infinitive)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-600 dark:text-indigo-300 text-xs font-bold transition-colors cursor-pointer"
              >
                <Volume2 size={15} />
                <span>Listen</span>
              </button>

              {onDrillVerb && (
                <button
                  type="button"
                  onClick={() => onDrillVerb(selectedVerb)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 dark:hover:bg-amber-900 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-bold transition-colors cursor-pointer"
                >
                  <Grid3X3 size={15} />
                  <span>Fill Table</span>
                </button>
              )}

              {onPracticeVerb && (
                <button
                  type="button"
                  onClick={() => onPracticeVerb(selectedVerb)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                >
                  <PenLine size={15} />
                  <span>Worksheet</span>
                </button>
              )}
            </div>
          </div>

          {/* 3-Tense Full Conjugation Grid */}
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 px-3 w-32">Pronoun</th>
                  <th className="py-2.5 px-3 text-sky-600 dark:text-sky-400">Präsens (Present)</th>
                  <th className="py-2.5 px-3 text-amber-600 dark:text-amber-400">Präteritum (Past)</th>
                  <th className="py-2.5 px-3 text-emerald-600 dark:text-emerald-400">Perfekt (Present Perfect)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
                {PRONOUNS.map((pronoun) => {
                  const speechSample = `${pronoun.split('/')[0]} ${selectedVerb.praesens[pronoun]}`;
                  return (
                    <tr
                      key={pronoun}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-2.5 px-3 font-bold text-slate-500 dark:text-slate-400 text-xs">
                        <button
                          type="button"
                          onClick={() => speakGerman(speechSample)}
                          className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer"
                          title={`Pronounce: ${speechSample}`}
                        >
                          <Volume2 size={12} className="opacity-60" />
                          <span>{PRONOUN_LABELS[pronoun]}</span>
                        </button>
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-slate-100">
                        {selectedVerb.praesens[pronoun]}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-slate-100">
                        {selectedVerb.praeteritum[pronoun]}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-slate-100">
                        {selectedVerb.perfekt[pronoun]}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Master Conjugation Directory Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen size={17} className="text-indigo-500" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              Conjugation Table ({verbs.length} {verbs.length === 1 ? 'verb' : 'verbs'})
            </h3>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <Sparkles size={13} className="text-amber-500" />
            Click any row to view all 6 pronoun forms above
          </span>
        </div>

        <div className="overflow-x-auto max-h-[540px] overflow-y-auto scrollbar-thin">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead className="sticky top-0 z-10 bg-slate-50 dark:bg-slate-800/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-700 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <tr>
                <th className="py-3 px-4">Verb & Meaning</th>
                <th className="py-3 px-3 text-sky-700 dark:text-sky-300">Präsens (ich / er)</th>
                <th className="py-3 px-3 text-amber-700 dark:text-amber-300">Präteritum (ich / wir)</th>
                <th className="py-3 px-3 text-emerald-700 dark:text-emerald-300">Perfekt (Aux + Partizip II)</th>
                <th className="py-3 px-3">Features</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {displayedVerbs.map((verb) => {
                const isSelected = selectedVerb && selectedVerb.id === verb.id;
                return (
                  <tr
                    key={verb.id}
                    onClick={() => handleSelectVerb(verb)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-indigo-50/70 dark:bg-indigo-950/40'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="py-3 px-4">
                      <div className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                        <span>{verb.infinitive}</span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded border ${getTypeBadgeClass(verb.type)}`}>
                          {verb.type}
                        </span>
                      </div>
                      <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                        {verb.english}
                      </div>
                    </td>

                    <td className="py-3 px-3 font-medium text-slate-800 dark:text-slate-200">
                      <div>{verb.praesens.ich}</div>
                      <div className="text-slate-500 dark:text-slate-400">{verb.praesens['er/sie/es']}</div>
                    </td>

                    <td className="py-3 px-3 font-medium text-slate-800 dark:text-slate-200">
                      <div>{verb.praeteritum.ich}</div>
                      <div className="text-slate-500 dark:text-slate-400">{verb.praeteritum.wir}</div>
                    </td>

                    <td className="py-3 px-3 font-medium text-slate-800 dark:text-slate-200">
                      <span className="text-indigo-600 dark:text-indigo-400 font-bold">
                        {verb.auxiliary}
                      </span>{' '}
                      + <span className="font-bold">{verb.partizip2}</span>
                    </td>

                    <td className="py-3 px-3">
                      {verb.features ? (
                        <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-[11px]">
                          {verb.features}
                        </span>
                      ) : (
                        <span className="text-slate-400 text-[11px]">—</span>
                      )}
                    </td>

                    <td
                      className="py-3 px-4 text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => speakGerman(verb.infinitive)}
                          className="p-1.5 rounded-lg text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-950 transition-colors cursor-pointer"
                          title={`Pronounce ${verb.infinitive}`}
                        >
                          <Volume2 size={14} />
                        </button>
                        {onPracticeVerb && (
                          <button
                            type="button"
                            onClick={() => onPracticeVerb(verb)}
                            className="p-1.5 rounded-lg text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-950 transition-colors cursor-pointer"
                            title={`Practice ${verb.infinitive} in Worksheet`}
                          >
                            <PenLine size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {verbs.length > 60 && (
          <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Showing {displayedVerbs.length} of {verbs.length} verbs
            </span>
            <button
              type="button"
              onClick={() => setShowAllRows(!showAllRows)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 transition-colors cursor-pointer"
            >
              {showAllRows ? (
                <>
                  <ChevronUp size={14} />
                  <span>Show First 60</span>
                </>
              ) : (
                <>
                  <ChevronDown size={14} />
                  <span>Show All {verbs.length} Verbs</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
