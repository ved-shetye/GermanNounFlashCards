import React, { useState, useEffect } from 'react';
import {
  Volume2,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Sparkles,
  Eye,
  EyeOff,
  Trophy,
  GripVertical,
  ClipboardCheck,
  X
} from 'lucide-react';
import { speakGerman } from '../utils/speech';
import { sounds } from '../utils/soundEffects';

const PAIR_COUNT_OPTIONS = [5, 6, 8, 10];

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

function buildRoundPairs(vocabList, pairCount) {
  if (!vocabList || vocabList.length === 0) {
    return { leftItems: [], rightItems: [] };
  }

  const pool = shuffleArray(vocabList);
  const chosen = [];
  const seenWords = new Set();
  const seenEnglish = new Set();

  for (const item of pool) {
    const wKey = item.word.trim().toLowerCase();
    const eKey = item.english.trim().toLowerCase();
    if (seenWords.has(wKey) || seenEnglish.has(eKey)) continue;
    seenWords.add(wKey);
    seenEnglish.add(eKey);
    chosen.push(item);
    if (chosen.length >= pairCount) break;
  }

  return {
    leftItems: chosen,
    rightItems: shuffleArray(chosen)
  };
}

export default function NounMatchView({
  vocabList,
  onCorrectAnswer,
  onIncorrectAnswer
}) {
  const [pairCount, setPairCount] = useState(6);
  const [showArticles, setShowArticles] = useState(true);
  const [roundPairs, setRoundPairs] = useState(() => buildRoundPairs(vocabList, 6));

  // assignments: { [leftItemId]: rightItemId }
  const [assignments, setAssignments] = useState({});
  const [draggedRightId, setDraggedRightId] = useState(null);
  const [dragOverLeftId, setDragOverLeftId] = useState(null);
  const [selectedBankId, setSelectedBankId] = useState(null); // click-to-place helper for touch/accessibility
  const [results, setResults] = useState(null); // { [leftItemId]: boolean } | null

  const { leftItems, rightItems } = roundPairs;

  const resetRoundState = (nextPairs) => {
    setRoundPairs(nextPairs);
    setAssignments({});
    setDraggedRightId(null);
    setDragOverLeftId(null);
    setSelectedBankId(null);
    setResults(null);
  };

  useEffect(() => {
    resetRoundState(buildRoundPairs(vocabList, pairCount));
  }, [vocabList, pairCount]);

  const startNewRound = () => {
    resetRoundState(buildRoundPairs(vocabList, pairCount));
  };

  const handleClearPlacements = () => {
    setAssignments({});
    setSelectedBankId(null);
    setResults(null);
  };

  const assignRightToLeft = (targetLeftId, rightId) => {
    if (!rightId || results) return;

    setAssignments((prev) => {
      const next = { ...prev };
      // Find if this rightId was previously placed in another slot
      const prevLeftId = Object.keys(next).find((k) => next[k] === rightId);
      const displacedRightId = next[targetLeftId];

      if (prevLeftId && prevLeftId !== targetLeftId) {
        if (displacedRightId) {
          // Swap slots cleanly
          next[prevLeftId] = displacedRightId;
        } else {
          delete next[prevLeftId];
        }
      }

      next[targetLeftId] = rightId;
      return next;
    });

    setSelectedBankId(null);
    setDraggedRightId(null);
    setDragOverLeftId(null);
  };

  const removeAssignment = (leftId) => {
    if (results) return;
    setAssignments((prev) => {
      const next = { ...prev };
      delete next[leftId];
      return next;
    });
  };

  const handleCheckAnswers = () => {
    if (leftItems.length === 0) return;
    const nextResults = {};
    let correct = 0;

    for (const item of leftItems) {
      const placedId = assignments[item.id];
      const isOk = placedId === item.id;
      nextResults[item.id] = isOk;
      if (isOk) {
        correct++;
        if (onCorrectAnswer) onCorrectAnswer(item);
      } else {
        if (onIncorrectAnswer) onIncorrectAnswer(item);
      }
    }

    setResults(nextResults);

    if (correct === leftItems.length) {
      sounds.playCorrect();
      sounds.triggerConfetti();
    } else {
      sounds.playIncorrect();
    }
  };

  if (!vocabList || vocabList.length === 0) {
    return (
      <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          No nouns found for this selection.
        </p>
      </div>
    );
  }

  const placedRightIds = new Set(Object.values(assignments));
  const availableBankItems = rightItems.filter((it) => !placedRightIds.has(it.id));
  const placedCount = Object.keys(assignments).length;
  const rightItemById = new Map(rightItems.map((it) => [it.id, it]));

  const correctCount = results ? Object.values(results).filter(Boolean).length : 0;
  const allCorrect = Boolean(results) && correctCount === leftItems.length;

  return (
    <div className="max-w-5xl mx-auto space-y-5 animate-fadeIn">
      {/* Top Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-2">
              Pairs:
            </span>
            {PAIR_COUNT_OPTIONS.map((cnt) => (
              <button
                key={cnt}
                type="button"
                onClick={() => setPairCount(cnt)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  pairCount === cnt
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cnt}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowArticles((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              showArticles
                ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                : 'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300'
            }`}
            title="Show or hide der/die/das articles"
          >
            {showArticles ? <Eye size={13} /> : <EyeOff size={13} />}
            <span>{showArticles ? 'Articles: Shown' : 'Articles: Hidden'}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mr-1">
            Placed: <span className="text-indigo-600 dark:text-indigo-400">{placedCount}/{leftItems.length}</span>
          </span>

          <button
            type="button"
            onClick={handleClearPlacements}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
          >
            Clear
          </button>

          <button
            type="button"
            onClick={startNewRound}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>New Round</span>
          </button>
        </div>
      </div>

      {/* Results Score Banner */}
      {results && (
        <div
          className={`p-4 sm:p-5 rounded-3xl border flex flex-wrap items-center justify-between gap-4 ${
            allCorrect
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800'
              : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-2xl text-white flex items-center justify-center shrink-0 ${
                allCorrect ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
            >
              <Trophy size={20} />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                {allCorrect
                  ? `Ausgezeichnet! All ${leftItems.length} pairs matched correctly!`
                  : `Score: ${correctCount} / ${leftItems.length} correct (${Math.round((correctCount / leftItems.length) * 100)}%)`}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {allCorrect
                  ? 'Great job! Start a new round below.'
                  : 'Review the corrections shown below, then try another round!'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={startNewRound}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
          >
            <Sparkles size={15} />
            <span>Next Round</span>
          </button>
        </div>
      )}

      {/* Drag & Drop Board */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-6 shadow-md space-y-5">
        <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
          <strong>Drag & drop</strong> each English meaning from the right into the matching German noun slot on the left (or tap a tile then tap a slot), then click <strong>Check Answers</strong>.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: German Nouns + Drop Zones */}
          <div className="lg:col-span-8 space-y-2.5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
              German Nouns & Drop Slots
            </h4>

            {leftItems.map((item, idx) => {
              const placedId = assignments[item.id];
              const placedItem = placedId ? rightItemById.get(placedId) : null;
              const isOver = dragOverLeftId === item.id;
              const rowStatus = results ? results[item.id] : null;

              return (
                <div
                  key={item.id}
                  className={`p-3 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                    rowStatus === true
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/25 border-emerald-400 dark:border-emerald-700'
                      : rowStatus === false
                      ? 'bg-rose-50/60 dark:bg-rose-950/25 border-rose-400 dark:border-rose-700'
                      : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/80'
                  }`}
                >
                  {/* German Noun Info */}
                  <div className="flex items-center gap-2 min-w-0 sm:w-1/2">
                    <span className="w-5 h-5 rounded-md bg-slate-200/80 dark:bg-slate-700 text-[11px] font-extrabold text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>

                    {showArticles && item.article && (
                      <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-lg border shrink-0 ${getArticleBadgeClass(item.article)}`}>
                        {item.article}
                      </span>
                    )}

                    <span className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                      {item.word}
                    </span>

                    <button
                      type="button"
                      onClick={() => speakGerman(item.fullGerman || `${item.article} ${item.word}`)}
                      className="p-1 rounded-lg text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-950 cursor-pointer shrink-0 ml-auto sm:ml-1"
                      title="Listen"
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>

                  {/* Drop Zone */}
                  <div className="sm:w-1/2 flex flex-col gap-1">
                    <div
                      onDragOver={(e) => {
                        if (results) return;
                        e.preventDefault();
                        setDragOverLeftId(item.id);
                      }}
                      onDragLeave={() => {
                        if (dragOverLeftId === item.id) setDragOverLeftId(null);
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (results) return;
                        const transferredId = e.dataTransfer.getData('text/plain') || draggedRightId;
                        assignRightToLeft(item.id, transferredId);
                      }}
                      onClick={() => {
                        if (results) return;
                        if (selectedBankId) {
                          assignRightToLeft(item.id, selectedBankId);
                        }
                      }}
                      className={`min-h-[44px] px-3 py-2 rounded-xl border-2 border-dashed flex items-center justify-between gap-2 transition-all ${
                        rowStatus === true
                          ? 'border-solid border-emerald-500 bg-emerald-100/70 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200'
                          : rowStatus === false
                          ? 'border-solid border-rose-500 bg-rose-100/70 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200'
                          : isOver
                          ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 scale-[1.01]'
                          : placedItem
                          ? 'border-solid border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-900 shadow-2xs'
                          : selectedBankId
                          ? 'border-indigo-400 bg-indigo-50/40 dark:bg-indigo-950/30 cursor-pointer'
                          : 'border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-900/50'
                      }`}
                    >
                      {placedItem ? (
                        <div
                          draggable={!results}
                          onDragStart={(e) => {
                            if (results) return;
                            e.dataTransfer.setData('text/plain', placedItem.id);
                            setDraggedRightId(placedItem.id);
                          }}
                          onDragEnd={() => {
                            setDraggedRightId(null);
                            setDragOverLeftId(null);
                          }}
                          className={`flex items-center justify-between gap-2 w-full ${
                            results ? '' : 'cursor-grab active:cursor-grabbing'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            {!results && <GripVertical size={14} className="text-slate-400 shrink-0" />}
                            <span className="text-xs sm:text-sm font-bold truncate">
                              {placedItem.english}
                            </span>
                          </div>

                          {!results ? (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeAssignment(item.id);
                              }}
                              className="p-0.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950 cursor-pointer shrink-0"
                              title="Remove back to list"
                            >
                              <X size={14} />
                            </button>
                          ) : rowStatus ? (
                            <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                          ) : (
                            <XCircle size={16} className="text-rose-600 dark:text-rose-400 shrink-0" />
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400 italic mx-auto">
                          {selectedBankId ? 'Tap here to place' : 'Drop meaning here'}
                        </span>
                      )}
                    </div>

                    {rowStatus === false && (
                      <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 px-1">
                        Correct: {item.english}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Draggable English Meanings Bank */}
          <div
            onDragOver={(e) => {
              if (results) return;
              e.preventDefault();
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (results) return;
              const transferredId = e.dataTransfer.getData('text/plain') || draggedRightId;
              const sourceLeft = Object.keys(assignments).find((k) => assignments[k] === transferredId);
              if (sourceLeft) removeAssignment(sourceLeft);
              setDraggedRightId(null);
              setDragOverLeftId(null);
            }}
            className="lg:col-span-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl p-3.5 space-y-2.5 min-h-[200px]"
          >
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1">
              English Meanings ({availableBankItems.length} left)
            </h4>

            {availableBankItems.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-400 font-medium">
                {results
                  ? 'Round checked!'
                  : 'All meanings placed! Click "Check Answers" below.'}
              </div>
            ) : (
              availableBankItems.map((item) => {
                const isSelected = selectedBankId === item.id;
                const isDragging = draggedRightId === item.id;

                return (
                  <div
                    key={item.id}
                    draggable={!results}
                    onDragStart={(e) => {
                      if (results) return;
                      e.dataTransfer.setData('text/plain', item.id);
                      setDraggedRightId(item.id);
                    }}
                    onDragEnd={() => {
                      setDraggedRightId(null);
                      setDragOverLeftId(null);
                    }}
                    onClick={() => {
                      if (results) return;
                      setSelectedBankId((prev) => (prev === item.id ? null : item.id));
                    }}
                    className={`px-3.5 py-2.5 rounded-xl border flex items-center gap-2 transition-all select-none ${
                      results
                        ? 'opacity-60 cursor-default bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                        : isDragging
                        ? 'opacity-50 scale-98 border-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 cursor-grabbing'
                        : isSelected
                        ? 'bg-indigo-50 dark:bg-indigo-950/70 border-indigo-500 ring-2 ring-indigo-500/30 shadow-xs cursor-pointer'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-indigo-400 shadow-2xs cursor-grab active:cursor-grabbing'
                    }`}
                  >
                    <GripVertical size={15} className="text-slate-400 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
                      {item.english}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Bottom Check Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {placedCount < leftItems.length
              ? `${leftItems.length - placedCount} slot${leftItems.length - placedCount === 1 ? '' : 's'} still empty — you can still check anytime.`
              : 'All slots filled! Ready to check.'}
          </span>

          <button
            type="button"
            disabled={Boolean(results)}
            onClick={handleCheckAnswers}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold shadow-md transition-all cursor-pointer"
          >
            <ClipboardCheck size={18} />
            <span>Check Answers</span>
          </button>
        </div>
      </div>
    </div>
  );
}
