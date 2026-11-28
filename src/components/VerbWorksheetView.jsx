import React, { useState, useEffect, useRef } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  Volume2,
  HelpCircle,
  Eye,
  Check,
  X,
  ClipboardCheck,
  ChevronLeft,
  ChevronRight,
  Layers
} from 'lucide-react';
import GermanKeyboard from './GermanKeyboard';
import { generateWorksheetItems } from '../data/verbWorksheetData';
import { speakGerman } from '../utils/speech';
import { sounds } from '../utils/soundEffects';

const TENSE_OPTIONS = [
  { id: 'MIXED', label: 'All Tenses (Mixed)' },
  { id: 'praesens', label: 'Präsens' },
  { id: 'praeteritum', label: 'Präteritum' },
  { id: 'perfekt', label: 'Perfekt' }
];

const COUNT_OPTIONS = [5, 10, 15, 20, 30, 50, 'ALL'];
const PAGE_SIZE = 25;

const TENSE_META = {
  praesens: {
    label: 'Präsens',
    badgeClass: 'bg-sky-100 text-sky-700 border-sky-200 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800'
  },
  praeteritum: {
    label: 'Präteritum',
    badgeClass: 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800'
  },
  perfekt: {
    label: 'Perfekt',
    badgeClass: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800'
  }
};

function isBlankMatch(userValue, expected, altList) {
  const cleanUser = (userValue || '').trim().replace(/\s+/g, ' ').toLowerCase();
  if (!cleanUser) return false;
  if (altList && altList.length > 0) {
    return altList.some((opt) => opt.toLowerCase() === cleanUser);
  }
  return cleanUser === expected.toLowerCase();
}

function buildHintText(item) {
  const { verb, tense, pronounKey } = item;
  const parts = [`Pronoun: ${pronounKey}`];

  if (tense === 'perfekt') {
    parts.push(`Auxiliary: ${verb.auxiliary}`);
    if (verb.isSeparable) {
      parts.push(`Separable prefix "${verb.separablePrefix}" keeps ge- in the middle`);
    } else if (verb.isInseparable) {
      parts.push('Inseparable verb (no ge- in Partizip II)');
    }
  } else {
    parts.push(`Stem: ${verb.stem}`);
    if (verb.isSeparable) {
      parts.push(`Separable prefix "${verb.separablePrefix}" moves to the end`);
    }
    if (verb.isReflexive) {
      parts.push('Reflexive verb');
    }
  }

  return parts.join(' • ');
}

export default function VerbWorksheetView({
  verbs,
  totalVerbsCount,
  isFiltered,
  onUseCombinedAll,
  focusedVerb,
  onClearFocusedVerb,
  onCorrectAnswer,
  onIncorrectAnswer
}) {
  const [selectedTense, setSelectedTense] = useState('MIXED');
  const [questionCount, setQuestionCount] = useState(10);
  const [items, setItems] = useState([]);
  const [userAnswers, setUserAnswers] = useState({}); // { [itemId]: string[] }
  const [rowResults, setRowResults] = useState({}); // { [itemId]: { checked, isCorrect, blankStatuses: boolean[] } }
  const [openHints, setOpenHints] = useState({});
  const [sheetSubmitted, setSheetSubmitted] = useState(false);
  const [page, setPage] = useState(0);

  const activeInputMeta = useRef({ itemId: null, blankIndex: 0 });
  const inputRefs = useRef({});

  const createNewSheet = (sourceVerbs = focusedVerb ? [focusedVerb] : verbs, countOverride) => {
    const targetCount = focusedVerb ? 'ALL' : (countOverride || questionCount);
    const nextItems = generateWorksheetItems({
      verbs: sourceVerbs,
      tense: focusedVerb ? 'MIXED' : selectedTense,
      count: targetCount
    });
    setItems(nextItems);
    setUserAnswers({});
    setRowResults({});
    setOpenHints({});
    setSheetSubmitted(false);
    setPage(0);
  };

  useEffect(() => {
    const source = focusedVerb ? [focusedVerb] : verbs;
    const count = focusedVerb ? 'ALL' : questionCount;
    const nextItems = generateWorksheetItems({
      verbs: source,
      tense: focusedVerb ? 'MIXED' : selectedTense,
      count
    });
    setItems(nextItems);
    setUserAnswers({});
    setRowResults({});
    setOpenHints({});
    setSheetSubmitted(false);
    setPage(0);
  }, [verbs, focusedVerb, selectedTense, questionCount]);

  const handleAnswerChange = (itemId, blankIndex, totalBlanks, value) => {
    setUserAnswers((prev) => {
      const existing = prev[itemId] ? [...prev[itemId]] : Array(totalBlanks).fill('');
      existing[blankIndex] = value;
      return { ...prev, [itemId]: existing };
    });

    // Clear previous check state for this row when user edits it
    if (rowResults[itemId]) {
      setRowResults((prev) => {
        const next = { ...prev };
        delete next[itemId];
        return next;
      });
      setSheetSubmitted(false);
    }
  };

  const handleInsertChar = (char) => {
    const { itemId, blankIndex } = activeInputMeta.current;
    const targetItem = items.find((it) => it.id === itemId) || items[0];
    if (!targetItem) return;

    const idx = itemId ? blankIndex : 0;
    const currentArr = userAnswers[targetItem.id] || Array(targetItem.answers.length).fill('');
    const updatedVal = (currentArr[idx] || '') + char;
    handleAnswerChange(targetItem.id, idx, targetItem.answers.length, updatedVal);

    const refKey = `${targetItem.id}_${idx}`;
    if (inputRefs.current[refKey]) {
      inputRefs.current[refKey].focus();
    }
  };

  const evaluateItem = (item) => {
    const entered = userAnswers[item.id] || Array(item.answers.length).fill('');
    const blankStatuses = item.answers.map((expected, idx) => {
      const altList = item.altAnswers ? item.altAnswers[idx] : null;
      return isBlankMatch(entered[idx], expected, altList);
    });
    const isCorrect = blankStatuses.every(Boolean);
    return { checked: true, isCorrect, blankStatuses };
  };

  const handleCheckRow = (item) => {
    const res = evaluateItem(item);
    setRowResults((prev) => ({ ...prev, [item.id]: res }));
    if (res.isCorrect) {
      sounds.playCorrect();
      if (onCorrectAnswer) onCorrectAnswer(item.verb);
    } else {
      sounds.playIncorrect();
      if (onIncorrectAnswer) onIncorrectAnswer(item.verb);
    }
  };

  const handleCheckWorksheet = () => {
    if (items.length === 0) return;
    const nextResults = {};
    let correctCount = 0;

    for (const item of items) {
      const res = evaluateItem(item);
      nextResults[item.id] = res;
      if (res.isCorrect) {
        correctCount++;
      }
    }

    setRowResults(nextResults);
    setSheetSubmitted(true);

    if (correctCount === items.length) {
      sounds.playCorrect();
      sounds.triggerConfetti();
      if (onCorrectAnswer) onCorrectAnswer(items[0].verb);
    } else if (correctCount > 0) {
      sounds.playCorrect();
    } else {
      sounds.playIncorrect();
    }
  };

  const handleRevealAnswers = () => {
    const revealedAnswers = {};
    const revealedResults = {};
    for (const item of items) {
      revealedAnswers[item.id] = [...item.answers];
      revealedResults[item.id] = {
        checked: true,
        isCorrect: true,
        blankStatuses: item.answers.map(() => true)
      };
    }
    setUserAnswers(revealedAnswers);
    setRowResults(revealedResults);
    setSheetSubmitted(true);
  };

  const handleRetryMissed = () => {
    const missedItems = items.filter((item) => rowResults[item.id] && !rowResults[item.id].isCorrect);
    if (missedItems.length === 0) return;
    setItems(missedItems);
    setUserAnswers({});
    setRowResults({});
    setOpenHints({});
    setSheetSubmitted(false);
    setPage(0);
  };

  const handleInputKeyDown = (e, item, blankIdx) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    if (blankIdx + 1 < item.answers.length) {
      const nextKey = `${item.id}_${blankIdx + 1}`;
      if (inputRefs.current[nextKey]) {
        inputRefs.current[nextKey].focus();
      }
    } else {
      handleCheckRow(item);
    }
  };

  const checkedCount = Object.keys(rowResults).length;
  const correctCount = Object.values(rowResults).filter((r) => r.isCorrect).length;
  const missedCount = Object.values(rowResults).filter((r) => !r.isCorrect).length;
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const pageItems = items.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);

  if (!verbs || verbs.length === 0) {
    return (
      <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          No verbs match your current filter. Adjust your topic or search to generate a worksheet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Worksheet Controls Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Tense Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mr-1">
              Tense:
            </span>
            {TENSE_OPTIONS.map((t) => (
              <button
                key={t.id}
                type="button"
                disabled={Boolean(focusedVerb)}
                onClick={() => setSelectedTense(t.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  (focusedVerb ? 'MIXED' : selectedTense) === t.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Count & Regenerate */}
          <div className="flex flex-wrap items-center gap-2">
            {!focusedVerb && (
              <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-2">
                  Questions:
                </span>
                {COUNT_OPTIONS.map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      questionCount === cnt
                        ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {cnt === 'ALL' ? 'All' : cnt}
                  </button>
                ))}
              </div>
            )}

            {isFiltered && onUseCombinedAll && !focusedVerb && (
              <button
                type="button"
                onClick={onUseCombinedAll}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-violet-50 dark:bg-violet-950/50 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 hover:bg-violet-100 text-xs font-bold transition-colors cursor-pointer"
                title="Switch to combined pool of all regular + irregular verbs"
              >
                <Layers size={14} />
                <span>Combined All ({totalVerbsCount})</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => createNewSheet()}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>New Worksheet</span>
            </button>
          </div>
        </div>

        {/* Focused Verb Banner + Sticky German Keyboard */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 flex-wrap">
            {focusedVerb ? (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                <Sparkles size={13} />
                <span>Practicing 3 tenses of: {focusedVerb.infinitive}</span>
                <button
                  type="button"
                  onClick={onClearFocusedVerb}
                  className="p-0.5 rounded hover:bg-indigo-200/60 dark:hover:bg-indigo-800 cursor-pointer"
                  title="Practice all filtered verbs"
                >
                  <X size={13} />
                </button>
              </div>
            ) : (
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Pool: <strong className="text-slate-700 dark:text-slate-200">{verbs.length} verbs</strong> ({isFiltered ? 'filtered' : 'combined regular + irregular'}) • Showing <strong className="text-slate-700 dark:text-slate-200">{items.length}</strong> questions.
              </span>
            )}
          </div>

          <div className="shrink-0">
            <GermanKeyboard onInsertChar={handleInsertChar} />
          </div>
        </div>
      </div>

      {/* Score Summary Banner (when checked) */}
      {(sheetSubmitted || checkedCount > 0) && (
        <div className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${
          checkedCount === items.length && correctCount === items.length
            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
            : 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200'
        }`}>
          <div className="flex items-center gap-2.5 text-sm font-bold">
            <ClipboardCheck size={20} />
            <span>
              Worksheet Score: {correctCount} / {items.length} correct
              {checkedCount > 0 && ` (${Math.round((correctCount / items.length) * 100)}%)`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {missedCount > 0 && (
              <button
                type="button"
                onClick={handleRetryMissed}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>Retry Missed ({missedCount})</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Pagination Top Bar when large combined worksheet */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-2.5 text-xs">
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            Showing questions {safePage * PAGE_SIZE + 1}–{Math.min((safePage + 1) * PAGE_SIZE, items.length)} of {items.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="font-bold px-2 tabular-nums">
              Page {safePage + 1} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages - 1}
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Worksheet Sheet Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-md divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
        {pageItems.map((item, idx) => {
          const globalIdx = safePage * PAGE_SIZE + idx;
          const result = rowResults[item.id];
          const tenseInfo = TENSE_META[item.tense];
          const currentVals = userAnswers[item.id] || Array(item.answers.length).fill('');
          const hintOpen = Boolean(openHints[item.id]);
          let blankCounter = 0;

          return (
            <div
              key={item.id}
              className={`p-4 sm:p-5 transition-colors ${
                result
                  ? result.isCorrect
                    ? 'bg-emerald-50/40 dark:bg-emerald-950/15'
                    : 'bg-rose-50/40 dark:bg-rose-950/15'
                  : 'hover:bg-slate-50/60 dark:hover:bg-slate-800/20'
              }`}
            >
              {/* Top Meta Line: Number, Tense, Verb Infinitive & Stem */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-extrabold flex items-center justify-center">
                    {globalIdx + 1}
                  </span>

                  <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${tenseInfo.badgeClass}`}>
                    {tenseInfo.label}
                  </span>

                  <span className="text-xs font-extrabold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
                    {item.verb.infinitive}
                  </span>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                    item.verb.type === 'regular'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800'
                      : item.verb.type === 'modal'
                      ? 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-800'
                      : 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800'
                  }`}>
                    {item.verb.type}
                  </span>

                  <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 px-2 py-0.5 rounded-lg border border-indigo-200/80 dark:border-indigo-800/80">
                    Stem: {item.verb.stem}{item.verb.separablePrefix ? ` (${item.verb.separablePrefix})` : ''}
                  </span>

                  <span className="text-xs text-slate-500 dark:text-slate-400 italic">
                    ({item.verb.english})
                  </span>
                </div>

                {/* Row Quick Actions */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setOpenHints((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                    className={`p-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                      hintOpen
                        ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                        : 'text-slate-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/50'
                    }`}
                    title="Show grammar hint"
                  >
                    <HelpCircle size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => speakGerman(item.fullSentence)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-colors cursor-pointer"
                    title="Listen to full German sentence"
                  >
                    <Volume2 size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCheckRow(item)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-950 text-slate-700 dark:text-slate-300 hover:text-indigo-700 dark:hover:text-indigo-300 text-[11px] font-bold transition-colors cursor-pointer"
                    title="Check this sentence"
                  >
                    <Check size={13} />
                    <span>Check</span>
                  </button>
                </div>
              </div>

              {/* Sentence with Inline Inputs */}
              <div className="text-base sm:text-lg font-medium text-slate-800 dark:text-slate-100 leading-relaxed flex flex-wrap items-center gap-y-2">
                {item.segments.map((seg, sIdx) => {
                  if (seg !== null) {
                    return (
                      <span key={sIdx} className="whitespace-pre-wrap">
                        {seg}
                      </span>
                    );
                  }

                  const bIdx = blankCounter;
                  blankCounter += 1;
                  const val = currentVals[bIdx] || '';
                  const expected = item.answers[bIdx];
                  const altList = item.altAnswers ? item.altAnswers[bIdx] : null;
                  const status = result ? result.blankStatuses[bIdx] : null;
                  const widthCh = Math.max(expected.length + 3, 9);

                  return (
                    <span key={sIdx} className="inline-flex flex-col items-center mx-1 align-middle">
                      <input
                        ref={(el) => {
                          inputRefs.current[`${item.id}_${bIdx}`] = el;
                        }}
                        type="text"
                        value={val}
                        onFocus={() => {
                          activeInputMeta.current = { itemId: item.id, blankIndex: bIdx };
                        }}
                        onChange={(e) => handleAnswerChange(item.id, bIdx, item.answers.length, e.target.value)}
                        onKeyDown={(e) => handleInputKeyDown(e, item, bIdx)}
                        placeholder={bIdx === 0 && item.tense === 'perfekt' ? 'aux' : '______'}
                        style={{ width: `${widthCh}ch` }}
                        aria-label={`${item.verb.infinitive} blank ${bIdx + 1}`}
                        className={`px-2.5 py-1 text-center text-sm sm:text-base font-bold rounded-xl border transition-all focus:outline-hidden focus:ring-2 ${
                          status === true
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-700 dark:text-emerald-300 focus:ring-emerald-500/20'
                            : status === false
                            ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-700 dark:text-rose-300 focus:ring-rose-500/20'
                            : 'bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:border-indigo-500 focus:ring-indigo-500/20'
                        }`}
                      />
                      {status === false && (
                        <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                          {altList ? altList.join(' / ') : expected}
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>

              {/* Optional Hint Strip */}
              {hintOpen && (
                <div className="mt-2.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-300 font-medium">
                  {buildHintText(item)}
                </div>
              )}

              {/* Row Feedback Line */}
              {result && (
                <div className="mt-2.5 flex items-center gap-2 text-xs">
                  {result.isCorrect ? (
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 size={14} />
                      <span>Richtig!</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-rose-600 dark:text-rose-400">
                      <XCircle size={14} className="shrink-0" />
                      <span>
                        Correct sentence:{' '}
                        <strong className="text-slate-900 dark:text-white">{item.fullSentence}</strong>
                      </span>
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Pagination Bar when large combined worksheet */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-2.5 text-xs">
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            Page {safePage + 1} of {totalPages}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold cursor-pointer disabled:cursor-not-allowed"
            >
              Prev Page
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages - 1}
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold cursor-pointer disabled:cursor-not-allowed"
            >
              Next Page
            </button>
          </div>
        </div>
      )}

      {/* Bottom Worksheet Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRevealAnswers}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
          >
            <Eye size={15} />
            <span>Show Answers</span>
          </button>

          {missedCount > 0 && (
            <button
              type="button"
              onClick={handleRetryMissed}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <RotateCcw size={15} />
              <span>Retry Missed ({missedCount})</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleCheckWorksheet}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md transition-all active:scale-98 cursor-pointer"
        >
          <ClipboardCheck size={18} />
          <span>Check Worksheet</span>
        </button>
      </div>
    </div>
  );
}
