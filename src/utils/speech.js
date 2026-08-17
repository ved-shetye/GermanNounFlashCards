/**
 * German Speech Synthesis Utility
 * Uses Web Speech API to pronounce German words.
 */

export function speakGerman(text) {
  if (!('speechSynthesis' in window)) return;

  window.speechSynthesis.cancel(); // Stop any ongoing speech

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'de-DE';
  utterance.rate = 0.9; // Slightly slower for clarity

  // Find German voice if available
  const voices = window.speechSynthesis.getVoices();
  const germanVoice = voices.find(v => v.lang.startsWith('de'));
  if (germanVoice) {
    utterance.voice = germanVoice;
  }

  window.speechSynthesis.speak(utterance);
}
