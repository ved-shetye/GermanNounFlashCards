/**
 * German Speech Synthesis & Recognition Utilities
 * Uses Web Speech API to pronounce German text and verify spoken German.
 */

function pickBestVoice(voices, langPrefix = 'de') {
  const candidates = voices.filter((v) => v.lang?.toLowerCase().startsWith(langPrefix.toLowerCase()));
  if (candidates.length === 0) return null;

  const preferredKeywords = ['natural', 'online', 'google', 'katja', 'conrad', 'anna', 'helena', 'markus'];
  for (const kw of preferredKeywords) {
    const hit = candidates.find((v) => v.name?.toLowerCase().includes(kw));
    if (hit) return hit;
  }

  return candidates.find((v) => v.lang.toLowerCase() === 'de-de') || candidates[0];
}

export function speakGerman(text, rate = 0.92) {
  if (!('speechSynthesis' in window) || !text) return;

  window.speechSynthesis.cancel();

  const speakNow = () => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = rate;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const bestVoice = pickBestVoice(voices, 'de');
    if (bestVoice) {
      utterance.voice = bestVoice;
    }

    window.speechSynthesis.speak(utterance);
  };

  if (window.speechSynthesis.getVoices().length > 0) {
    speakNow();
  } else {
    const handleVoices = () => {
      window.speechSynthesis.removeEventListener('voiceschanged', handleVoices);
      speakNow();
    };
    window.speechSynthesis.addEventListener('voiceschanged', handleVoices);
    // Fallback if browser never fires voiceschanged
    setTimeout(speakNow, 80);
  }
}

export function isSpeechRecognitionSupported() {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function createGermanRecognizer({ onInterim, onResult, onError, onEnd }) {
  if (!isSpeechRecognitionSupported()) return null;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  recognition.lang = 'de-DE';
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 5;

  recognition.onresult = (event) => {
    let interim = '';
    const finalTranscripts = [];

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];
      if (result.isFinal) {
        for (let alt = 0; alt < result.length; alt++) {
          const text = result[alt]?.transcript?.trim();
          if (text) finalTranscripts.push(text);
        }
      } else {
        interim += result[0]?.transcript || '';
      }
    }

    if (interim && onInterim) onInterim(interim.trim());
    if (finalTranscripts.length > 0 && onResult) onResult(finalTranscripts);
  };

  recognition.onerror = (event) => {
    if (onError) onError(event.error || 'unknown');
  };

  recognition.onend = () => {
    if (onEnd) onEnd();
  };

  return recognition;
}

/**
 * Normalizes German text for fair pronunciation / transcript comparison.
 */
export function normalizeGermanSpeech(text = '') {
  return text
    .toLowerCase()
    .replace(/geht's/g, 'geht es')
    .replace(/gehts/g, 'geht es')
    .replace(/wie geht's/g, 'wie geht es')
    .replace(/ß/g, 'ss')
    .replace(/[„“"‚‘'’.,!?;:()…—–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function wordMatches(expectedWord, spokenWords) {
  if (spokenWords.includes(expectedWord)) return true;
  // Allow close phonetic/inflection match for longer words (e.g. Tschüs vs Tschüss)
  return spokenWords.some((sw) => {
    const maxLen = Math.max(expectedWord.length, sw.length);
    if (maxLen <= 2) return expectedWord === sw;
    const dist = levenshtein(expectedWord, sw);
    return dist <= (maxLen >= 7 ? 2 : 1);
  });
}

/**
 * Compares spoken recognition alternatives against one or more accepted German targets.
 * Returns { bestTranscript, matchedTarget, score, passed, wordResults: [{ word, matched }] }
 */
export function evaluateSpokenGerman(transcripts, targets) {
  const spokenList = Array.isArray(transcripts) ? transcripts : [transcripts];
  const targetList = Array.isArray(targets) ? targets : [targets];

  let bestEval = null;

  for (const rawSpoken of spokenList) {
    const normSpoken = normalizeGermanSpeech(rawSpoken);
    const spokenWords = normSpoken ? normSpoken.split(' ') : [];

    for (const rawTarget of targetList) {
      const normTarget = normalizeGermanSpeech(rawTarget);
      const targetWords = normTarget ? normTarget.split(' ') : [];
      if (targetWords.length === 0) continue;

      const wordResults = targetWords.map((w) => ({
        word: w,
        matched: wordMatches(w, spokenWords)
      }));

      const matchedCount = wordResults.filter((wr) => wr.matched).length;
      const wordRatio = matchedCount / targetWords.length;

      const maxChars = Math.max(normSpoken.length, normTarget.length, 1);
      const charScore = Math.max(0, 1 - levenshtein(normSpoken, normTarget) / maxChars);

      const combinedScore = Math.round((wordRatio * 0.7 + charScore * 0.3) * 100);
      const exactMatch = normSpoken === normTarget || wordRatio === 1;
      const finalScore = exactMatch ? Math.max(combinedScore, 95) : combinedScore;

      if (!bestEval || finalScore > bestEval.score) {
        bestEval = {
          bestTranscript: rawSpoken,
          matchedTarget: rawTarget,
          score: Math.min(100, finalScore),
          passed: finalScore >= 75 || wordRatio >= 0.8,
          wordResults
        };
      }
    }
  }

  return bestEval || {
    bestTranscript: spokenList[0] || '',
    matchedTarget: targetList[0] || '',
    score: 0,
    passed: false,
    wordResults: []
  };
}
