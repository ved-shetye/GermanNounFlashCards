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
   * Generates a tiny noise click buffer for authentic mechanical Solari flap snaps.
   */
  _triggerFlapSnap(atTime, volume = 0.14, centerFreq = 1800) {
    if (!this.ctx) return;
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * 0.018);
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      // Sharp exponential decay noise burst (like plastic flap hitting metal stop)
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.22));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(centerFreq, atTime);
    filter.Q.setValueAtTime(1.6, atTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, atTime);
    gain.gain.exponentialRampToValueAtTime(0.001, atTime + 0.02);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(atTime);
    noise.stop(atTime + 0.022);
  }

  /**
   * Mechanical Solari split-flap board shuffling clatter (~1.2s, matching slower scramble).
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
      const totalTicks = 22;
      let offset = 0;

      for (let i = 0; i < totalTicks; i++) {
        // Starts brisk, gently decelerates as flaps lock in
        const step = 0.042 + (i / totalTicks) * 0.028;
        const t = now + offset;
        const freq = 1550 + ((i * 197) % 650);
        const vol = 0.14 - (i / totalTicks) * 0.04;
        this._triggerFlapSnap(t, vol, freq);
        offset += step;
      }
    } catch (e) {
      console.warn('Audio play failed', e);
    }
  }

  /**
   * Mechanical flap ticks + soft settle tone when translation reveals (~0.7s).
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
      const totalTicks = 10;
      let offset = 0;

      for (let i = 0; i < totalTicks; i++) {
        const t = now + offset;
        this._triggerFlapSnap(t, 0.11, 1700 + (i % 3) * 220);
        offset += 0.055;
      }

      // Soft settle chime right as translation finishes locking in
      const chimeTime = now + offset + 0.02;
      const chimeOsc = this.ctx.createOscillator();
      const chimeGain = this.ctx.createGain();

      chimeOsc.type = 'sine';
      chimeOsc.frequency.setValueAtTime(587.33, chimeTime);
      chimeOsc.frequency.exponentialRampToValueAtTime(880, chimeTime + 0.1);

      chimeGain.gain.setValueAtTime(0.07, chimeTime);
      chimeGain.gain.exponentialRampToValueAtTime(0.001, chimeTime + 0.22);

      chimeOsc.connect(chimeGain);
      chimeGain.connect(this.ctx.destination);

      chimeOsc.start(chimeTime);
      chimeOsc.stop(chimeTime + 0.24);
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
