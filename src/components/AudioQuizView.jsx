import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Volume1, HelpCircle, CheckCircle2, XCircle, ArrowRight, RotateCw, Lightbulb, Sparkles } from 'lucide-react';
import GermanKeyboard from './GermanKeyboard';
import { speakGerman } from '../utils/speech';
import { sounds } from '../utils/soundEffects';

export default function AudioQuizView({
  vocabList,
  onCorrectAnswer,
  onIncorrectAnswer,
  onCompleteQuiz
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [selectedArticle, setSelectedArticle] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null); // 'correct' | 'incorrect' | null
  const [stats, setStats] = useState({ correct: 0, total: 0 });
  const [incorrectList, setIncorrectList] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const inputRef = useRef(null);

  const currentItem = vocabList[currentIndex];

  const handleSpeak = (speed = 0.9) => {
    if (!currentItem) return;
    setIsPlaying(true);
    const textToSpeak = currentItem.fullGerman || `${currentItem.article} ${currentItem.word}`;
    
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'de-DE';
      utterance.rate = speed;
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);

      const voices = window.speechSynthesis.getVoices();
      const germanVoice = voices.find(v => v.lang.startsWith('de'));
      if (germanVoice) utterance.voice = germanVoice;

      window.speechSynthesis.speak(utterance);
    } else {
      setIsPlaying(false);
    }
  };

  const canAdvanceRef = useRef(false);

  useEffect(() => {
    setUserInput('');
    setSelectedArticle('');
    setShowHint(false);
    setFeedback(null);
    canAdvanceRef.current = false;

    if (inputRef.current) {
      inputRef.current.focus();
    }

    // Auto-play audio when new card opens
    const timer = setTimeout(() => {
      handleSpeak(0.9);
    }, 200);

    return () => clearTimeout(timer);
  }, [currentIndex, vocabList]);

  // Global keydown listener for 2nd Enter key ONLY (when feedback is active and ready to advance)
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if (e.key === 'Enter' && feedback !== null && canAdvanceRef.current) {
        e.preventDefault();
        e.stopPropagation();
        handleNext();
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [feedback, currentIndex, vocabList, stats, incorrectList]);

  if (!vocabList || vocabList.length === 0) {
    return (
      <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <p className="text-slate-500 dark:text-slate-400 font-medium">No vocabulary items available for audio quiz.</p>
      </div>
    );
  }

  const handleInsertChar = (char) => {
    setUserInput((prev) => prev + char);
    if (inputRef.current) inputRef.current.focus();
  };

  const handleCheckAnswer = () => {
    if (feedback !== null) return;

    const cleanInput = userInput.trim().toLowerCase();
    if (!cleanInput && !selectedArticle) return;

    const targetArticle = (currentItem.article || '').toLowerCase().trim();
    const targetWord = currentItem.word.toLowerCase().trim();
    const targetFull = (currentItem.fullGerman || `${currentItem.article} ${currentItem.word}`).toLowerCase().trim();

    let isCorrect = false;

    if (targetArticle && selectedArticle && selectedArticle.toLowerCase() !== targetArticle) {
      isCorrect = false;
    } else {
      const userFull = selectedArticle ? `${selectedArticle} ${cleanInput}` : cleanInput;
      const firstWord = cleanInput.split(' ')[0];

      if (targetArticle && ['der', 'die', 'das'].includes(firstWord)) {
        if (firstWord !== targetArticle) {
          isCorrect = false;
        } else {
          const restWord = cleanInput.split(' ').slice(1).join(' ');
          isCorrect = (userFull === targetFull || cleanInput === targetFull || restWord === targetWord);
        }
      } else {
        isCorrect = (
          userFull === targetFull ||
          cleanInput === targetFull ||
          cleanInput === targetWord
        );
      }
    }

    canAdvanceRef.current = false;

    if (isCorrect) {
      setFeedback('correct');
      sounds.playCorrect();
      setStats((prev) => ({ ...prev, correct: prev.correct + 1, total: prev.total + 1 }));
      onCorrectAnswer(currentItem);
    } else {
      setFeedback('incorrect');
      sounds.playIncorrect();
      setStats((prev) => ({ ...prev, total: prev.total + 1 }));
      setIncorrectList((prev) => [...prev, currentItem]);
      onIncorrectAnswer(currentItem);
    }

    setTimeout(() => {
      canAdvanceRef.current = true;
    }, 300);
  };

  const handleNext = () => {
    if (feedback !== null && !canAdvanceRef.current) return;

    if (currentIndex + 1 < vocabList.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      sounds.triggerConfetti();
      onCompleteQuiz({
        score: stats.correct + (feedback === 'correct' ? 1 : 0),
        total: stats.total + 1,
        missed: incorrectList
      });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      if (feedback === null) {
        handleCheckAnswer();
      } else if (canAdvanceRef.current) {
        handleNext();
      }
    }
  };

  const getArticleBadge = (article) => {
    switch (article) {
      case 'der':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border-blue-300 dark:border-blue-700';
      case 'die':
        return 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-300 dark:border-rose-700';
      case 'das':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700';
      default:
        return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300 dark:border-slate-700';
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="flex items-center justify-between mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span>Audio Dictation: Card {currentIndex + 1} of {vocabList.length}</span>
        <span className="text-emerald-600 dark:text-emerald-400 font-bold">
          Accuracy: {stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 100}%
        </span>
      </div>

      <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full mb-6 overflow-hidden">
        <div
          className="bg-emerald-600 h-full transition-all duration-300 rounded-full"
          style={{ width: `${((currentIndex + 1) / vocabList.length) * 100}%` }}
        />
      </div>

      {/* Main Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-10 shadow-md transition-all text-center">
        <div className="flex items-center justify-between gap-2 mb-6">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md border shrink-0 ${
              currentItem.level === 'A2'
                ? 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800'
                : 'bg-sky-100 text-sky-700 border-sky-300 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800'
            }`}>
              {currentItem.level || 'A1'}
            </span>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 truncate">
              {currentItem.sheet}
            </span>
          </div>
          <span className="text-[11px] sm:text-xs font-semibold text-slate-400 shrink-0">
            Listen & Type
          </span>
        </div>

        {/* Audio Player Icon */}
        <div className="py-6 my-2">
          <div className="relative inline-block mb-4">
            <button
              onClick={() => handleSpeak(0.9)}
              className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-lg mx-auto ${
                isPlaying
                  ? 'bg-emerald-600 text-white ring-8 ring-emerald-500/20 scale-105'
                  : 'bg-gradient-to-tr from-emerald-500 to-indigo-600 text-white hover:scale-105 active:scale-95'
              }`}
              title="Click to play German audio"
            >
              <Volume2 size={54} className={isPlaying ? 'animate-pulse' : ''} />
            </button>
          </div>

          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
            Listen to the German Audio
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Click speaker to replay sound
          </p>

          {/* Audio Controls */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <button
              onClick={() => handleSpeak(0.9)}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 size={15} />
              <span>Normal Speed</span>
            </button>

            <button
              onClick={() => handleSpeak(0.6)}
              className="px-4 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-900/60 text-amber-800 dark:text-amber-300 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Volume1 size={15} />
              <span>Slow Audio (0.6x)</span>
            </button>
          </div>
        </div>

        {/* Optional Article Selector */}
        {currentItem.article && (
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-xs font-bold text-slate-500">Article:</span>
            {['der', 'die', 'das'].map((art) => (
              <button
                key={art}
                type="button"
                onClick={() => setSelectedArticle(art)}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  selectedArticle === art
                    ? getArticleBadge(art) + ' ring-2 ring-indigo-500 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                {art}
              </button>
            ))}
          </div>
        )}

        {/* Input Box */}
        <div className="relative mb-2">
          <input
            ref={inputRef}
            type="text"
            placeholder="Type the German word you hear..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={feedback !== null}
            className={`w-full px-5 py-4 text-base sm:text-lg rounded-2xl bg-slate-50 dark:bg-slate-800 border text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:ring-3 transition-all ${
              feedback === 'correct'
                ? 'border-emerald-500 ring-emerald-500/20 bg-emerald-50/20 dark:bg-emerald-950/20'
                : feedback === 'incorrect'
                ? 'border-rose-500 ring-rose-500/20 bg-rose-50/20 dark:bg-rose-950/20'
                : 'border-slate-200 dark:border-slate-700 focus:ring-indigo-500/20 focus:border-indigo-500'
            }`}
          />
        </div>

        {/* Virtual Keyboard */}
        {feedback === null && (
          <GermanKeyboard onInsertChar={handleInsertChar} />
        )}

        {/* Hint & Submit */}
        <div className="flex items-center justify-between gap-3 pt-3">
          <button
            type="button"
            onClick={() => setShowHint(!showHint)}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors cursor-pointer"
          >
            <Lightbulb size={16} />
            <span>{showHint ? 'Hide Hint' : 'Need a hint?'}</span>
          </button>

          <button
            type="button"
            onClick={feedback !== null ? handleNext : handleCheckAnswer}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md transition-all active:scale-98 cursor-pointer"
          >
            <span>{feedback !== null ? 'Next Audio Card' : 'Check Answer'}</span>
            <ArrowRight size={18} />
          </button>
        </div>

        {/* Hint display */}
        {showHint && (
          <div className="mt-4 p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300 text-xs text-center">
            Hint: English translation is "{currentItem.english}". Starts with "{currentItem.word.substring(0, 2)}...".
          </div>
        )}

        {/* ALWAYS SHOW FULL ANSWER DETAILS ON CHECK */}
        {feedback && (
          <div
            className={`mt-6 p-4 rounded-2xl border flex items-start gap-3.5 transition-all text-left ${
              feedback === 'correct'
                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
            }`}
          >
            {feedback === 'correct' ? (
              <CheckCircle2 size={24} className="text-emerald-500 shrink-0 mt-0.5" />
            ) : (
              <XCircle size={24} className="text-rose-500 shrink-0 mt-0.5" />
            )}

            <div className="space-y-1 text-sm">
              <h4 className="font-bold text-base">
                {feedback === 'correct' ? 'Ausgezeichnet! (Correct!)' : 'Nicht ganz... (Incorrect)'}
              </h4>
              <p className="text-xs">
                German Word: <span className="font-bold text-sm">{currentItem.article ? `${currentItem.article} ` : ''}{currentItem.word}</span>
              </p>
              <p className="text-xs">
                English Meaning: <span className="font-bold">{currentItem.english}</span>
              </p>
              {currentItem.plural && (
                <p className="text-xs opacity-90">Plural: <span className="font-semibold">{currentItem.plural}</span></p>
              )}
              {currentItem.example && (
                <p className="text-xs italic opacity-80 mt-1">"{currentItem.example}"</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
