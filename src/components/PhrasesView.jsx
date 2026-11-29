import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Volume2,
  Mic,
  MicOff,
  Shuffle,
  ChevronLeft,
  ChevronRight,
  Search,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  MessageSquareQuote,
  ListFilter,
  Sparkles,
  Check,
  CopyCheck
} from 'lucide-react';
import { PHRASES_LIST, PHRASE_CATEGORIES } from '../data/phrasesData';
import PhraseFlashcardView from './PhraseFlashcardView';
import {
  speakGerman,
  isSpeechRecognitionSupported,
  createGermanRecognizer,
  evaluateSpokenGerman
} from '../utils/speech';
import { sounds } from '../utils/soundEffects';

function shuffleArray(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function PhrasesView({ onCorrectAnswer, onIncorrectAnswer }) {
  const [subTab, setSubTab] = useState('speak'); // 'speak' | 'flashcards'
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [randomMode, setRandomMode] = useState(true);
  const [practiceTarget, setPracticeTarget] = useState('sentence'); // 'sentence' | 'phrase'
  const [hideGerman, setHideGerman] = useState(false);
  const [showDirectory, setShowDirectory] = useState(true);

  const [selectedPhraseId, setSelectedPhraseId] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [speechError, setSpeechError] = useState('');
  const [evaluation, setEvaluation] = useState(null);
  const [manualInput, setManualInput] = useState('');

  const recognizerRef = useRef(null);
  const speechSupported = useMemo(() => isSpeechRecognitionSupported(), []);

  const filteredPhrases = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return PHRASES_LIST.filter((item) => {
      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;
      if (q) {
        const hit =
          item.german.toLowerCase().includes(q) ||
          item.english.toLowerCase().includes(q) ||
          item.exampleGerman.toLowerCase().includes(q) ||
          item.exampleEnglish.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [selectedCategory, searchTerm]);

  const [shuffledPhrases, setShuffledPhrases] = useState(() => shuffleArray(PHRASES_LIST));

  useEffect(() => {
    setShuffledPhrases(randomMode ? shuffleArray(filteredPhrases) : filteredPhrases);
    setSelectedPhraseId(null);
  }, [filteredPhrases, randomMode]);

  const orderedPhrases = randomMode ? shuffledPhrases : filteredPhrases;

  const currentIndex = useMemo(() => {
    if (orderedPhrases.length === 0) return -1;
    const idx = orderedPhrases.findIndex((p) => p.id === selectedPhraseId);
    return idx >= 0 ? idx : 0;
  }, [orderedPhrases, selectedPhraseId]);

  const currentItem = currentIndex >= 0 ? orderedPhrases[currentIndex] : null;

  // Cleanup active recognizer on unmount or phrase switch
  const stopListening = () => {
    if (recognizerRef.current) {
      try {
        recognizerRef.current.stop();
      } catch {
        // Ignore stop errors when already ended
      }
      recognizerRef.current = null;
    }
    setIsListening(false);
  };

  useEffect(() => {
    stopListening();
    setInterimText('');
    setSpeechError('');
    setEvaluation(null);
    setManualInput('');
    return () => stopListening();
  }, [currentItem?.id, practiceTarget]);

  const getTargetsForItem = (item) => {
    if (!item) return [];
    if (practiceTarget === 'sentence') {
      return [item.exampleGerman];
    }
    return item.phraseTargets && item.phraseTargets.length > 0
      ? item.phraseTargets
      : [item.german];
  };

  const getDisplayTextForItem = (item) => {
    if (!item) return '';
    return practiceTarget === 'sentence' ? item.exampleGerman : item.german;
  };

  const getSpeakTextForItem = (item) => {
    if (!item) return '';
    if (practiceTarget === 'sentence') return item.exampleGerman;
    return item.phraseTargets?.[0] || item.german;
  };

  const handleStep = (delta) => {
    if (orderedPhrases.length <= 1) return;
    const nextIdx = (currentIndex + delta + orderedPhrases.length) % orderedPhrases.length;
    setSelectedPhraseId(orderedPhrases[nextIdx].id);
  };

  const runEvaluation = (transcripts) => {
    if (!currentItem) return;
    const targets = getTargetsForItem(currentItem);
    const res = evaluateSpokenGerman(transcripts, targets);
    setEvaluation(res);

    if (res.passed) {
      sounds.playCorrect();
      if (onCorrectAnswer) onCorrectAnswer();
    } else {
      sounds.playIncorrect();
      if (onIncorrectAnswer) onIncorrectAnswer();
    }
  };

  const handleToggleMic = () => {
    if (isListening) {
      stopListening();
      return;
    }

    if (!speechSupported) {
      setSpeechError('Microphone speech recognition is not supported in this browser. Use Chrome, Edge, or Safari, or type below to check.');
      return;
    }

    // Cancel TTS before opening mic
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    setSpeechError('');
    setInterimText('');
    setEvaluation(null);

    const recognizer = createGermanRecognizer({
      onInterim: (text) => setInterimText(text),
      onResult: (transcripts) => {
        setInterimText('');
        runEvaluation(transcripts);
      },
      onError: (err) => {
        setIsListening(false);
        if (err === 'not-allowed' || err === 'service-not-allowed') {
          setSpeechError('Microphone access was denied. Please allow microphone permission in your browser settings.');
        } else if (err === 'no-speech') {
          setSpeechError('No speech was detected. Try speaking clearly closer to your microphone.');
        } else if (err === 'aborted') {
          setSpeechError('');
        } else {
          setSpeechError(`Speech recognition error (${err}). Please try again.`);
        }
      },
      onEnd: () => {
        setIsListening(false);
        recognizerRef.current = null;
      }
    });

    if (!recognizer) return;
    recognizerRef.current = recognizer;
    setIsListening(true);
    try {
      recognizer.start();
    } catch {
      setIsListening(false);
      setSpeechError('Could not start microphone. Please try again.');
    }
  };

  const handleManualCheck = (e) => {
    e.preventDefault();
    if (!manualInput.trim()) return;
    setSpeechError('');
    runEvaluation([manualInput.trim()]);
  };

  return (
    <div className="space-y-6 animate-fadeIn min-w-0">
      {/* Top Filter & Mode Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 sm:p-4 shadow-xs space-y-3 min-w-0">
        {/* Sub-tab switcher: Speak & Verify vs Flashcards (Listen & Flip) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="inline-flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200/70 dark:border-slate-700/70">
            <button
              type="button"
              onClick={() => setSubTab('speak')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                subTab === 'speak'
                  ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Mic size={15} />
              <span>Speak & Verify</span>
            </button>

            <button
              type="button"
              onClick={() => setSubTab('flashcards')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                subTab === 'flashcards'
                  ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <CopyCheck size={15} />
              <span>Flashcards (Listen & Flip)</span>
            </button>
          </div>

          <div className="relative w-full sm:w-56 shrink-0">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search phrase or sentence..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/50"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            All Phrases ({PHRASES_LIST.length})
          </button>
          {PHRASE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'flashcards' ? (
        <PhraseFlashcardView
          phrases={filteredPhrases}
          onCorrectAnswer={onCorrectAnswer}
          onIncorrectAnswer={onIncorrectAnswer}
        />
      ) : !currentItem ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            No phrases match your current filter.
          </p>
        </div>
      ) : (
        <>
          {/* Listen & Speak Studio Card */}
          <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
            {/* Studio Header Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  {currentItem.category}
                </span>

                <div className="inline-flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
                  <button
                    type="button"
                    onClick={() => setPracticeTarget('sentence')}
                    className={`px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                      practiceTarget === 'sentence'
                        ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Full Sentence
                  </button>
                  <button
                    type="button"
                    onClick={() => setPracticeTarget('phrase')}
                    className={`px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                      practiceTarget === 'phrase'
                        ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Phrase Only
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setHideGerman((prev) => !prev)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold cursor-pointer"
                  title={hideGerman ? 'Show German text' : 'Hide German text to test listening'}
                >
                  {hideGerman ? <Eye size={13} /> : <EyeOff size={13} />}
                  <span>{hideGerman ? 'Show Text' : 'Hide Text'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRandomMode((prev) => !prev)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    randomMode
                      ? 'bg-violet-600 text-white border-violet-600'
                      : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Shuffle size={12} />
                  <span>{randomMode ? 'Random' : 'In Order'}</span>
                </button>
              </div>
            </div>

            {/* Phrase & Sentence Prompt */}
            <div className="text-center space-y-3 py-2">
              {hideGerman ? (
                <div className="py-4 px-5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-dashed border-slate-300 dark:border-slate-700">
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
                    German text hidden — click Listen, then speak it back!
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-snug">
                    {getDisplayTextForItem(currentItem)}
                  </h2>

                  {practiceTarget === 'sentence' && (
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-300 font-semibold">
                      <MessageSquareQuote size={14} />
                      <span>Key phrase: <strong>{currentItem.german}</strong></span>
                    </div>
                  )}
                </>
              )}

              <p className="text-sm sm:text-base font-medium text-slate-500 dark:text-slate-400">
                {practiceTarget === 'sentence' ? currentItem.exampleEnglish : currentItem.english}
              </p>

              {practiceTarget === 'sentence' && (
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  Phrase meaning: {currentItem.english}
                </p>
              )}
            </div>

            {/* Listen & Speak Action Row */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => speakGerman(getSpeakTextForItem(currentItem), 0.9)}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-sm font-bold transition-colors cursor-pointer"
              >
                <Volume2 size={18} />
                <span>Listen</span>
              </button>

              <button
                type="button"
                onClick={() => speakGerman(getSpeakTextForItem(currentItem), 0.65)}
                className="flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                title="Listen slowly for clear pronunciation"
              >
                <Volume2 size={15} />
                <span>Slow (0.65x)</span>
              </button>

              <button
                type="button"
                onClick={handleToggleMic}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold shadow-md transition-all cursor-pointer ${
                  isListening
                    ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                <span>{isListening ? 'Listening... (Tap to Stop)' : 'Speak & Verify'}</span>
              </button>
            </div>

            {/* Live Interim Speech */}
            {isListening && (
              <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-center text-xs text-emerald-800 dark:text-emerald-200">
                <span className="font-bold block mb-1">Speak German now...</span>
                <span className="italic">
                  {interimText ? `"${interimText}"` : 'Waiting for your voice...'}
                </span>
              </div>
            )}

            {/* Speech Error Banner */}
            {speechError && (
              <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
                <AlertCircle size={16} className="shrink-0 mt-0.5 text-amber-500" />
                <span>{speechError}</span>
              </div>
            )}

            {/* Verification Evaluation Feedback */}
            {evaluation && (
              <div
                className={`p-4 sm:p-5 rounded-2xl border space-y-3 ${
                  evaluation.passed
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100'
                    : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-100'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-extrabold text-sm">
                    {evaluation.passed ? (
                      <CheckCircle2 size={20} className="text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <AlertCircle size={20} className="text-rose-600 dark:text-rose-400" />
                    )}
                    <span>
                      {evaluation.score >= 90
                        ? 'Ausgezeichnet! Great pronunciation!'
                        : evaluation.passed
                        ? 'Gut gemacht! Understood clearly.'
                        : 'Almost there — try speaking a bit more clearly!'}
                    </span>
                  </div>
                  <span className="text-xs font-black px-2.5 py-1 rounded-full bg-white/80 dark:bg-slate-900/70 border border-current/20">
                    {evaluation.score}% match
                  </span>
                </div>

                <p className="text-xs">
                  <span className="opacity-80">Heard:</span>{' '}
                  <strong className="text-sm">„{evaluation.bestTranscript}“</strong>
                </p>

                {evaluation.wordResults.length > 0 && (
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider opacity-75 block">
                      Word-by-word check:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {evaluation.wordResults.map((wr, i) => (
                        <span
                          key={`${wr.word}_${i}`}
                          className={`px-2 py-0.5 rounded-lg text-xs font-bold border ${
                            wr.matched
                              ? 'bg-emerald-100 dark:bg-emerald-900/60 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200'
                              : 'bg-rose-100 dark:bg-rose-900/60 border-rose-300 dark:border-rose-700 text-rose-800 dark:text-rose-200'
                          }`}
                        >
                          {wr.word} {wr.matched ? '✓' : '✗'}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Manual Type Fallback (helpful if no mic or in unsupported browser) */}
            <form onSubmit={handleManualCheck} className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <input
                type="text"
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                placeholder="No mic? Type what you heard to verify..."
                className="flex-1 px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/40"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
              >
                <Check size={14} />
                <span>Verify Text</span>
              </button>
            </form>

            {/* Prev / Counter / Next */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
              >
                <ChevronLeft size={16} />
                <span>Previous</span>
              </button>

              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                {currentIndex + 1} / {orderedPhrases.length}
              </span>

              <button
                type="button"
                onClick={() => handleStep(1)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
              >
                <span>{randomMode ? 'Next Random' : 'Next Phrase'}</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* All Phrases Directory */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ListFilter size={16} className="text-indigo-500" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  All Phrases & Expressions ({filteredPhrases.length})
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowDirectory((prev) => !prev)}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                {showDirectory ? 'Collapse List' : 'Expand List'}
              </button>
            </div>

            {showDirectory && (
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[500px] overflow-y-auto scrollbar-thin">
                {filteredPhrases.map((item) => {
                  const isActive = currentItem.id === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedPhraseId(item.id)}
                      className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-indigo-50/70 dark:bg-indigo-950/35'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                            {item.german}
                          </span>
                          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            — {item.english}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          <Sparkles size={11} className="inline mr-1 text-amber-500" />
                          „{item.exampleGerman}“ <span className="text-slate-400">({item.exampleEnglish})</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => speakGerman(item.exampleGerman)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-600 dark:text-indigo-300 text-xs font-bold cursor-pointer"
                          title="Listen to sentence"
                        >
                          <Volume2 size={14} />
                          <span>Listen</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedPhraseId(item.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 text-xs font-bold cursor-pointer"
                          title="Practice speaking this phrase"
                        >
                          <Mic size={14} />
                          <span>Speak</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
