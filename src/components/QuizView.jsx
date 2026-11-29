import React, { useState, useEffect, useRef } from 'react';
import { Volume2, HelpCircle, CheckCircle2, XCircle, ArrowRight, Lightbulb, Sparkles } from 'lucide-react';
import GermanKeyboard from './GermanKeyboard';
import { speakGerman } from '../utils/speech';
import { sounds } from '../utils/soundEffects';

export default function QuizView({
  vocabList,
  direction = 'de-en',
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
  const inputRef = useRef(null);

  const currentItem = vocabList[currentIndex];

  const canAdvanceRef = useRef(false);

  useEffect(() => {
    setUserInput('');
    setSelectedArticle('');
    setShowHint(false);
    setFeedback(null);
    canAdvanceRef.current = false;
    const timer = setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 50);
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
        <p className="text-slate-500 dark:text-slate-400 font-medium">No words found for this selection.</p>
      </div>
    );
  }

  const handleInsertChar = (char) => {
    setUserInput((prev) => prev + char);
    if (inputRef.current) inputRef.current.focus();
  };

  const handleSpeak = () => {
    if (currentItem) {
      speakGerman(currentItem.fullGerman || `${currentItem.article} ${currentItem.word}`);
    }
  };

  const handleCheckAnswer = () => {
    if (feedback !== null) return;

    const cleanInput = userInput.trim().toLowerCase();
    if (!cleanInput && !selectedArticle) return;

    let isCorrect = false;

    if (direction === 'de-en') {
      const targetEnglish = currentItem.english.toLowerCase().trim();
      const cleanSynonyms = (currentItem.synonyms || []).map(s => s.toLowerCase().trim());
      const englishParts = targetEnglish.split(/[\/,;]/).map(s => s.trim());

      if (
        cleanInput === targetEnglish ||
        englishParts.includes(cleanInput) ||
        cleanSynonyms.includes(cleanInput)
      ) {
        isCorrect = true;
      }
    } else {
      const targetArticle = (currentItem.article || '').toLowerCase().trim();
      const targetWord = currentItem.word.toLowerCase().trim();
      const targetFull = (currentItem.fullGerman || `${currentItem.article} ${currentItem.word}`).toLowerCase().trim();

      // If user selected an article button, it MUST match target article!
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
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300 border-blue-300 dark:border-blue-700';
      case 'die':
        return 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300 border-rose-300 dark:border-rose-700';
      case 'das':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700';
      default:
        return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300 dark:border-slate-700';
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header Info */}
      <div className="flex items-center justify-between mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span>Question {currentIndex + 1} of {vocabList.length}</span>
        <span className="text-indigo-600 dark:text-indigo-400 font-bold">
          Accuracy: {stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 100}%
        </span>
      </div>

      <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full mb-6 overflow-hidden">
        <div
          className="bg-indigo-600 h-full transition-all duration-300 rounded-full"
          style={{ width: `${((currentIndex + 1) / vocabList.length) * 100}%` }}
        />
      </div>

      {/* Main Quiz Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-8 shadow-md transition-all">
        <div className="flex items-center justify-between gap-2 mb-6">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md border shrink-0 ${
              currentItem.level === 'A2'
                ? 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800'
                : 'bg-sky-100 text-sky-700 border-sky-300 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800'
            }`}>
              {currentItem.level || 'A1'}
            </span>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 truncate">
              {currentItem.sheet}
            </span>
          </div>

          <button
            onClick={handleSpeak}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-600 dark:text-indigo-400 text-xs font-bold transition-colors cursor-pointer shrink-0"
            title="Listen to German Audio"
          >
            <Volume2 size={16} />
            <span>Audio</span>
          </button>
        </div>

        {/* Prompt */}
        <div className="text-center py-4 mb-6">
          <span className="text-xs text-slate-400 font-medium block mb-1">
            {direction === 'de-en' ? 'Translate to English:' : 'Translate to German:'}
          </span>

          <div className="flex items-center justify-center gap-3">
            {direction === 'de-en' && currentItem.article && (
              <span className={`text-xl sm:text-2xl font-bold px-3 py-1 rounded-xl border ${getArticleBadge(currentItem.article)}`}>
                {currentItem.article}
              </span>
            )}
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {direction === 'de-en' ? currentItem.word : currentItem.english}
            </h2>
          </div>

          {direction === 'de-en' && currentItem.plural && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">
              Plural: <span className="font-bold text-slate-700 dark:text-slate-300">{currentItem.plural}</span>
            </p>
          )}
        </div>

        {/* Hint Box */}
        {showHint && (
          <div className="mb-6 p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300 text-xs text-center flex items-center justify-center gap-2">
            <Lightbulb size={16} className="text-amber-500 shrink-0" />
            <span>
              Hint: {direction === 'de-en' 
                ? `Starts with "${currentItem.english.substring(0, 2)}..."` 
                : `Article is "${currentItem.article || 'none'}", starts with "${currentItem.word.substring(0, 2)}..."`}
            </span>
          </div>
        )}

        {/* Article Radio Buttons (for EN -> DE Mode) */}
        {direction === 'en-de' && currentItem.article && (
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
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            placeholder={direction === 'de-en' ? 'Type English meaning...' : 'Type German word...'}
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
        {direction === 'en-de' && feedback === null && (
          <GermanKeyboard onInsertChar={handleInsertChar} />
        )}

        {/* Actions */}
        <div className="flex items-center justify-between gap-3 pt-4">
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
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md transition-all active:scale-98 cursor-pointer"
          >
            <span>{feedback !== null ? 'Next Word' : 'Check Answer'}</span>
            <ArrowRight size={18} />
          </button>
        </div>

        {/* ALWAYS SHOW FULL ANSWER DETAILS ON CHECK (Both Correct and Incorrect) */}
        {feedback && (
          <div
            className={`mt-6 p-4 rounded-2xl border flex items-start gap-3.5 transition-all ${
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

            <div className="space-y-1 text-sm text-left">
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
