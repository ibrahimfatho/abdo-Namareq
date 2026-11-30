/**
 * Warm, clearly audible polyphonic Web Audio romantic wedding piano & harp
 * synthesizer used when no external track is configured or as an automatic
 * resilience fallback if an external audio/YouTube source cannot play.
 */
export class WeddingMusicSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private active = false;

  // Romantic F-major / D-minor wedding arpeggio sequence (frequencies in Hz)
  private readonly progression: Array<{
    bass: number;
    arpeggio: number[];
  }> = [
    // Fmaj7
    { bass: 174.61, arpeggio: [349.23, 440.0, 523.25, 659.25] },
    // C/E
    { bass: 164.81, arpeggio: [329.63, 392.0, 523.25, 659.25] },
    // Dm7
    { bass: 146.83, arpeggio: [293.66, 349.23, 440.0, 523.25] },
    // Bbmaj7
    { bass: 116.54, arpeggio: [233.08, 349.23, 440.0, 587.33] },
    // F/A
    { bass: 220.0, arpeggio: [349.23, 440.0, 523.25, 698.46] },
    // Gm7
    { bass: 196.0, arpeggio: [293.66, 349.23, 466.16, 587.33] },
    // C9sus4 -> C
    { bass: 130.81, arpeggio: [261.63, 329.63, 392.0, 523.25] },
    // Fmaj7 resolve
    { bass: 174.61, arpeggio: [349.23, 440.0, 523.25, 698.46] },
  ];

  public unlock(): void {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.24, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => undefined);
    }
  }

  public start(): boolean {
    if (typeof window === 'undefined') return false;
    this.unlock();
    if (!this.ctx || !this.masterGain) return false;

    if (this.active) return true;
    this.active = true;
    this.step = 0;

    this.playStep();
    this.timerId = window.setInterval(() => {
      this.playStep();
    }, 620);

    return true;
  }

  public stop(): void {
    this.active = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.ctx.state !== 'closed') {
      this.ctx.suspend().catch(() => undefined);
    }
  }

  public destroy(): void {
    this.stop();
    if (this.ctx && this.ctx.state !== 'closed') {
      this.ctx.close().catch(() => undefined);
    }
    this.ctx = null;
    this.masterGain = null;
  }

  private playStep(): void {
    if (!this.active || !this.ctx || !this.masterGain) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => undefined);
    }

    const chordIndex = Math.floor(this.step / 4) % this.progression.length;
    const noteIndex = this.step % 4;
    const chord = this.progression[chordIndex];
    const now = this.ctx.currentTime;

    // On beat 0 of every bar, play a warm sustained bass + soft pad
    if (noteIndex === 0) {
      this.triggerVoice(chord.bass, now, 2.5, 0.22, 'triangle', 700);
    }

    // Gentle piano/harp arpeggio melody note with subtle harmonic overtone
    const freq = chord.arpeggio[noteIndex];
    this.triggerVoice(freq, now, 1.9, 0.26, 'triangle', 2200);
    this.triggerVoice(freq * 2, now, 0.9, 0.055, 'sine', 3400);

    this.step += 1;
  }

  private triggerVoice(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    type: OscillatorType,
    cutoffHz: number,
  ): void {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoffHz, startTime);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(380, cutoffHz * 0.45),
      startTime + duration,
    );

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }
}
