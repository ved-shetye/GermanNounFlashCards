import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Shuffle,
  ChevronLeft,
  ChevronRight,
  Volume2,
  ClipboardCheck,
  RotateCcw,
  Eye,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Tag,
  X
} from 'lucide-react';
import { PRONOUNS } from '../data/verbsData';
import GermanKeyboard from './GermanKeyboard';
import { speakGerman } from '../utils/speech';
import { sounds } from '../utils/soundEffects';

const PRONOUN_LABELS = {
  'ich': 'ich',
  'du': 'du',
  'er/sie/es': 'er / sie / es',
  'wir': 'wir',
  'ihr': 'ihr',
  'sie/Sie': 'sie / Sie'
};

const DRILL_MODES = [
  { id: 'praesens', label: 'Präsens Only' },
  { id: 'praeteritum', label: 'Präteritum Only' },
  { id: 'perfekt', label: 'Perfekt Only' },
  { id: 'smart', label: 'Smart Mix (50%)' },
  { id: 'all', label: 'All 3 Tenses' }
];

const TENSES = ['praesens', 'praeteritum', 'perfekt'];

function shuffleArray(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getAcceptedCellValues(expected) {
  const norm = (s) => s.trim().replace(/\s+/g, ' ').toLowerCase();
  if (!expected || expected === '—') return [];
  // Support dual auxiliary forms like "bin/habe gejoggt" -> accept "bin gejoggt", "habe gejoggt", or "bin/habe gejoggt"
  if (expected.includes('/')) {
    const [auxPart, ...restParts] = expected.split(' ');
    const rest = restParts.join(' ');
    const auxOptions = auxPart.split('/').map((a) => `${a} ${rest}`.trim());
    return [norm(expected), ...auxOptions.map(norm)];
  }
  return [norm(expected)];
}

export default function VerbTableDrillView({
  verbs,
  focusedVerb,
  onClearFocusedVerb,
  onCorrectAnswer,
  onIncorrectAnswer
}) {
  const [drillMode, setDrillMode] = useState('all'); // 'praesens' | 'praeteritum' | 'perfekt' | 'smart' | 'all'
  const [randomMode, setRandomMode] = useState(true);
  const [orderedDeck, setOrderedDeck] = useState(() => (verbs ? shuffleArray(verbs) : []));
  const [deckIndex, setDeckIndex] = useState(0);

  const [inputs, setInputs] = useState({}); // { [`${tense}_${pronoun}`]: string }
  const [results, setResults] = useState(null); // { [`${tense}_${pronoun}`]: boolean } | null
  const [showHint, setShowHint] = useState(false);

  const activeCellRef = useRef(null);
  const cellInputRefs = useRef({});

  useEffect(() => {
    if (!verbs || verbs.length === 0) {
      setOrderedDeck([]);
      setDeckIndex(0);
      return;
    }
    setOrderedDeck(randomMode ? shuffleArray(verbs) : verbs);
    setDeckIndex(0);
  }, [verbs, randomMode]);

  const currentVerb = useMemo(() => {
    if (focusedVerb) return focusedVerb;
    if (!orderedDeck || orderedDeck.length === 0) return null;
    return orderedDeck[Math.min(deckIndex, orderedDeck.length - 1)];
  }, [focusedVerb, orderedDeck, deckIndex]);

  // Determine which cells are blank vs pre-filled reference
  const blankCellKeys = useMemo(() => {
    if (!currentVerb) return new Set();
    const keys = new Set();

    for (let rIdx = 0; rIdx < PRONOUNS.length; rIdx++) {
      const pronoun = PRONOUNS[rIdx];
      for (let cIdx = 0; cIdx < TENSES.length; cIdx++) {
        const tense = TENSES[cIdx];
        const expected = currentVerb[tense]?.[pronoun];
        if (!expected || expected === '—') continue;

        if (drillMode === 'all') {
          keys.add(`${tense}_${pronoun}`);
        } else if (drillMode === tense) {
          keys.add(`${tense}_${pronoun}`);
        } else if (drillMode === 'smart') {
          // Checkerboard pattern keeping half filled as helpful anchors
          if ((rIdx + cIdx) % 2 === 0) {
            keys.add(`${tense}_${pronoun}`);
          }
        }
      }
    }

    return keys;
  }, [currentVerb, drillMode]);

  // Reset inputs whenever verb or drillMode changes
  useEffect(() => {
    setInputs({});
    setResults(null);
    setShowHint(false);
    activeCellRef.current = null;
  }, [currentVerb, drillMode]);

  const orderedBlankKeys = useMemo(() => {
    const arr = [];
    for (const pronoun of PRONOUNS) {
      for (const tense of TENSES) {
        const key = `${tense}_${pronoun}`;
        if (blankCellKeys.has(key)) arr.push(key);
      }
    }
    return arr;
  }, [blankCellKeys]);

  if (!verbs || verbs.length === 0 || !currentVerb) {
    return (
      <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          No verbs match your current filter.
        </p>
      </div>
    );
  }

  const handleStepVerb = (delta) => {
    if (focusedVerb && onClearFocusedVerb) {
      onClearFocusedVerb();
    }
    if (orderedDeck.length <= 1) return;
    setDeckIndex((prev) => (prev + delta + orderedDeck.length) % orderedDeck.length);
  };

  const handleCellChange = (key, val) => {
    setInputs((prev) => ({ ...prev, [key]: val }));
    if (results) {
      setResults((prev) => {
        if (!prev) return null;
        const next = { ...prev };
        delete next[key];
        return Object.keys(next).length > 0 ? next : null;
      });
    }
  };

  const handleInsertChar = (char) => {
    const targetKey = activeCellRef.current || orderedBlankKeys[0];
    if (!targetKey) return;
    const currentVal = inputs[targetKey] || '';
    handleCellChange(targetKey, currentVal + char);
    if (cellInputRefs.current[targetKey]) {
      cellInputRefs.current[targetKey].focus();
    }
  };

  const handleCheckTable = () => {
    if (orderedBlankKeys.length === 0) return;
    const nextResults = {};
    let correct = 0;

    for (const key of orderedBlankKeys) {
      const sepIdx = key.indexOf('_');
      const tense = key.slice(0, sepIdx);
      const pronoun = key.slice(sepIdx + 1);
      const expected = currentVerb[tense][pronoun];
      const accepted = getAcceptedCellValues(expected);
      const userNorm = (inputs[key] || '').trim().replace(/\s+/g, ' ').toLowerCase();
      const isOk = Boolean(userNorm) && accepted.includes(userNorm);
      nextResults[key] = isOk;
      if (isOk) correct++;
    }

    setResults(nextResults);

    if (correct === orderedBlankKeys.length) {
      sounds.playCorrect();
      sounds.triggerConfetti();
      if (onCorrectAnswer) onCorrectAnswer();
    } else if (correct > 0) {
      sounds.playCorrect();
    } else {
      sounds.playIncorrect();
      if (onIncorrectAnswer) onIncorrectAnswer();
    }
  };

  const handleRevealAnswers = () => {
    const filled = {};
    const okMap = {};
    for (const key of orderedBlankKeys) {
      const sepIdx = key.indexOf('_');
      const tense = key.slice(0, sepIdx);
      const pronoun = key.slice(sepIdx + 1);
      filled[key] = currentVerb[tense][pronoun];
      okMap[key] = true;
    }
    setInputs(filled);
    setResults(okMap);
  };

  const handleReset = () => {
    setInputs({});
    setResults(null);
  };

  const handleCellKeyDown = (e, key) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const pos = orderedBlankKeys.indexOf(key);
    if (pos >= 0 && pos + 1 < orderedBlankKeys.length) {
      const nextKey = orderedBlankKeys[pos + 1];
      if (cellInputRefs.current[nextKey]) {
        cellInputRefs.current[nextKey].focus();
      }
    } else {
      handleCheckTable();
    }
  };

  const gradedCount = results ? Object.keys(results).length : 0;
  const correctCount = results ? Object.values(results).filter(Boolean).length : 0;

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
    <div className="space-y-5 animate-fadeIn min-w-0">
      {/* Top Drill Mode & Random Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-xs space-y-3 min-w-0">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mr-1">
              Drill Mode:
            </span>
            {DRILL_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setDrillMode(m.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  drillMode === m.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {focusedVerb && onClearFocusedVerb && (
              <button
                type="button"
                onClick={onClearFocusedVerb}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-bold cursor-pointer"
              >
                <span>Pinned: {focusedVerb.infinitive}</span>
                <X size={13} />
              </button>
            )}

            <div className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setRandomMode((prev) => !prev)}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                  randomMode
                    ? 'bg-violet-600 text-white shadow-2xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
                title="Toggle Random vs Sequential order"
              >
                <Shuffle size={12} />
                <span>{randomMode ? 'Random' : 'In Order'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleStepVerb(-1)}
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900 transition-colors cursor-pointer"
                title="Previous Verb"
              >
                <ChevronLeft size={15} />
              </button>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-1.5 tabular-nums">
                {deckIndex + 1} / {orderedDeck.length}
              </span>
              <button
                type="button"
                onClick={() => handleStepVerb(1)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-xs font-bold shadow-2xs transition-colors cursor-pointer"
                title="Next Verb"
              >
                <span>Next Verb</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Fill in the conjugation cells for <strong>ich, du, er/sie/es, wir, ihr, sie/Sie</strong>. Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-bold">Enter</kbd> to jump to the next cell.
          </span>
          <div className="shrink-0">
            <GermanKeyboard onInsertChar={handleInsertChar} />
          </div>
        </div>
      </div>

      {/* Main Conjugation Drill Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {currentVerb.topic}
              </span>
              <span className={`text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${getTypeBadgeClass(currentVerb.type)}`}>
                {currentVerb.type}
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                Stem: {currentVerb.stem}{currentVerb.separablePrefix ? ` (${currentVerb.separablePrefix})` : ''}
              </span>
              {currentVerb.features && (
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 inline-flex items-center gap-1">
                  <Tag size={11} />
                  {currentVerb.features}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {currentVerb.infinitive}
              </h2>
              <span className="text-sm sm:text-base font-medium text-slate-500 dark:text-slate-400">
                — {currentVerb.english}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                showHint
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-amber-50'
              }`}
            >
              <HelpCircle size={15} />
              <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
            </button>

            <button
              type="button"
              onClick={() => speakGerman(currentVerb.infinitive)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-600 dark:text-indigo-300 text-xs font-bold transition-colors cursor-pointer"
            >
              <Volume2 size={15} />
              <span>Listen</span>
            </button>
          </div>
        </div>

        {showHint && (
          <div className="mt-4 p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200 flex flex-wrap items-center gap-3">
            <span>
              Partizip II: <strong>{currentVerb.partizip2}</strong>
            </span>
            <span>•</span>
            <span>
              Perfekt Auxiliary: <strong>{currentVerb.auxiliary}</strong>
            </span>
            {currentVerb.isSeparable && (
              <>
                <span>•</span>
                <span>
                  Separable prefix <strong>{currentVerb.separablePrefix}</strong> moves to the end in Präsens & Präteritum
                </span>
              </>
            )}
            {currentVerb.isReflexive && (
              <>
                <span>•</span>
                <span>Reflexive pronouns: mich, dich, sich, uns, euch, sich</span>
              </>
            )}
          </div>
        )}

        {/* Score Strip */}
        {gradedCount > 0 && (
          <div className={`mt-4 px-4 py-2.5 rounded-2xl border flex items-center justify-between text-xs font-bold ${
            correctCount === orderedBlankKeys.length && gradedCount === orderedBlankKeys.length
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
              : 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300'
          }`}>
            <span className="inline-flex items-center gap-1.5">
              {correctCount === orderedBlankKeys.length ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
              Table Score: {correctCount} / {orderedBlankKeys.length} cells correct ({Math.round((correctCount / orderedBlankKeys.length) * 100)}%)
            </span>
            {correctCount === orderedBlankKeys.length && (
              <button
                type="button"
                onClick={() => handleStepVerb(1)}
                className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
              >
                Next Verb →
              </button>
            )}
          </div>
        )}

        {/* 6x3 Fill-in-the-Blanks Grid */}
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[660px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-2.5 px-3 w-32">Pronoun</th>
                <th className="py-2.5 px-3 text-sky-600 dark:text-sky-400">Präsens (Present)</th>
                <th className="py-2.5 px-3 text-amber-600 dark:text-amber-400">Präteritum (Past)</th>
                <th className="py-2.5 px-3 text-emerald-600 dark:text-emerald-400">Perfekt (Present Perfect)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
              {PRONOUNS.map((pronoun) => (
                <tr key={pronoun} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                  <td className="py-3 px-3 font-bold text-slate-600 dark:text-slate-300 text-xs align-top pt-4">
                    {PRONOUN_LABELS[pronoun]}
                  </td>

                  {TENSES.map((tense) => {
                    const key = `${tense}_${pronoun}`;
                    const expected = currentVerb[tense]?.[pronoun] || '—';
                    const isBlank = blankCellKeys.has(key);

                    if (!isBlank) {
                      return (
                        <td key={tense} className="py-3 px-3 font-medium text-slate-500 dark:text-slate-400 align-top pt-4">
                          {expected}
                        </td>
                      );
                    }

                    const status = results ? results[key] : undefined;
                    return (
                      <td key={tense} className="py-2.5 px-2.5 align-top">
                        <input
                          ref={(el) => {
                            cellInputRefs.current[key] = el;
                          }}
                          type="text"
                          value={inputs[key] || ''}
                          onFocus={() => {
                            activeCellRef.current = key;
                          }}
                          onChange={(e) => handleCellChange(key, e.target.value)}
                          onKeyDown={(e) => handleCellKeyDown(e, key)}
                          placeholder={`${pronoun.split('/')[0]} ...`}
                          aria-label={`${currentVerb.infinitive} ${tense} ${pronoun}`}
                          className={`w-full px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition-all focus:outline-hidden focus:ring-2 ${
                            status === true
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-700 dark:text-emerald-300 focus:ring-emerald-500/20'
                              : status === false
                              ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-700 dark:text-rose-300 focus:ring-rose-500/20'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:border-indigo-500 focus:ring-indigo-500/20'
                          }`}
                        />
                        {status === false && (
                          <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 mt-1 px-1">
                            {expected}
                          </p>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRevealAnswers}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
            >
              <Eye size={14} />
              <span>Show Answers</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Clear</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCheckTable}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer"
            >
              <ClipboardCheck size={16} />
              <span>Check Table</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
