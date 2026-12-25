// Gentle Web Audio API ambient Christmas music-box synthesizer.
// Never autoplays; only starts on explicit user interaction.

class ChristmasSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private noteIndex = 0;

  // Warm, gentle music-box melody notes (Hz) inspired by winter chimes
  private readonly melody: Array<{ freq: number; dur: number }> = [
    { freq: 523.25, dur: 0.7 }, // C5
    { freq: 659.25, dur: 0.7 }, // E5
    { freq: 783.99, dur: 1.0 }, // G5
    { freq: 659.25, dur: 0.7 }, // E5
    { freq: 587.33, dur: 0.7 }, // D5
    { freq: 659.25, dur: 0.7 }, // E5
    { freq: 523.25, dur: 1.4 }, // C5
    { freq: 392.0, dur: 0.7 },  // G4
    { freq: 493.88, dur: 0.7 }, // B4
    { freq: 587.33, dur: 1.0 }, // D5
    { freq: 659.25, dur: 0.7 }, // E5
    { freq: 587.33, dur: 0.7 }, // D5
    { freq: 523.25, dur: 1.6 }, // C5
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.14;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  private playBellNote(freq: number, duration: number, volume = 0.25): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master || !this.isPlaying) return;

    const now = ctx.currentTime;

    // Fundamental sine + soft harmonic overtone for celesta/music-box feel
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.12, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.9);

    osc1.connect(noteGain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(master);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 1.0);
    osc2.stop(now + duration + 1.0);
  }

  private scheduleNextNote = (): void => {
    if (!this.isPlaying) return;
    const step = this.melody[this.noteIndex % this.melody.length];
    this.playBellNote(step.freq, step.dur, 0.22);
    this.noteIndex += 1;

    this.timerId = window.setTimeout(this.scheduleNextNote, step.dur * 1000);
  };

  public start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (this.isPlaying) return true;

    this.isPlaying = true;
    this.scheduleNextNote();
    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  public playSparkleChime(): void {
    if (!this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const sparkleNotes = [783.99, 987.77, 1174.66, 1567.98];
    sparkleNotes.forEach((freq, i) => {
      window.setTimeout(() => {
        if (this.isPlaying) {
          this.playBellNote(freq, 0.45, 0.16);
        }
      }, i * 85);
    });
  }
}

export const soundscape = new ChristmasSoundscape();
