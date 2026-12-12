export type KrillionSfxEvent =
  | 'submit'
  | 'submit_soft'
  | 'reject'
  | 'tierline'
  | 'sink'
  | 'land_small'
  | 'land_big'
  | 'krillion'
  | 'miss'
  | 'tick'
  | 'surface'
  | 'blub'
  | 'begin'
  | 'descend';

class KrillionAudioEngine {
  private ac: AudioContext | null = null;
  private sfxGain: GainNode | null = null;
  private muted: boolean = false;
  private listeners = new Set<() => void>();

  constructor() {
    try {
      this.muted = localStorage.getItem('krillion-muted') === '1';
    } catch {
      this.muted = false;
    }
  }

  isMuted(): boolean {
    return this.muted;
  }

  toggleMuted(): boolean {
    this.muted = !this.muted;
    try {
      localStorage.setItem('krillion-muted', this.muted ? '1' : '0');
    } catch {}
    if (this.sfxGain && this.ac) {
      this.sfxGain.gain.setValueAtTime(this.muted ? 0 : 0.75, this.ac.currentTime);
    }
    this.listeners.forEach(fn => fn());
    return this.muted;
  }

  subscribeMute(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  unlock(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ac || this.ac.state === 'closed') {
      try {
        this.ac = new AudioCtx();
        this.sfxGain = this.ac.createGain();
        this.sfxGain.gain.value = this.muted ? 0 : 0.75;
        this.sfxGain.connect(this.ac.destination);
      } catch {
        return null;
      }
    }
    if (this.ac.state === 'suspended') {
      this.ac.resume().catch(() => {});
    }
    return this.ac;
  }

  private env(gainNode: GainNode, start: number, attack: number, peak: number, dur: number) {
    gainNode.gain.setValueAtTime(0, start);
    gainNode.gain.linearRampToValueAtTime(peak, start + attack);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, start + attack + dur);
  }

  private tone(opts: {
    type?: OscillatorType;
    f0: number;
    f1?: number;
    dur?: number;
    a?: number;
    peak?: number;
    lp?: number;
    delay?: number;
  }) {
    if (!this.ac || !this.sfxGain || this.muted) return;
    const { type = 'sine', f0, f1, dur = 0.2, a = 0.005, peak = 0.3, lp, delay = 0 } = opts;
    const start = this.ac.currentTime + delay;
    const osc = this.ac.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, start);
    if (f1 !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(f1, 1), start + dur);
    }
    const g = this.ac.createGain();
    this.env(g, start, a, peak, dur);
    let head: AudioNode = osc;
    if (lp) {
      const filt = this.ac.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.value = lp;
      osc.connect(filt);
      head = filt;
    }
    head.connect(g);
    g.connect(this.sfxGain);
    osc.start(start);
    osc.stop(start + dur + a + 0.05);
  }

  private noise(opts: {
    dur?: number;
    lp?: number;
    hp?: number;
    peak?: number;
    a?: number;
    delay?: number;
    sweepTo?: number;
  }) {
    if (!this.ac || !this.sfxGain || this.muted) return;
    const { dur = 0.3, lp = 1200, hp, peak = 0.25, a = 0.003, delay = 0, sweepTo } = opts;
    const start = this.ac.currentTime + delay;
    const frames = Math.ceil(this.ac.sampleRate * (dur + 0.1));
    const buf = this.ac.createBuffer(1, frames, this.ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < frames; i++) data[i] = 2 * Math.random() - 1;
    const src = this.ac.createBufferSource();
    src.buffer = buf;
    const lpf = this.ac.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(lp, start);
    if (sweepTo) lpf.frequency.exponentialRampToValueAtTime(sweepTo, start + dur);
    src.connect(lpf);
    let head: AudioNode = lpf;
    if (hp) {
      const hpf = this.ac.createBiquadFilter();
      hpf.type = 'highpass';
      hpf.frequency.value = hp;
      lpf.connect(hpf);
      head = hpf;
    }
    const g = this.ac.createGain();
    this.env(g, start, a, peak, dur);
    head.connect(g);
    g.connect(this.sfxGain);
    src.start(start);
    src.stop(start + dur + 0.1);
  }

  private arp(freqs: number[], opts: { type?: OscillatorType; step?: number; dur?: number; peak?: number; lp?: number } = {}) {
    const { type = 'triangle', step = 0.12, dur = 0.5, peak = 0.16, lp } = opts;
    freqs.forEach((f0, idx) => this.tone({ type, f0, dur, peak, lp, delay: idx * step }));
  }

  play(event: KrillionSfxEvent) {
    if (this.muted) return;
    try {
      const ctx = this.unlock();
      if (!ctx || !this.sfxGain) return;
      switch (event) {
        case 'submit':
        case 'submit_soft':
          this.tone({ f0: 1150, dur: 0.16, a: 0.003, peak: event === 'submit_soft' ? 0.04 : 0.16 });
          break;
        case 'reject':
          this.noise({ dur: 0.22, lp: 420, peak: 0.2 });
          this.tone({ f0: 150, f1: 62, dur: 0.36, peak: 0.22, lp: 700 });
          break;
        case 'tierline':
          this.tone({ type: 'triangle', f0: 780, f1: 1560, dur: 0.07, peak: 0.13, lp: 2500 });
          break;
        case 'sink':
          this.tone({ f0: 1150, dur: 0.7, a: 0.01, peak: 0.1 });
          this.noise({ dur: 1.3, lp: 1400, sweepTo: 180, peak: 0.16 });
          this.tone({ f0: 300, f1: 60, dur: 1.3, peak: 0.1 });
          break;
        case 'land_small':
          this.tone({ f0: 140, f1: 70, dur: 0.25, peak: 0.28, lp: 600 });
          this.noise({ dur: 0.14, lp: 500, peak: 0.1 });
          break;
        case 'land_big':
          this.tone({ f0: 80, f1: 45, dur: 0.6, peak: 0.38 });
          this.noise({ dur: 0.7, lp: 900, sweepTo: 200, peak: 0.18, delay: 0.02 });
          this.tone({ type: 'triangle', f0: 523, dur: 0.4, peak: 0.09, delay: 0.15 });
          break;
        case 'krillion':
          this.tone({ f0: 60, f1: 40, dur: 1.2, peak: 0.34 });
          this.arp([784, 988, 1175, 1568], { step: 0.13, dur: 0.7, peak: 0.15, lp: 3000 });
          this.noise({ dur: 1.4, lp: 2500, hp: 1200, peak: 0.05, delay: 0.3 });
          break;
        case 'miss':
          this.tone({ f0: 220, f1: 52, dur: 0.7, peak: 0.24 });
          this.noise({ dur: 0.5, lp: 400, peak: 0.14, delay: 0.05 });
          break;
        case 'tick':
          this.tone({ f0: 880, dur: 0.07, peak: 0.16 });
          this.tone({ f0: 880, dur: 0.05, peak: 0.06, delay: 0.12 });
          break;
        case 'surface':
          this.noise({ dur: 1.6, lp: 300, sweepTo: 3000, peak: 0.16 });
          this.tone({ f0: 80, f1: 600, dur: 1.5, peak: 0.08 });
          break;
        case 'blub': {
          const pitch = 0.85 + 0.45 * Math.random();
          this.tone({ f0: 260 * pitch, f1: 720 * pitch, dur: 0.13, peak: 0.22, lp: 2200 });
          this.noise({ dur: 0.05, lp: 1800, hp: 700, peak: 0.05 });
          break;
        }
        case 'begin':
        case 'descend':
          this.noise({ dur: 1.1, lp: 2000, sweepTo: 240, peak: 0.15 });
          this.tone({ f0: 110, f1: 48, dur: 1.2, peak: 0.32 });
          this.tone({ type: 'triangle', f0: 784, dur: 0.5, peak: 0.12, lp: 3000 });
          this.tone({ type: 'triangle', f0: 523, dur: 0.75, peak: 0.12, lp: 3000, delay: 0.22 });
          break;
      }
    } catch {
      // Ignore WebAudio state errors
    }
  }
}

export const krillionAudio = new KrillionAudioEngine();
