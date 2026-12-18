export type SoundEffectType =
  | 'drop'
  | 'ripple'
  | 'bubble'
  | 'page'
  | 'chime'
  | 'locked';

const SOUND_STORAGE_KEY = 'taste_reading_sound_enabled';

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;
let soundEnabled = true;

try {
  const saved = localStorage.getItem(SOUND_STORAGE_KEY);
  if (saved !== null) {
    soundEnabled = saved === 'true';
  }
} catch {
  soundEnabled = true;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.2);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

function playSingleDroplet(
  ctx: AudioContext,
  startTime: number,
  startFreq: number,
  endFreq: number,
  duration: number,
  volume: number
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const harmonic = ctx.createOscillator();
  const harmonicGain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(startFreq, startTime);
  osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.045);

  harmonic.type = 'sine';
  harmonic.frequency.setValueAtTime(startFreq * 2, startTime);
  harmonic.frequency.exponentialRampToValueAtTime(
    endFreq * 1.85,
    startTime + duration * 0.85
  );

  harmonicGain.gain.setValueAtTime(0.0001, startTime);
  harmonicGain.gain.linearRampToValueAtTime(volume * 0.24, startTime + 0.004);
  harmonicGain.gain.exponentialRampToValueAtTime(
    0.0001,
    startTime + duration * 0.9
  );

  osc.connect(gain);
  gain.connect(ctx.destination);
  harmonic.connect(harmonicGain);
  harmonicGain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.055);
  harmonic.start(startTime);
  harmonic.stop(startTime + duration + 0.02);
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
  } catch {
    // ignore storage errors
  }
  if (enabled) {
    playSound('drop');
  }
}

export function playSound(type: SoundEffectType = 'drop'): void {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  switch (type) {
    case 'drop': {
      const jitter = (Math.random() - 0.5) * 80;
      playSingleDroplet(
        ctx,
        now,
        460 + jitter,
        1180 + jitter * 1.5,
        0.075,
        0.13
      );
      break;
    }

    case 'ripple': {
      playSingleDroplet(ctx, now, 420, 920, 0.07, 0.11);
      playSingleDroplet(ctx, now + 0.065, 560, 1220, 0.075, 0.085);
      playSingleDroplet(ctx, now + 0.13, 720, 1480, 0.08, 0.06);
      break;
    }

    case 'bubble': {
      playSingleDroplet(ctx, now, 290, 790, 0.065, 0.14);
      playSingleDroplet(ctx, now + 0.05, 620, 1140, 0.05, 0.06);
      break;
    }

    case 'page': {
      const src = ctx.createBufferSource();
      src.buffer = getNoiseBuffer(ctx);

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(1.8, now);
      filter.frequency.setValueAtTime(1100, now);
      filter.frequency.exponentialRampToValueAtTime(2800, now + 0.11);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.0001, now);
      noiseGain.gain.linearRampToValueAtTime(0.085, now + 0.02);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

      src.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.14);

      // Soft warm paper settle tap
      const tap = ctx.createOscillator();
      const tapGain = ctx.createGain();
      tap.type = 'triangle';
      tap.frequency.setValueAtTime(175, now + 0.02);
      tap.frequency.exponentialRampToValueAtTime(85, now + 0.085);
      tapGain.gain.setValueAtTime(0.0001, now + 0.02);
      tapGain.gain.linearRampToValueAtTime(0.055, now + 0.03);
      tapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
      tap.connect(tapGain);
      tapGain.connect(ctx.destination);
      tap.start(now + 0.02);
      tap.stop(now + 0.1);
      break;
    }

    case 'chime': {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const t = now + idx * 0.065;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.095 - idx * 0.012, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.36);
      });
      break;
    }

    case 'locked': {
      [0, 0.09].forEach((offset, idx) => {
        const t = now + offset;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(idx === 0 ? 220 : 175, t);
        osc.frequency.exponentialRampToValueAtTime(
          idx === 0 ? 140 : 110,
          t + 0.075
        );
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.1, t + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.09);
      });
      break;
    }
  }
}
