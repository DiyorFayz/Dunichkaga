// Web Audio API synthesizer for cheerful birthday sounds and music
// Completely self-contained, single-track singleton with no overlapping audio!

class SoundController {
  private ctx: AudioContext | null = null;
  private isBgmPlaying: boolean = false;
  private bgmTimeout: number | null = null;
  private activeTimeouts: Set<number> = new Set();
  private activeOscillators: Set<OscillatorNode> = new Set();

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  // Safe idempotent start for background music - STRICT SINGLETON
  public startBGM() {
    this.initCtx();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    // If already playing, DO NOT start another track!
    if (this.isBgmPlaying) {
      return;
    }

    this.isBgmPlaying = true;
    this.stopAllAudioNotes();
    this.playBirthdayMelody();
  }

  public stopBGM() {
    this.isBgmPlaying = false;
    this.stopAllAudioNotes();
  }

  private stopAllAudioNotes() {
    this.activeTimeouts.forEach(t => clearTimeout(t));
    this.activeTimeouts.clear();
    if (this.bgmTimeout) {
      clearTimeout(this.bgmTimeout);
      this.bgmTimeout = null;
    }
    this.activeOscillators.forEach(osc => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {}
    });
    this.activeOscillators.clear();
  }

  // Cute bubble / clay pop sound
  public playPop() {
    this.initCtx();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.1);

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.1);
    } catch {}
  }

  // Candle blow sound
  public playBlow() {
    this.initCtx();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const bufferSize = this.ctx.sampleRate * 0.6;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(600, now);
      filter.frequency.exponentialRampToValueAtTime(300, now + 0.6);
      filter.Q.value = 1.2;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      noise.start(now);
      noise.stop(now + 0.6);
    } catch {}
  }

  // Cheering and applause celebration sound
  public playApplause() {
    this.initCtx();
    if (!this.ctx) return;

    try {
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, idx) => {
        const now = this.ctx!.currentTime + idx * 0.08;
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.15, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);

        osc.start(now);
        osc.stop(now + 0.5);
      });
    } catch {}
  }

  // Sparkling magic chime sound
  public playMagicChime() {
    this.initCtx();
    if (!this.ctx) return;

    try {
      const notes = [659.25, 783.99, 880, 1046.5, 1318.51, 1567.98];
      notes.forEach((freq, i) => {
        const now = this.ctx!.currentTime + i * 0.08;
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);

        osc.start(now);
        osc.stop(now + 0.4);
      });
    } catch {}
  }

  private playBirthdayMelody() {
    if (!this.isBgmPlaying || !this.ctx) return;

    // Single track melody notes
    const melody: Array<{ freq: number; dur: number; pause: number }> = [
      { freq: 261.63, dur: 0.28, pause: 0.05 },
      { freq: 261.63, dur: 0.15, pause: 0.05 },
      { freq: 293.66, dur: 0.45, pause: 0.05 },
      { freq: 261.63, dur: 0.45, pause: 0.05 },
      { freq: 349.23, dur: 0.45, pause: 0.05 },
      { freq: 329.63, dur: 0.85, pause: 0.15 },

      { freq: 261.63, dur: 0.28, pause: 0.05 },
      { freq: 261.63, dur: 0.15, pause: 0.05 },
      { freq: 293.66, dur: 0.45, pause: 0.05 },
      { freq: 261.63, dur: 0.45, pause: 0.05 },
      { freq: 392.00, dur: 0.45, pause: 0.05 },
      { freq: 349.23, dur: 0.85, pause: 0.15 },

      { freq: 261.63, dur: 0.28, pause: 0.05 },
      { freq: 261.63, dur: 0.15, pause: 0.05 },
      { freq: 523.25, dur: 0.45, pause: 0.05 },
      { freq: 440.00, dur: 0.45, pause: 0.05 },
      { freq: 349.23, dur: 0.45, pause: 0.05 },
      { freq: 329.63, dur: 0.45, pause: 0.05 },
      { freq: 293.66, dur: 0.70, pause: 0.15 },

      { freq: 466.16, dur: 0.28, pause: 0.05 },
      { freq: 466.16, dur: 0.15, pause: 0.05 },
      { freq: 440.00, dur: 0.45, pause: 0.05 },
      { freq: 349.23, dur: 0.45, pause: 0.05 },
      { freq: 392.00, dur: 0.45, pause: 0.05 },
      { freq: 349.23, dur: 1.10, pause: 0.8 },
    ];

    let offset = 0;
    melody.forEach((item) => {
      const t = window.setTimeout(() => {
        this.activeTimeouts.delete(t);
        if (!this.isBgmPlaying || !this.ctx) return;

        try {
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(item.freq, now);

          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.10, now + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + item.dur);

          osc.connect(gain);
          gain.connect(this.ctx.destination);

          this.activeOscillators.add(osc);
          osc.start(now);
          osc.stop(now + item.dur);

          setTimeout(() => {
            this.activeOscillators.delete(osc);
          }, item.dur * 1000 + 50);
        } catch {}
      }, offset * 1000);

      this.activeTimeouts.add(t);
      offset += item.dur + item.pause;
    });

    // Auto-loop: continuously plays on its own
    this.bgmTimeout = window.setTimeout(() => {
      if (this.isBgmPlaying) {
        this.playBirthdayMelody();
      }
    }, (offset + 0.5) * 1000);
  }
}

export const sound = new SoundController();
