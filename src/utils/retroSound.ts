// Pure Web Audio API retro mobile sound synthesizer (DTMF, Nokia-era chimes, keypad ticks)

class RetroSoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(value: boolean): void {
    this.muted = value;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (!this.muted) {
      this.playKeypadTick();
    }
    return this.muted;
  }

  // Subtle mechanical plastic keypad click
  public playKeypadTick(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1150, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.032);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  // Authentic ITU-T DTMF keypad tone (keys 1, 2, 3)
  public playDtmf(key: 1 | 2 | 3): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const tones: Record<1 | 2 | 3, [number, number]> = {
      1: [697, 1209],
      2: [697, 1336],
      3: [697, 1477],
    };
    const [f1, f2] = tones[key];
    const now = ctx.currentTime;

    [f1, f2].forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    });
  }

  // Classic monophonic Nokia-style round selection chime
  public playRoundPick(slotIndex: 0 | 1 | 2, streak: number): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Gentle DTMF touch first
    const dtmfKey = (slotIndex + 1) as 1 | 2 | 3;
    this.playDtmf(dtmfKey);

    // Monophonic confirmation two-note chirp (subtle pitch lift with streak)
    const baseFreq = Math.min(880, 523.25 + Math.min(streak, 8) * 28);
    const notes = [
      { freq: baseFreq, start: 0.05, dur: 0.065 },
      { freq: baseFreq * 1.25, start: 0.115, dur: 0.095 },
    ];

    notes.forEach(({ freq, start, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(0.045, now + start);
      gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.01);
    });
  }

  // Mobile power-on greeting melody when starting a tournament
  public playStartTournament(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const melody = [
      { freq: 587.33, t: 0.0, d: 0.075 },   // D5
      { freq: 659.25, t: 0.08, d: 0.075 },  // E5
      { freq: 880.0, t: 0.16, d: 0.085 },   // A5
      { freq: 1174.66, t: 0.25, d: 0.17 },  // D6
    ];

    melody.forEach(({ freq, t, d }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, now + t);
      gain.gain.setValueAtTime(0.05, now + t);
      gain.gain.exponentialRampToValueAtTime(0.001, now + t + d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + d + 0.01);
    });
  }

  // Nostalgic 2000s retro ringtone fanfare on tournament victory
  public playVictoryFanfare(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const melody = [
      { freq: 659.25, t: 0.0, d: 0.1 },    // E5
      { freq: 587.33, t: 0.11, d: 0.1 },   // D5
      { freq: 739.99, t: 0.22, d: 0.14 },  // F#5
      { freq: 830.61, t: 0.37, d: 0.14 },  // G#5
      { freq: 1108.73, t: 0.52, d: 0.1 },  // C#6
      { freq: 987.77, t: 0.63, d: 0.1 },   // B5
      { freq: 1174.66, t: 0.74, d: 0.14 }, // D6
      { freq: 1318.51, t: 0.9, d: 0.36 },  // E6
    ];

    melody.forEach(({ freq, t, d }) => {
      const osc = ctx.createOscillator();
      const harm = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, now + t);

      harm.type = 'triangle';
      harm.frequency.setValueAtTime(freq * 0.5, now + t);

      gain.gain.setValueAtTime(0.055, now + t);
      gain.gain.exponentialRampToValueAtTime(0.001, now + t + d);

      osc.connect(gain);
      harm.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + t);
      harm.start(now + t);
      osc.stop(now + t + d + 0.02);
      harm.stop(now + t + d + 0.02);
    });
  }
}

export const retroSound = new RetroSoundEngine();
