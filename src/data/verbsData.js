import { REGULAR_VERBS } from './regularVerbs.js';
import { IRREGULAR_VERBS } from './irregularVerbs.js';

export const PRONOUNS = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];

const HABEN_PRAESENS = {
  ich: 'habe',
  du: 'hast',
  'er/sie/es': 'hat',
  wir: 'haben',
  ihr: 'habt',
  'sie/Sie': 'haben'
};

const SEIN_PRAESENS = {
  ich: 'bin',
  du: 'bist',
  'er/sie/es': 'ist',
  wir: 'sind',
  ihr: 'seid',
  'sie/Sie': 'sind'
};

const REFLEXIVE_PRONOUNS = {
  ich: 'mich',
  du: 'dich',
  'er/sie/es': 'sich',
  wir: 'uns',
  ihr: 'euch',
  'sie/Sie': 'sich'
};

function parseSeparablePrefix(features = '') {
  const match = features.match(/separable\s*\(([^)]+)\)/i);
  return match ? match[1].trim() : null;
}

/**
 * Computes the base verb stem for display in worksheets and tables.
 * Example: 'aufwachen' -> 'wach- (auf-)', 'arbeiten' -> 'arbeit-', 'sich freuen' -> 'freu-'
 */
export function extractVerbStem(infinitive, features = '') {
  let clean = infinitive
    .replace(/^sich\s+/i, '')
    .replace(/\s*\([^)]*\)\s*/g, '')
    .trim();

  if (clean.includes(' ')) {
    const parts = clean.split(' ');
    clean = parts[parts.length - 1];
  }

  const sepPrefix = parseSeparablePrefix(features);
  const rawPrefix = sepPrefix ? sepPrefix.replace(/-$/, '') : '';
  if (rawPrefix && clean.toLowerCase().startsWith(rawPrefix.toLowerCase())) {
    clean = clean.slice(rawPrefix.length);
  }

  let stem = clean;
  if (stem.endsWith('en')) {
    stem = stem.slice(0, -2);
  } else if (stem.endsWith('n')) {
    stem = stem.slice(0, -1);
  }

  return `${stem}-`;
}

/**
 * Builds Perfekt conjugation map across all 6 pronouns.
 */
export function buildPerfektForms(verb) {
  const { auxiliary, partizip2, features = '' } = verb;
  const isReflexive = features.toLowerCase().includes('reflexive');
  const forms = {};

  if (!partizip2 || partizip2 === '—') {
    for (const pronoun of PRONOUNS) {
      forms[pronoun] = '—';
    }
    return forms;
  }

  for (const pronoun of PRONOUNS) {
    const refl = isReflexive ? `${REFLEXIVE_PRONOUNS[pronoun]} ` : '';
    if (auxiliary === 'sein') {
      forms[pronoun] = `${SEIN_PRAESENS[pronoun]} ${refl}${partizip2}`;
    } else if (auxiliary === 'sein/haben') {
      forms[pronoun] = `${SEIN_PRAESENS[pronoun]}/${HABEN_PRAESENS[pronoun]} ${refl}${partizip2}`;
    } else {
      forms[pronoun] = `${HABEN_PRAESENS[pronoun]} ${refl}${partizip2}`;
    }
  }

  return forms;
}

function enrichVerb(raw, idx) {
  const features = raw.features || '';
  const separablePrefix = parseSeparablePrefix(features);
  const isSeparable = Boolean(separablePrefix);
  const isReflexive = features.toLowerCase().includes('reflexive') || raw.infinitive.startsWith('sich ');
  const isInseparable = features.toLowerCase().includes('inseparable');
  const stem = extractVerbStem(raw.infinitive, features);

  return {
    ...raw,
    id: `verb_${idx}_${raw.infinitive.replace(/[^a-zA-Z0-9äöüÄÖÜß]/g, '_')}`,
    stem,
    separablePrefix,
    isSeparable,
    isReflexive,
    isInseparable,
    perfekt: raw.perfekt || buildPerfektForms(raw)
  };
}

export const ALL_VERBS = [...REGULAR_VERBS, ...IRREGULAR_VERBS].map(enrichVerb);

export const VERB_TOPICS = Array.from(new Set(ALL_VERBS.map((v) => v.topic)));

export const VERB_TYPES = [
  { id: 'ALL', label: 'All Verbs' },
  { id: 'regular', label: 'Regular' },
  { id: 'irregular', label: 'Irregular' }
];

export { HABEN_PRAESENS, SEIN_PRAESENS, REFLEXIVE_PRONOUNS };
