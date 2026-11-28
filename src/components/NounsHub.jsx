import React from 'react';
import {
  BookOpen,
  Sparkles,
  Volume2,
  Layers,
  Flame,
  GitCompareArrows,
  Puzzle
} from 'lucide-react';
import CategorySelector from './CategorySelector';
import QuizView from './QuizView';
import ArticleQuizView from './ArticleQuizView';
import AudioQuizView from './AudioQuizView';
import FlashcardView from './FlashcardView';
import NounMatchView from './NounMatchView';
import NounSynonymFlashcards from './NounSynonymFlashcards';
import QuizSummary from './QuizSummary';

export default function NounsHub({
  nounMode,
  setNounMode,
  weakWordsCount,
  availableSheets,
  selectedSheet,
  setSelectedSheet,
  quizDirection,
  setQuizDirection,
  searchTerm,
  setSearchTerm,
  filteredVocab,
  shuffledVocab,
  selectedLevel,
  setSelectedLevel,
  quizSummary,
  setQuizSummary,
  onCorrectAnswer,
  onIncorrectAnswer,
  onMarkWordStatus
}) {
  return (
    <div className="space-y-5">
      {/* Nouns Sub-Navigation Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-xs">
        <div className="flex items-center overflow-x-auto scrollbar-none gap-1.5">
          <button
            type="button"
            onClick={() => {
              setNounMode('wordQuiz');
              setQuizSummary(null);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              nounMode === 'wordQuiz'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <BookOpen size={14} />
            <span>Word Quiz</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setNounMode('articleQuiz');
              setQuizSummary(null);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              nounMode === 'articleQuiz'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles size={14} />
            <span>Der / Die / Das</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setNounMode('audioQuiz');
              setQuizSummary(null);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              nounMode === 'audioQuiz'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Volume2 size={14} />
            <span>Audio Cards</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setNounMode('flashcards');
              setQuizSummary(null);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              nounMode === 'flashcards'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Layers size={14} />
            <span>Flashcards</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setNounMode('match');
              setQuizSummary(null);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              nounMode === 'match'
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Puzzle size={14} />
            <span>Match the Following</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setNounMode('synonyms');
              setQuizSummary(null);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              nounMode === 'synonyms'
                ? 'bg-violet-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <GitCompareArrows size={14} />
            <span>Synonyms & Usage</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setNounMode('weakWords');
              setQuizSummary(null);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              nounMode === 'weakWords'
                ? 'bg-amber-500 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Flame size={14} />
            <span>Review ({weakWordsCount})</span>
          </button>
        </div>
      </div>

      {/* Category & Search Filter (for quiz, article, audio, flashcard, and match modes) */}
      {nounMode !== 'weakWords' && nounMode !== 'synonyms' && !quizSummary && (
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
          activeMode={nounMode}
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
          {nounMode === 'wordQuiz' && (
            <QuizView
              vocabList={shuffledVocab}
              direction={quizDirection}
              onCorrectAnswer={onCorrectAnswer}
              onIncorrectAnswer={onIncorrectAnswer}
              onCompleteQuiz={(summary) => setQuizSummary({ ...summary, level: selectedLevel })}
            />
          )}

          {nounMode === 'articleQuiz' && (
            <ArticleQuizView
              vocabList={shuffledVocab}
              onCorrectAnswer={onCorrectAnswer}
              onIncorrectAnswer={onIncorrectAnswer}
              onCompleteQuiz={(summary) => setQuizSummary({ ...summary, level: selectedLevel })}
            />
          )}

          {nounMode === 'audioQuiz' && (
            <AudioQuizView
              vocabList={shuffledVocab}
              onCorrectAnswer={onCorrectAnswer}
              onIncorrectAnswer={onIncorrectAnswer}
              onCompleteQuiz={(summary) => setQuizSummary({ ...summary, level: selectedLevel })}
            />
          )}

          {nounMode === 'flashcards' && (
            <FlashcardView
              vocabList={shuffledVocab}
              onMarkWordStatus={onMarkWordStatus}
            />
          )}

          {nounMode === 'match' && (
            <NounMatchView
              vocabList={filteredVocab}
              onCorrectAnswer={onCorrectAnswer}
              onIncorrectAnswer={onIncorrectAnswer}
            />
          )}

          {nounMode === 'synonyms' && <NounSynonymFlashcards />}

          {nounMode === 'weakWords' && (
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
                  onCorrectAnswer={onCorrectAnswer}
                  onIncorrectAnswer={onIncorrectAnswer}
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
    </div>
  );
}
