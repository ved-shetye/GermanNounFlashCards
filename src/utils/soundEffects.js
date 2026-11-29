import confetti from 'canvas-confetti';

class SoundEffectsManager {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  }

  playCorrect() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.1); // E5
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.2); // G5

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.35);
    } catch (e) {
      console.warn('Audio play failed', e);
    }
  }

  playIncorrect() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now); // A3
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.2);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    } catch (e) {
      console.warn('Audio play failed', e);
    }
  }

  /**
   * Synthesizes a single punchy old-school mechanical typewriter keystroke:
   * sharp metal-on-platen clack + heavy cast-iron frame thump + steel linkage transient.
   */
  _triggerTypewriterHit(atTime, intensity = 1.0) {
    if (!this.ctx) return;
    const sampleRate = this.ctx.sampleRate;

    // 1. Sharp metal typebar slap (high-energy short noise burst)
    const slapLen = Math.floor(sampleRate * 0.022);
    const slapBuf = this.ctx.createBuffer(1, slapLen, sampleRate);
    const slapData = slapBuf.getChannelData(0);
    for (let i = 0; i < slapLen; i++) {
      slapData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (slapLen * 0.16));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = slapBuf;

    const hp = this.ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(2400 + (Math.random() * 900 - 450), atTime);
    hp.Q.setValueAtTime(1.1, atTime);

    const slapGain = this.ctx.createGain();
    slapGain.gain.setValueAtTime(0.36 * intensity, atTime);
    slapGain.gain.exponentialRampToValueAtTime(0.001, atTime + 0.022);

    noise.connect(hp);
    hp.connect(slapGain);
    slapGain.connect(this.ctx.destination);
    noise.start(atTime);
    noise.stop(atTime + 0.024);

    // 2. Heavy mechanical platen/chassis thump
    const thumpOsc = this.ctx.createOscillator();
    const thumpGain = this.ctx.createGain();
    thumpOsc.type = 'triangle';
    thumpOsc.frequency.setValueAtTime(210 + Math.random() * 45, atTime);
    thumpOsc.frequency.exponentialRampToValueAtTime(62, atTime + 0.022);

    thumpGain.gain.setValueAtTime(0.24 * intensity, atTime);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, atTime + 0.024);

    thumpOsc.connect(thumpGain);
    thumpGain.connect(this.ctx.destination);
    thumpOsc.start(atTime);
    thumpOsc.stop(atTime + 0.026);

    // 3. Brief metallic linkage click overtone
    const metalOsc = this.ctx.createOscillator();
    const metalGain = this.ctx.createGain();
    metalOsc.type = 'square';
    metalOsc.frequency.setValueAtTime(3800 + Math.random() * 800, atTime);
    metalOsc.frequency.exponentialRampToValueAtTime(1600, atTime + 0.008);

    metalGain.gain.setValueAtTime(0.055 * intensity, atTime);
    metalGain.gain.exponentialRampToValueAtTime(0.001, atTime + 0.009);

    metalOsc.connect(metalGain);
    metalGain.connect(this.ctx.destination);
    metalOsc.start(atTime);
    metalOsc.stop(atTime + 0.01);
  }

  /**
   * Classic mechanical typewriter margin bell "DING!"
   */
  _triggerTypewriterBell(atTime, volume = 0.08) {
    if (!this.ctx) return;
    [2240, 4480].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, atTime);

      gain.gain.setValueAtTime(volume / (idx + 1), atTime);
      gain.gain.exponentialRampToValueAtTime(0.0008, atTime + 0.34);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(atTime);
      osc.stop(atTime + 0.36);
    });
  }

  /**
   * Aggressive rapid old-school typewriter clatter (~1.18s) ending with a crisp return hit.
   */
  playFlipBoardSound() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => { });
      }

      const now = this.ctx.currentTime;
      const totalHits = 28;
      let offset = 0;

      for (let i = 0; i < totalHits; i++) {
        const step = 0.028 + ((i * 17) % 5) * 0.0045 + (i > 22 ? 0.014 : 0);
        const intensity = 0.78 + (i % 4 === 0 ? 0.32 : (i % 3) * 0.08);
        this._triggerTypewriterHit(now + offset, intensity);
        offset += step;
      }

      this._triggerTypewriterHit(now + offset + 0.03, 1.25);
      this._triggerTypewriterBell(now + offset + 0.04, 0.075);
    } catch (e) {
      console.warn('Audio play failed', e);
    }
  }

  /**
   * Fast aggressive typewriter burst + sharp bell ding when translation appears (~0.68s).
   */
  playRevealTranslationSound() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => { });
      }

      const now = this.ctx.currentTime;
      const totalHits = 14;
      let offset = 0;

      for (let i = 0; i < totalHits; i++) {
        const step = 0.034 + ((i * 13) % 4) * 0.005;
        const intensity = 0.8 + (i % 3 === 0 ? 0.25 : 0.05);
        this._triggerTypewriterHit(now + offset, intensity);
        offset += step;
      }

      this._triggerTypewriterHit(now + offset + 0.02, 1.15);
      this._triggerTypewriterBell(now + offset + 0.03, 0.085);
    } catch (e) {
      console.warn('Audio play failed', e);
    }
  }

  triggerConfetti() {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.warn('Confetti error', e);
    }
  }
}

export const sounds = new SoundEffectsManager();
