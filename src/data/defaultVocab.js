import { A1_VOCAB } from './a1Vocab.js';
import { A2_VOCAB } from './a2Vocab.js';

export { A1_VOCAB } from './a1Vocab.js';
export { A2_VOCAB } from './a2Vocab.js';

export const DEFAULT_VOCAB = [...A1_VOCAB, ...A2_VOCAB];

export const ALL_SHEETS = Array.from(new Set(DEFAULT_VOCAB.map(v => v.sheet)));

export const LEVELS = ['ALL', 'A1', 'A2'];

export const LEVEL_METADATA = {
  ALL: {
    label: 'All Levels',
    shortLabel: 'ALL',
    desc: 'Full A1 + A2 vocabulary pool',
    badgeClass: 'bg-violet-100 dark:bg-violet-950/70 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800',
    activeBtnClass: 'bg-violet-600 text-white shadow-xs'
  },
  A1: {
    label: 'A1 Beginner',
    shortLabel: 'A1',
    desc: 'Foundational A1 German nouns & essentials',
    badgeClass: 'bg-sky-100 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800',
    activeBtnClass: 'bg-sky-600 text-white shadow-xs'
  },
  A2: {
    label: 'A2 Elementary',
    shortLabel: 'A2',
    desc: 'Expanded A2 vocabulary across 9 categories',
    badgeClass: 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    activeBtnClass: 'bg-emerald-600 text-white shadow-xs'
  }
};

/**
 * Returns available sheets for a specific level or all
 */
export function getSheetsForLevel(vocabList, level = 'ALL') {
  const filtered = level === 'ALL' ? vocabList : vocabList.filter(item => item.level === level);
  return Array.from(new Set(filtered.map(item => item.sheet)));
}
