import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import NounsHub from './components/NounsHub';
import VerbsHub from './components/VerbsHub';
import PhrasesView from './components/PhrasesView';
import TranslationView from './components/TranslationView';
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

  // Top-level Section ('nouns' | 'verbs' | 'phrases') & Noun Sub-mode
  const [activeSection, setActiveSection] = useState('nouns');
  const [nounMode, setNounMode] = useState('wordQuiz');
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
    if (nounMode === 'weakWords') {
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
  }, [vocabList, selectedLevel, selectedSheet, searchTerm, nounMode, weakWords]);

  // Shuffle dataset for fresh quiz rounds (STABLE per round)
  const shuffledVocab = useMemo(() => {
    const list = [...filteredVocab];
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }, [filteredVocab.length, selectedLevel, selectedSheet, nounMode, quizDirection, quizSummary]);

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

  const handleNonNounCorrect = () => {
    setStreak(prev => prev + 1);
  };

  const handleNonNounIncorrect = () => {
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
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      <Header
        activeSection={activeSection}
        setActiveSection={(section) => {
          setActiveSection(section);
          setQuizSummary(null);
        }}
        streak={streak}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        selectedLevel={selectedLevel}
        setSelectedLevel={(lvl) => {
          setSelectedLevel(lvl);
          setQuizSummary(null);
        }}
        a1Count={a1Count}
        a2Count={a2Count}
      />

      <main className="flex-1 max-w-6xl w-full min-w-0 mx-auto px-3 sm:px-6 py-4">
        {activeSection === 'nouns' && (
          <NounsHub
            nounMode={nounMode}
            setNounMode={setNounMode}
            weakWordsCount={weakWords.length}
            availableSheets={availableSheets}
            selectedSheet={selectedSheet}
            setSelectedSheet={setSelectedSheet}
            quizDirection={quizDirection}
            setQuizDirection={setQuizDirection}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filteredVocab={filteredVocab}
            shuffledVocab={shuffledVocab}
            selectedLevel={selectedLevel}
            setSelectedLevel={setSelectedLevel}
            quizSummary={quizSummary}
            setQuizSummary={setQuizSummary}
            onCorrectAnswer={handleCorrectAnswer}
            onIncorrectAnswer={handleIncorrectAnswer}
            onMarkWordStatus={handleMarkWordStatus}
          />
        )}

        {activeSection === 'verbs' && (
          <VerbsHub
            onCorrectAnswer={handleNonNounCorrect}
            onIncorrectAnswer={handleNonNounIncorrect}
          />
        )}

        {activeSection === 'phrases' && (
          <PhrasesView
            onCorrectAnswer={handleNonNounCorrect}
            onIncorrectAnswer={handleNonNounIncorrect}
          />
        )}

        {activeSection === 'translate' && (
          <TranslationView
            onCorrectAnswer={handleNonNounCorrect}
            onIncorrectAnswer={handleNonNounIncorrect}
          />
        )}
      </main>

      <footer className="py-4 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400 dark:text-slate-500">
        <p>Deutsch Meister • German Nouns, Verbs, Phrases & Flashcards Practice Engine</p>
      </footer>
    </div>
  );
}
