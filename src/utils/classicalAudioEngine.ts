// Built-in Web Audio API Indian Classical Ambient Synthesizer + Tactile Brass Click & Slide Chime SFX

class ClassicalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOscillators: OscillatorNode[] = [];
  private melodyTimer: number | null = null;
  private htmlAudio: HTMLAudioElement | null = null;
  private playing = false;
  private customUrl = '';

  // Raga Bhupali pentatonic frequencies (D4 root: Sa, Re, Ga, Pa, Dha, Sa')
  private readonly scaleNotes = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25];
  private stepIndex = 0;

  public configure(customAudioUrl: string) {
    const nextUrl = customAudioUrl.trim();
    if (this.htmlAudio && this.customUrl !== nextUrl) {
      this.htmlAudio.pause();
      this.htmlAudio = null;
    }
    this.customUrl = nextUrl;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  // Soft warm brass tap for button & tab clicks
  public playBrassTap() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.075, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.085);
    gain.connect(ctx.destination);

    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(740, now);
    osc1.frequency.exponentialRampToValueAtTime(420, now + 0.07);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1480, now);

    const p2Gain = ctx.createGain();
    p2Gain.gain.setValueAtTime(0.25, now);

    osc1.connect(gain);
    osc2.connect(p2Gain);
    p2Gain.connect(gain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.09);
    osc2.stop(now + 0.09);
  }

  // Gentle santoor/harp two-note chime when moving between slides
  public playSlideChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [587.33, 880.0]; // D5 -> A5

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.075;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.055, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0006, t + 0.36);

      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  }

  public playTempleBell() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const bellGain = ctx.createGain();
    bellGain.gain.setValueAtTime(0.001, now);
    bellGain.gain.exponentialRampToValueAtTime(0.14, now + 0.02);
    bellGain.gain.exponentialRampToValueAtTime(0.0008, now + 3.2);
    bellGain.connect(ctx.destination);

    const partials = [
      { freq: 528, gain: 0.6 },
      { freq: 1056, gain: 0.3 },
      { freq: 1588, gain: 0.16 },
      { freq: 2112, gain: 0.08 },
    ];

    partials.forEach(({ freq, gain }) => {
      const osc = ctx.createOscillator();
      const pGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      pGain.gain.setValueAtTime(gain, now);
      osc.connect(pGain);
      pGain.connect(bellGain);
      osc.start(now);
      osc.stop(now + 3.3);
    });
  }

  public start() {
    if (this.playing) return;
    this.playing = true;

    if (this.customUrl) {
      if (!this.htmlAudio) {
        this.htmlAudio = new Audio(this.customUrl);
        this.htmlAudio.loop = true;
        this.htmlAudio.volume = 0.35;
      }
      void this.htmlAudio.play().catch(() => {
        this.startSynthesizer();
      });
      return;
    }

    this.startSynthesizer();
  }

  private startSynthesizer() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    this.masterGain = ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, now);
    this.masterGain.gain.linearRampToValueAtTime(0.22, now + 1.4);

    const warmFilter = ctx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.setValueAtTime(1100, now);
    warmFilter.connect(this.masterGain);
    this.masterGain.connect(ctx.destination);

    const droneFreqs = [
      { freq: 146.83, type: 'sine' as OscillatorType, level: 0.2 },
      { freq: 220.0, type: 'triangle' as OscillatorType, level: 0.08 },
      { freq: 293.66, type: 'sine' as OscillatorType, level: 0.09 },
    ];

    this.droneOscillators = droneFreqs.map(({ freq, type, level }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(level, now);
      osc.connect(gain);
      gain.connect(warmFilter);
      osc.start(now);
      return osc;
    });

    const phrasePattern = [0, 1, 2, 4, 2, 1, 0, 4, 5, 4, 2, 0];
    const scheduleNextNote = () => {
      if (!this.playing || !this.ctx || !this.masterGain) return;
      const t = this.ctx.currentTime;
      const noteIdx = phrasePattern[this.stepIndex % phrasePattern.length];
      const freq = this.scaleNotes[noteIdx];
      this.stepIndex += 1;

      const fluteOsc = this.ctx.createOscillator();
      const fluteGain = this.ctx.createGain();
      fluteOsc.type = 'sine';
      fluteOsc.frequency.setValueAtTime(freq * 0.985, t);
      fluteOsc.frequency.linearRampToValueAtTime(freq, t + 0.18);

      fluteGain.gain.setValueAtTime(0.0001, t);
      fluteGain.gain.linearRampToValueAtTime(0.11, t + 0.35);
      fluteGain.gain.exponentialRampToValueAtTime(0.001, t + 1.85);

      fluteOsc.connect(fluteGain);
      fluteGain.connect(this.masterGain);
      fluteOsc.start(t);
      fluteOsc.stop(t + 1.9);

      if (this.stepIndex % 3 === 0) {
        const sitarOsc = this.ctx.createOscillator();
        const sitarGain = this.ctx.createGain();
        sitarOsc.type = 'triangle';
        sitarOsc.frequency.setValueAtTime(freq * 2, t + 0.12);
        sitarGain.gain.setValueAtTime(0.0001, t + 0.12);
        sitarGain.gain.linearRampToValueAtTime(0.045, t + 0.15);
        sitarGain.gain.exponentialRampToValueAtTime(0.0005, t + 1.25);
        sitarOsc.connect(sitarGain);
        sitarGain.connect(this.masterGain);
        sitarOsc.start(t + 0.12);
        sitarOsc.stop(t + 1.3);
      }

      const nextIntervalMs = this.stepIndex % 4 === 0 ? 2200 : 1450;
      this.melodyTimer = window.setTimeout(scheduleNextNote, nextIntervalMs);
    };

    this.melodyTimer = window.setTimeout(scheduleNextNote, 500);
  }

  public stop() {
    this.playing = false;

    if (this.melodyTimer !== null) {
      window.clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }

    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    }

    const oscs = this.droneOscillators;
    this.droneOscillators = [];
    window.setTimeout(() => {
      oscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore already stopped oscillators
        }
      });
    }, 400);
  }

  public isPlaying() {
    return this.playing;
  }
}

export const audioEngine = new ClassicalAudioEngine();
