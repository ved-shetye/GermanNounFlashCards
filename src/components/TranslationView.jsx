import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Volume2,
  VolumeX,
  RefreshCw,
  Eye,
  Clock,
  ArrowRightLeft,
  CheckCircle2,
  XCircle,
  Sparkles,
  Keyboard,
  Layers
} from 'lucide-react';
import {
  TRANSLATION_SENTENCES,
  TRANSLATION_TOPICS,
  TRANSLATION_LEVELS
} from '../data/translationSentences';
import { speakGerman, evaluateSpokenGerman } from '../utils/speech';
import { sounds } from '../utils/soundEffects';
import GermanKeyboard from './GermanKeyboard';

const FLAP_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=?';
const CARD_COUNT_OPTIONS = [1, 2, 3, 4, 5];
const TIMER_OPTIONS = [0, 15, 30, 60];

function shuffleArray(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Split-flap / Solari board text scramble animation.
 * Scrambles characters rapidly and resolves left-to-right into target text.
 */
function SplitFlapText({ text, triggerKey, durationMs = 500, className = '' }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!text) {
      setDisplay('');
      return;
    }

    const totalFrames = Math.max(8, Math.round(durationMs / 36));
    let frame = 0;

    const timer = setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const lockedCount = Math.floor(progress * text.length);

      let nextStr = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (i < lockedCount || ch === ' ' || ch === '\n') {
          nextStr += ch;
        } else {
          nextStr += FLAP_CHARS[Math.floor(Math.random() * FLAP_CHARS.length)];
        }
      }
      setDisplay(nextStr);

      if (frame >= totalFrames) {
        clearInterval(timer);
        setDisplay(text);
      }
    }, 36);

    return () => clearInterval(timer);
  }, [text, triggerKey, durationMs]);

  return <span className={className}>{display}</span>;
}

export default function TranslationView({ onCorrectAnswer, onIncorrectAnswer }) {
  const [direction, setDirection] = useState('de-en'); // 'de-en' | 'en-de'
  const [selectedLevel, setSelectedLevel] = useState('ALL');
  const [selectedTopic, setSelectedTopic] = useState('ALL');
  const [practiceMode, setPracticeMode] = useState('flip'); // 'flip' | 'type'
  const [cardsPerBoard, setCardsPerBoard] = useState(1);
  const [timerSeconds, setTimerSeconds] = useState(0); // 0 = off
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [autoSpeak, setAutoSpeak] = useState(false);

  const [deck, setDeck] = useState(() => shuffleArray(TRANSLATION_SENTENCES));
  const [cursor, setCursor] = useState(0);
  const [boardTick, setBoardTick] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);

  const [revealedMap, setRevealedMap] = useState({}); // { [cardId]: number (triggerKey) }
  const [typedInputs, setTypedInputs] = useState({}); // { [cardId]: string }
  const [typeResults, setTypeResults] = useState({}); // { [cardId]: { passed, score } }
  const [timeLeft, setTimeLeft] = useState(0);

  const activeInputCardRef = useRef(null);
  const inputRefs = useRef({});
  const shuffleTimerRef = useRef(null);

  const levelCounts = useMemo(() => {
    const counts = { ALL: TRANSLATION_SENTENCES.length, A1: 0, A2: 0, B1: 0 };
    for (const s of TRANSLATION_SENTENCES) {
      if (counts[s.level] !== undefined) counts[s.level] += 1;
    }
    return counts;
  }, []);

  const filteredPool = useMemo(() => {
    return TRANSLATION_SENTENCES.filter((s) => {
      if (selectedLevel !== 'ALL' && s.level !== selectedLevel) return false;
      if (selectedTopic !== 'ALL' && s.topic !== selectedTopic) return false;
      return true;
    });
  }, [selectedLevel, selectedTopic]);

  useEffect(() => {
    setDeck(shuffleArray(filteredPool));
    setCursor(0);
    setRevealedMap({});
    setTypedInputs({});
    setTypeResults({});
    setBoardTick((t) => t + 1);
  }, [filteredPool]);

  const currentCards = useMemo(() => {
    if (deck.length === 0) return [];
    const slice = [];
    const count = Math.min(cardsPerBoard, deck.length);
    for (let i = 0; i < count; i++) {
      slice.push({
        item: deck[(cursor + i) % deck.length],
        deckPos: ((cursor + i) % deck.length) + 1
      });
    }
    return slice;
  }, [deck, cursor, cardsPerBoard]);

  // Timer countdown per board
  useEffect(() => {
    if (timerSeconds <= 0 || currentCards.length === 0) {
      setTimeLeft(0);
      return;
    }

    setTimeLeft(timerSeconds);
    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [timerSeconds, boardTick, currentCards.length]);

  // Cleanup shuffle timeout on unmount
  useEffect(() => {
    return () => {
      if (shuffleTimerRef.current) clearTimeout(shuffleTimerRef.current);
    };
  }, []);

  const handleFlipBoard = () => {
    if (deck.length === 0) return;

    if (sfxEnabled) {
      sounds.playFlipBoardSound();
    }

    setIsShuffling(true);
    setRevealedMap({});
    setTypedInputs({});
    setTypeResults({});

    const nextCursor = cursor + cardsPerBoard;
    if (nextCursor >= deck.length) {
      setDeck(shuffleArray(filteredPool));
      setCursor(0);
    } else {
      setCursor(nextCursor);
    }

    setBoardTick((t) => t + 1);

    if (shuffleTimerRef.current) clearTimeout(shuffleTimerRef.current);
    shuffleTimerRef.current = setTimeout(() => {
      setIsShuffling(false);
    }, 520);
  };

  const handleRevealTranslation = (item) => {
    if (revealedMap[item.id]) return;

    if (sfxEnabled) {
      sounds.playRevealTranslationSound();
    }

    setRevealedMap((prev) => ({
      ...prev,
      [item.id]: Date.now()
    }));

    if (autoSpeak) {
      speakGerman(item.de);
    }
  };

  const handleCheckTyped = (item) => {
    const val = (typedInputs[item.id] || '').trim();
    if (!val) return;

    const target = direction === 'de-en' ? item.en : item.de;
    const res = evaluateSpokenGerman([val], [target]);

    setTypeResults((prev) => ({
      ...prev,
      [item.id]: { passed: res.passed, score: res.score }
    }));

    if (!revealedMap[item.id]) {
      setRevealedMap((prev) => ({ ...prev, [item.id]: Date.now() }));
    }

    if (res.passed) {
      sounds.playCorrect();
      if (onCorrectAnswer) onCorrectAnswer();
    } else {
      sounds.playIncorrect();
      if (onIncorrectAnswer) onIncorrectAnswer();
    }
  };

  const handleInsertChar = (char) => {
    const cardId = activeInputCardRef.current || currentCards[0]?.item?.id;
    if (!cardId) return;
    setTypedInputs((prev) => ({ ...prev, [cardId]: (prev[cardId] || '') + char }));
    if (inputRefs.current[cardId]) {
      inputRefs.current[cardId].focus();
    }
  };

  const getLevelBadgeClass = (lvl) => {
    if (lvl === 'A1') return 'bg-sky-100 text-sky-700 border-sky-200 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800';
    if (lvl === 'A2') return 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800';
    return 'bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-950/70 dark:text-violet-300 dark:border-violet-800';
  };

  return (
    <div className="space-y-5 animate-fadeIn min-w-0">
      {/* Control Deck (Matches Website Light/Dark Theme) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 sm:p-4 shadow-xs space-y-3 min-w-0">
        {/* Row 1: Direction, CEFR Level, Topic */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Direction Toggle */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-[11px] sm:text-xs font-medium border border-slate-200 dark:border-slate-700 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => {
                setDirection('de-en');
                setRevealedMap({});
                setTypedInputs({});
                setTypeResults({});
              }}
              className={`flex-1 sm:flex-initial px-2.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
                direction === 'de-en'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              🇩🇪 German ➔ 🇬🇧 English
            </button>
            <ArrowRightLeft size={12} className="mx-1 text-slate-400 shrink-0" />
            <button
              type="button"
              onClick={() => {
                setDirection('en-de');
                setRevealedMap({});
                setTypedInputs({});
                setTypeResults({});
              }}
              className={`flex-1 sm:flex-initial px-2.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
                direction === 'en-de'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              🇬🇧 English ➔ 🇩🇪 German
            </button>
          </div>

          {/* Level Selector: ALL / A1 / A2 / B1 */}
          <div className="flex flex-wrap items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            {TRANSLATION_LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  selectedLevel === lvl
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{lvl}</span>
                <span className={`text-[10px] px-1.5 rounded-full ${
                  selectedLevel === lvl
                    ? 'bg-indigo-700 text-indigo-100'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}>
                  {levelCounts[lvl]}
                </span>
              </button>
            ))}
          </div>

          {/* Topic Select */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            <Layers size={14} className="text-indigo-500 shrink-0" />
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              aria-label="Filter by topic"
              className="w-full sm:w-auto px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/40 cursor-pointer"
            >
              <option value="ALL">All Topics ({TRANSLATION_SENTENCES.length})</option>
              {TRANSLATION_TOPICS.map((t) => (
                <option key={t} value={t}>
                  Topic: {t.charAt(0).toUpperCase() + t.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 2: Flip vs Type, Cards Count (1-5), Timer, Sound & Auto-Speak */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            {/* Mode: Flip vs Type */}
            <div className="inline-flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
              <button
                type="button"
                onClick={() => setPracticeMode('flip')}
                className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1 transition-all cursor-pointer ${
                  practiceMode === 'flip'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <Eye size={13} />
                <span>Flip</span>
              </button>
              <button
                type="button"
                onClick={() => setPracticeMode('type')}
                className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1 transition-all cursor-pointer ${
                  practiceMode === 'type'
                    ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <Keyboard size={13} />
                <span>Type</span>
              </button>
            </div>

            {/* Cards 1..5 */}
            <div className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-1.5">
                Cards:
              </span>
              {CARD_COUNT_OPTIONS.map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setCardsPerBoard(cnt)}
                  className={`w-6 h-6 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    cardsPerBoard === cnt
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {cnt}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Timer */}
            <div className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
              <Clock size={13} className="text-slate-500 ml-1.5" />
              {TIMER_OPTIONS.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setTimerSeconds(sec)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    timerSeconds === sec
                      ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {sec === 0 ? 'Off' : `${sec}s`}
                </button>
              ))}
              {timerSeconds > 0 && (
                <span className={`px-2 text-xs font-black tabular-nums ${
                  timeLeft <= 5 ? 'text-rose-600 dark:text-rose-400 animate-pulse' : 'text-amber-600 dark:text-amber-400'
                }`}>
                  {timeLeft}s
                </span>
              )}
            </div>

            {/* Flip Sound SFX Toggle */}
            <button
              type="button"
              onClick={() => setSfxEnabled((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                sfxEnabled
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
              }`}
              title="Toggle Split-Flap & Reveal Sound Effects"
            >
              {sfxEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span>{sfxEnabled ? 'Board Sound: On' : 'Muted'}</span>
            </button>

            <button
              type="button"
              onClick={() => setAutoSpeak((prev) => !prev)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                autoSpeak
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
              }`}
              title="Auto-speak German when revealing translation"
            >
              <Sparkles size={13} />
              <span>Auto-Voice</span>
            </button>
          </div>
        </div>
      </div>

      {/* Status Header */}
      <div className="max-w-3xl mx-auto flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 px-1">
        <span>
          {direction === 'de-en' ? 'GERMAN ➔ ENGLISH' : 'ENGLISH ➔ GERMAN'} • {selectedLevel} • {filteredPool.length.toLocaleString()} stored sentences
        </span>
        <span>
          {cardsPerBoard} {cardsPerBoard === 1 ? 'card' : 'cards'}
        </span>
      </div>

      {/* Board Cards */}
      {currentCards.length === 0 ? (
        <div className="max-w-3xl mx-auto text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            No sentences match this level and topic combination.
          </p>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-4">
          {currentCards.map(({ item, deckPos }) => {
            const sourceText = direction === 'de-en' ? item.de : item.en;
            const targetText = direction === 'de-en' ? item.en : item.de;
            const revealKey = revealedMap[item.id];
            const isRevealed = Boolean(revealKey);
            const typedVal = typedInputs[item.id] || '';
            const typeRes = typeResults[item.id];

            return (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 shadow-md space-y-5 transition-all"
              >
                {/* Card Top Meta Row */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500 tabular-nums">
                      {deckPos} / {deck.length}
                    </span>
                    <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md border ${getLevelBadgeClass(item.level)}`}>
                      {item.level}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                      {item.topic}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => speakGerman(item.de)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-600 dark:text-indigo-300 text-xs font-bold transition-colors shrink-0 cursor-pointer"
                    title="Listen to German sentence"
                  >
                    <Volume2 size={16} />
                    <span>Listen</span>
                  </button>
                </div>

                {/* Source Sentence with Split-Flap Board Scramble */}
                <div className="py-2 sm:py-3">
                  <p className="text-lg sm:text-2xl font-bold font-mono text-slate-900 dark:text-white leading-relaxed tracking-tight break-words">
                    <SplitFlapText
                      text={sourceText}
                      triggerKey={`${item.id}_${boardTick}_${direction}`}
                      durationMs={480}
                    />
                  </p>
                </div>

                {/* Type Mode Input */}
                {practiceMode === 'type' && (
                  <div className="space-y-2.5">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        ref={(el) => {
                          inputRefs.current[item.id] = el;
                        }}
                        type="text"
                        value={typedVal}
                        onFocus={() => {
                          activeInputCardRef.current = item.id;
                        }}
                        onChange={(e) =>
                          setTypedInputs((prev) => ({ ...prev, [item.id]: e.target.value }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleCheckTyped(item);
                          }
                        }}
                        placeholder={
                          direction === 'de-en'
                            ? 'Type English translation...'
                            : 'Type German translation...'
                        }
                        className={`flex-1 px-4 py-3 rounded-2xl text-sm font-semibold bg-slate-50 dark:bg-slate-800 border text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:ring-2 ${
                          typeRes?.passed
                            ? 'border-emerald-500 focus:ring-emerald-500/20'
                            : typeRes
                            ? 'border-rose-500 focus:ring-rose-500/20'
                            : 'border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-indigo-500/20'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => handleCheckTyped(item)}
                        className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer shrink-0"
                      >
                        Check
                      </button>
                    </div>

                    {direction === 'en-de' && (
                      <GermanKeyboard onInsertChar={handleInsertChar} />
                    )}

                    {typeRes && (
                      <div className={`flex items-center gap-2 text-xs font-bold ${
                        typeRes.passed
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}>
                        {typeRes.passed ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                        <span>
                          {typeRes.passed
                            ? `Great translation! (${typeRes.score}% match)`
                            : `Check reference translation below (${typeRes.score}% match)`}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Reveal Translation Trigger or Revealed Translation Box */}
                {!isRevealed ? (
                  <button
                    type="button"
                    onClick={() => handleRevealTranslation(item)}
                    className="w-full py-3 px-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-indigo-700 dark:hover:text-indigo-300 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>► Reveal Translation</span>
                  </button>
                ) : (
                  <div className="p-4 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-2 animate-fadeIn">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        {direction === 'de-en' ? 'English Translation' : 'German Translation'}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakGerman(item.de)}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 dark:text-indigo-300 hover:underline cursor-pointer"
                      >
                        <Volume2 size={13} />
                        <span>Speak German</span>
                      </button>
                    </div>
                    <p className="text-base sm:text-lg font-bold font-mono text-slate-900 dark:text-white leading-relaxed">
                      <SplitFlapText
                        text={targetText}
                        triggerKey={revealKey}
                        durationMs={340}
                      />
                    </p>
                  </div>
                )}
              </div>
            );
          })}

          {/* Primary Flip Board Button (matches video's bottom action bar in website's indigo theme!) */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleFlipBoard}
              className="w-full py-4 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white text-sm sm:text-base font-extrabold uppercase tracking-wider shadow-lg shadow-indigo-500/20 transition-all cursor-pointer flex items-center justify-center gap-2.5"
            >
              <RefreshCw size={18} className={isShuffling ? 'animate-spin' : ''} />
              <span>{isShuffling ? 'Shuffling...' : 'Flip Board'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
