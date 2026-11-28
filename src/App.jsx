import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import CategorySelector from './components/CategorySelector';
import QuizView from './components/QuizView';
import ArticleQuizView from './components/ArticleQuizView';
import AudioQuizView from './components/AudioQuizView';
import FlashcardView from './components/FlashcardView';
import VerbsHub from './components/VerbsHub';
import QuizSummary from './components/QuizSummary';
import { DEFAULT_VOCAB } from './data/defaultVocab';

export default function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('de_quiz_theme') === 'dark' ||
      (!('de_quiz_theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('de_quiz_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('de_quiz_theme', 'light');
    }
  }, [darkMode]);

  // Master vocabulary dataset
  const vocabList = DEFAULT_VOCAB;

  // CEFR Level State ('ALL' | 'A1' | 'A2')
  const [selectedLevel, setSelectedLevel] = useState(() => {
    const saved = localStorage.getItem('de_quiz_level');
    return ['ALL', 'A1', 'A2'].includes(saved) ? saved : 'ALL';
  });

  useEffect(() => {
    localStorage.setItem('de_quiz_level', selectedLevel);
  }, [selectedLevel]);

  // Counts for each level
  const { a1Count, a2Count } = useMemo(() => {
    let a1 = 0;
    let a2 = 0;
    for (let i = 0; i < vocabList.length; i++) {
      if (vocabList[i].level === 'A1') a1++;
      else if (vocabList[i].level === 'A2') a2++;
    }
    return { a1Count: a1, a2Count: a2 };
  }, [vocabList]);

  // Streak & Weak Words State
  const [streak, setStreak] = useState(() => Number(localStorage.getItem('de_quiz_streak') || 0));
  const [weakWords, setWeakWords] = useState(() => {
    const saved = localStorage.getItem('de_quiz_weak_words');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('de_quiz_streak', streak.toString());
  }, [streak]);

  useEffect(() => {
    localStorage.setItem('de_quiz_weak_words', JSON.stringify(weakWords));
  }, [weakWords]);

  // Quiz Setup State ('wordQuiz' | 'articleQuiz' | 'audioQuiz' | 'flashcards' | 'weakWords')
  const [activeMode, setActiveMode] = useState('wordQuiz');
  const [selectedSheet, setSelectedSheet] = useState('ALL');
  const [quizDirection, setQuizDirection] = useState('de-en');
  const [searchTerm, setSearchTerm] = useState('');
  const [quizSummary, setQuizSummary] = useState(null);

  // Available sheets for the active level
  const availableSheets = useMemo(() => {
    const pool = selectedLevel === 'ALL'
      ? vocabList
      : vocabList.filter(item => item.level === selectedLevel);
    return Array.from(new Set(pool.map(item => item.sheet)));
  }, [vocabList, selectedLevel]);

  // When selectedLevel changes, reset selectedSheet if the current sheet isn't available
  useEffect(() => {
    if (selectedSheet !== 'ALL' && !availableSheets.includes(selectedSheet)) {
      setSelectedSheet('ALL');
    }
  }, [selectedLevel, availableSheets, selectedSheet]);

  // Filtered vocabulary list
  const filteredVocab = useMemo(() => {
    if (activeMode === 'weakWords') {
      return selectedLevel === 'ALL'
        ? weakWords
        : weakWords.filter(item => item.level === selectedLevel);
    }

    return vocabList.filter(item => {
      const matchLevel = selectedLevel === 'ALL' || item.level === selectedLevel;
      const matchSheet = selectedSheet === 'ALL' || item.sheet === selectedSheet;
      const cleanSearch = searchTerm.trim().toLowerCase();
      const matchSearch = !cleanSearch ||
        item.word.toLowerCase().includes(cleanSearch) ||
        item.english.toLowerCase().includes(cleanSearch) ||
        (item.fullGerman && item.fullGerman.toLowerCase().includes(cleanSearch));

      return matchLevel && matchSheet && matchSearch;
    });
  }, [vocabList, selectedLevel, selectedSheet, searchTerm, activeMode, weakWords]);

  // Shuffle dataset for fresh quiz rounds (STABLE per round)
  const shuffledVocab = useMemo(() => {
    const list = [...filteredVocab];
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }, [filteredVocab.length, selectedLevel, selectedSheet, activeMode, quizDirection, quizSummary]);

  const handleCorrectAnswer = (item) => {
    setStreak(prev => prev + 1);
    setWeakWords(prev => prev.filter(w => w.id !== item.id));
  };

  const handleIncorrectAnswer = (item) => {
    setStreak(0);
    setWeakWords(prev => {
      if (prev.some(w => w.id === item.id)) return prev;
      return [...prev, item];
    });
  };

  const handleVerbCorrect = () => {
    setStreak(prev => prev + 1);
  };

  const handleVerbIncorrect = () => {
    setStreak(0);
  };

  const handleMarkWordStatus = (wordId, status) => {
    if (status === 'again' || status === 'hard') {
      const word = vocabList.find(w => w.id === wordId);
      if (word) {
        setWeakWords(prev => prev.some(w => w.id === wordId) ? prev : [...prev, word]);
      }
    } else if (status === 'easy') {
      setWeakWords(prev => prev.filter(w => w.id !== wordId));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      <Header
        activeMode={activeMode}
        setActiveMode={(mode) => {
          setActiveMode(mode);
          setQuizSummary(null);
        }}
        streak={streak}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        weakWordsCount={weakWords.length}
        selectedLevel={selectedLevel}
        setSelectedLevel={(lvl) => {
          setSelectedLevel(lvl);
          setQuizSummary(null);
        }}
        a1Count={a1Count}
        a2Count={a2Count}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-4">
        {activeMode !== 'weakWords' && activeMode !== 'verbs' && !quizSummary && (
          <CategorySelector
            sheets={availableSheets}
            selectedSheet={selectedSheet}
            setSelectedSheet={(sheet) => {
              setSelectedSheet(sheet);
              setQuizSummary(null);
            }}
            direction={quizDirection}
            setDirection={setQuizDirection}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            totalCount={filteredVocab.length}
            activeMode={activeMode}
            selectedLevel={selectedLevel}
            setSelectedLevel={(lvl) => {
              setSelectedLevel(lvl);
              setQuizSummary(null);
            }}
          />
        )}

        {quizSummary ? (
          <QuizSummary
            summary={quizSummary}
            onRestart={() => setQuizSummary(null)}
            onRetryMissed={() => setQuizSummary(null)}
          />
        ) : (
          <>
            {activeMode === 'wordQuiz' && (
              <QuizView
                vocabList={shuffledVocab}
                direction={quizDirection}
                onCorrectAnswer={handleCorrectAnswer}
                onIncorrectAnswer={handleIncorrectAnswer}
                onCompleteQuiz={(summary) => setQuizSummary({ ...summary, level: selectedLevel })}
              />
            )}

            {activeMode === 'articleQuiz' && (
              <ArticleQuizView
                vocabList={shuffledVocab}
                onCorrectAnswer={handleCorrectAnswer}
                onIncorrectAnswer={handleIncorrectAnswer}
                onCompleteQuiz={(summary) => setQuizSummary({ ...summary, level: selectedLevel })}
              />
            )}

            {activeMode === 'audioQuiz' && (
              <AudioQuizView
                vocabList={shuffledVocab}
                onCorrectAnswer={handleCorrectAnswer}
                onIncorrectAnswer={handleIncorrectAnswer}
                onCompleteQuiz={(summary) => setQuizSummary({ ...summary, level: selectedLevel })}
              />
            )}

            {activeMode === 'flashcards' && (
              <FlashcardView
                vocabList={shuffledVocab}
                onMarkWordStatus={handleMarkWordStatus}
              />
            )}

            {activeMode === 'verbs' && (
              <VerbsHub
                onCorrectAnswer={handleVerbCorrect}
                onIncorrectAnswer={handleVerbIncorrect}
              />
            )}

            {activeMode === 'weakWords' && (
              <div className="space-y-4">
                <div className="bg-amber-50 dark:bg-amber-950/40 p-4 rounded-2xl border border-amber-200 dark:border-amber-900 mb-4">
                  <h3 className="font-bold text-amber-900 dark:text-amber-200 text-sm">
                    Weak Words Focus Mode ({filteredVocab.length} items)
                  </h3>
                  <p className="text-xs text-amber-700 dark:text-amber-300">
                    Reviewing words you missed or marked hard during previous rounds.
                  </p>
                </div>

                {filteredVocab.length > 0 ? (
                  <QuizView
                    vocabList={filteredVocab}
                    direction={quizDirection}
                    onCorrectAnswer={handleCorrectAnswer}
                    onIncorrectAnswer={handleIncorrectAnswer}
                    onCompleteQuiz={(summary) => setQuizSummary({ ...summary, level: selectedLevel })}
                  />
                ) : (
                  <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                    <p className="text-emerald-600 dark:text-emerald-400 font-bold text-base">
                      No weak words! 🎉
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
                      Great job! All words answered correctly.
                    </p>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="py-4 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400 dark:text-slate-500">
        <p>Deutsch Meister • German Nouns, Verbs, Conjugation & Flashcards Practice Engine</p>
      </footer>
    </div>
  );
}
