import React, { useState, useMemo, useRef } from 'react';
import {
  Table2,
  PenLine,
  Layers,
  Search,
  ChevronLeft,
  ChevronRight,
  Info,
  CopyCheck,
  Grid3X3,
  GitCompareArrows
} from 'lucide-react';
import { ALL_VERBS, VERB_TOPICS } from '../data/verbsData';
import VerbConjugationView from './VerbConjugationView';
import VerbTableDrillView from './VerbTableDrillView';
import VerbWorksheetView from './VerbWorksheetView';
import VerbFlashcardView from './VerbFlashcardView';
import VerbSynonymFlashcards from './VerbSynonymFlashcards';

const FEATURE_FILTERS = [
  { id: 'ALL', label: 'All Features' },
  { id: 'separable', label: 'Separable' },
  { id: 'reflexive', label: 'Reflexive' },
  { id: 'inseparable', label: 'Inseparable' },
  { id: 'modal', label: 'Modal Verbs' },
  { id: 'sein', label: 'Uses "sein"' }
];

export default function VerbsHub({ onCorrectAnswer, onIncorrectAnswer }) {
  const [subTab, setSubTab] = useState('table'); // 'table' | 'worksheet'
  const [selectedTopic, setSelectedTopic] = useState('ALL');
  const [selectedType, setSelectedType] = useState('ALL'); // 'ALL' | 'regular' | 'irregular'
  const [selectedFeature, setSelectedFeature] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [focusedVerb, setFocusedVerb] = useState(null);

  const topicScrollRef = useRef(null);

  const { regularCount, irregularCount } = useMemo(() => {
    let regular = 0;
    let irregular = 0;
    for (const v of ALL_VERBS) {
      if (v.type === 'regular') regular++;
      else irregular++;
    }
    return { regularCount: regular, irregularCount: irregular };
  }, []);

  const filteredVerbs = useMemo(() => {
    const cleanSearch = searchTerm.trim().toLowerCase();
    return ALL_VERBS.filter((verb) => {
      if (selectedTopic !== 'ALL' && verb.topic !== selectedTopic) return false;
      if (selectedType === 'regular' && verb.type !== 'regular') return false;
      if (selectedType === 'irregular' && verb.type === 'regular') return false;

      if (selectedFeature === 'separable' && !verb.isSeparable) return false;
      if (selectedFeature === 'reflexive' && !verb.isReflexive) return false;
      if (selectedFeature === 'inseparable' && !verb.isInseparable) return false;
      if (selectedFeature === 'modal' && verb.type !== 'modal') return false;
      if (selectedFeature === 'sein' && !verb.auxiliary.includes('sein')) return false;

      if (cleanSearch) {
        const hit =
          verb.infinitive.toLowerCase().includes(cleanSearch) ||
          verb.english.toLowerCase().includes(cleanSearch) ||
          verb.partizip2.toLowerCase().includes(cleanSearch);
        if (!hit) return false;
      }
      return true;
    });
  }, [selectedTopic, selectedType, selectedFeature, searchTerm]);

  const handlePracticeVerb = (verb) => {
    setFocusedVerb(verb);
    setSubTab('worksheet');
  };

  const handleDrillVerb = (verb) => {
    setFocusedVerb(verb);
    setSubTab('tableDrill');
  };

  const handleUseCombinedAll = () => {
    setSelectedTopic('ALL');
    setSelectedType('ALL');
    setSelectedFeature('ALL');
    setSearchTerm('');
    setFocusedVerb(null);
  };

  const isFiltered =
    selectedTopic !== 'ALL' ||
    selectedType !== 'ALL' ||
    selectedFeature !== 'ALL' ||
    searchTerm.trim() !== '';

  const scrollTopics = (delta) => {
    if (topicScrollRef.current) {
      topicScrollRef.current.scrollBy({ left: delta, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-5 min-w-0">
      {/* Verbs Sub-Navigation & Type Switcher */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 sm:p-4 shadow-xs space-y-4 min-w-0">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Sub-tab switcher */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 w-fit">
            <button
              type="button"
              onClick={() => setSubTab('table')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                subTab === 'table'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Table2 size={15} />
              <span>Conjugation Table</span>
            </button>

            <button
              type="button"
              onClick={() => setSubTab('tableDrill')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                subTab === 'tableDrill'
                  ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Grid3X3 size={15} />
              <span>Table Fill-Blanks</span>
            </button>

            <button
              type="button"
              onClick={() => setSubTab('worksheet')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                subTab === 'worksheet'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <PenLine size={15} />
              <span>Worksheet</span>
            </button>

            <button
              type="button"
              onClick={() => setSubTab('flashcards')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                subTab === 'flashcards'
                  ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <CopyCheck size={15} />
              <span>Flashcards</span>
            </button>

            <button
              type="button"
              onClick={() => setSubTab('synonyms')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                subTab === 'synonyms'
                  ? 'bg-white dark:bg-slate-900 text-violet-600 dark:text-violet-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <GitCompareArrows size={15} />
              <span>Synonyms & Usage</span>
            </button>
          </div>

          {/* Verb Type Filter + Search (for non-synonym tabs) */}
          {subTab !== 'synonyms' && (
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setSelectedType('ALL')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedType === 'ALL'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                All ({ALL_VERBS.length})
              </button>
              <button
                type="button"
                onClick={() => setSelectedType('regular')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedType === 'regular'
                    ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Regular ({regularCount})
              </button>
              <button
                type="button"
                onClick={() => setSelectedType('irregular')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedType === 'irregular'
                    ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Irregular ({irregularCount})
              </button>
            </div>

            {/* Search */}
            <div className="relative flex-1 sm:flex-initial sm:w-52">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search verb or meaning..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>
          </div>
          )}
        </div>

        {/* Topic Pills & Feature Filters (hidden in Synonyms view which has its own explorer) */}
        {subTab !== 'synonyms' && (
          <>
        {/* Topic Pills Carousel */}
        <div className="flex items-center gap-1 min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 mr-1 shrink-0">
            <Layers size={14} />
            <span className="hidden sm:inline">Topic:</span>
          </div>

          <button
            type="button"
            onClick={() => scrollTopics(-220)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
            title="Scroll Left"
          >
            <ChevronLeft size={16} />
          </button>

          <div
            ref={topicScrollRef}
            className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none flex-1 min-w-0 scroll-smooth"
          >
            <button
              type="button"
              onClick={() => setSelectedTopic('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                selectedTopic === 'ALL'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              All Topics ({ALL_VERBS.length})
            </button>

            {VERB_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                  selectedTopic === topic
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollTopics(220)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
            title="Scroll Right"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Grammar Feature Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-100 dark:border-slate-800">
          <span className="text-[11px] font-bold text-slate-400 mr-1">Filter:</span>
          {FEATURE_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSelectedFeature(f.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                selectedFeature === f.id
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
          </>
        )}
      </div>

      {/* Helpful info if user filters to Irregular before adding them */}
      {selectedType === 'irregular' && irregularCount === 0 && (
        <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-800 dark:text-amber-200">
          <Info size={18} className="text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Irregular verbs slot ready!</p>
            <p className="mt-0.5 opacity-90">
              No irregular verbs have been added yet. Whenever you add irregular verbs to{' '}
              <code className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 font-mono">
                src/data/irregularVerbs.js
              </code>
              , they will appear automatically in both the Conjugation Table and Practice Worksheet.
            </p>
          </div>
        </div>
      )}

      {/* Active Verbs Sub-View */}
      {subTab === 'table' && (
        <VerbConjugationView
          verbs={filteredVerbs}
          onPracticeVerb={handlePracticeVerb}
          onDrillVerb={handleDrillVerb}
        />
      )}

      {subTab === 'tableDrill' && (
        <VerbTableDrillView
          verbs={filteredVerbs}
          focusedVerb={focusedVerb}
          onClearFocusedVerb={() => setFocusedVerb(null)}
          onCorrectAnswer={onCorrectAnswer}
          onIncorrectAnswer={onIncorrectAnswer}
        />
      )}

      {subTab === 'worksheet' && (
        <VerbWorksheetView
          verbs={filteredVerbs}
          totalVerbsCount={ALL_VERBS.length}
          isFiltered={isFiltered}
          onUseCombinedAll={handleUseCombinedAll}
          focusedVerb={focusedVerb}
          onClearFocusedVerb={() => setFocusedVerb(null)}
          onCorrectAnswer={onCorrectAnswer}
          onIncorrectAnswer={onIncorrectAnswer}
        />
      )}

      {subTab === 'flashcards' && (
        <VerbFlashcardView
          verbs={filteredVerbs}
          onCorrectAnswer={onCorrectAnswer}
          onIncorrectAnswer={onIncorrectAnswer}
        />
      )}

      {subTab === 'synonyms' && (
        <VerbSynonymFlashcards />
      )}
    </div>
  );
}
