/**
 * Tiny WebAudio sound engine — no audio files, works fully offline.
 * All sounds are synthesized on demand, only after a user gesture.
 */

let ctx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!ctx) {
    const AC =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(
  freq: number,
  start: number,
  dur: number,
  type: OscillatorType = 'sine',
  vol = 0.12,
  slideToFreq?: number
) {
  const c = getCtx();
  const o = c.createOscillator();
  const g = c.createGain();
  const t0 = c.currentTime + start;
  const attack = Math.min(0.012, dur * 0.25);

  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (slideToFreq && slideToFreq > 0) {
    o.frequency.exponentialRampToValueAtTime(slideToFreq, t0 + dur);
  }

  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

  o.connect(g);
  g.connect(c.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

function noiseBurst(
  start: number,
  dur: number,
  filterType: BiquadFilterType,
  freqStart: number,
  freqEnd: number,
  vol: number,
  q = 1
) {
  const c = getCtx();
  const sampleCount = Math.max(1, Math.floor(c.sampleRate * dur));
  const buffer = c.createBuffer(1, sampleCount, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const src = c.createBufferSource();
  src.buffer = buffer;

  const filter = c.createBiquadFilter();
  filter.type = filterType;
  filter.Q.setValueAtTime(q, c.currentTime + start);
  filter.frequency.setValueAtTime(freqStart, c.currentTime + start);
  filter.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), c.currentTime + start + dur);

  const g = c.createGain();
  const t0 = c.currentTime + start;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.01, dur * 0.2));
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

  src.connect(filter);
  filter.connect(g);
  g.connect(c.destination);
  src.start(t0);
  src.stop(t0 + dur + 0.03);
}

/** Soft double-blip for generic button taps. */
export function playTap() {
  tone(540, 0, 0.08, 'triangle');
  tone(820, 0.055, 0.1, 'triangle', 0.1);
}

/** Airy noise sweep for the candle blow. */
export function playBlow() {
  noiseBurst(0, 0.55, 'lowpass', 1400, 180, 0.28, 1);
}

/** Harsh two-tone buzzer for the ERROR 404 alert. */
export function playError() {
  tone(196, 0, 0.16, 'square', 0.09);
  tone(147, 0.17, 0.24, 'square', 0.09);
}

/** Cheerful ascending arpeggio for reveals and prizes. */
export function playReveal() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.2, 'triangle'));
}

/** Quick metallic foil scratch sound for a newly revealed pass. */
export function playScratch() {
  noiseBurst(0, 0.18, 'bandpass', 2600, 700, 0.11, 1.5);
}

/** Cash-register ka-ching for a confirmed redeemed pass. */
export function playCashRegister() {
  tone(880, 0, 0.08, 'square', 0.08);
  tone(1175, 0.08, 0.1, 'square', 0.09);
  tone(1568, 0.18, 0.18, 'triangle', 0.13);
  tone(2093, 0.28, 0.28, 'sine', 0.1);
}

/** Pop + sparkle sweep for festive confetti bursts. */
export function playConfettiPop() {
  noiseBurst(0, 0.07, 'highpass', 900, 3200, 0.16, 0.8);
  tone(320, 0, 0.09, 'sine', 0.12, 760);
  [988, 1318, 1760].forEach((f, idx) => {
    tone(f, 0.05 + idx * 0.045, 0.14, 'triangle', 0.06);
  });
}

/** Vault lock tumble and unlock chime for the secret vault. */
export function playVaultUnlock() {
  tone(165, 0, 0.22, 'sawtooth', 0.05, 110);
  noiseBurst(0.08, 0.09, 'bandpass', 1800, 2400, 0.09, 2.5);
  [440, 554.37, 659.25, 880].forEach((f, idx) => {
    tone(f, 0.18 + idx * 0.065, 0.24, 'triangle', 0.085);
  });
}

/** Short building roll for suspenseful roasts or fake alerts. */
export function playDrumroll() {
  const hits = 10;
  let offset = 0;
  for (let i = 0; i < hits; i++) {
    const stepDur = Math.max(0.032, 0.085 - i * 0.005);
    const vol = 0.04 + (i / hits) * 0.1;
    const pitch = 220 + i * 28;
    noiseBurst(offset, stepDur * 0.85, 'bandpass', pitch * 4, pitch * 2.5, vol, 1.2);
    tone(pitch, offset, stepDur * 0.6, 'triangle', vol * 0.45);
    offset += stepDur + 0.015;
  }
}

/** Fuller synthesized first verse of Happy Birthday with optional soft harmony. */
export function playBirthdaySong(withHarmony = true) {
  const melody: ReadonlyArray<readonly [number, number]> = [
    [392, 0.2],
    [392, 0.2],
    [440, 0.4],
    [392, 0.4],
    [523, 0.4],
    [494, 0.7],
    [392, 0.2],
    [392, 0.2],
    [440, 0.4],
    [392, 0.4],
    [587, 0.4],
    [523, 0.7],
    [392, 0.2],
    [392, 0.2],
    [784, 0.4],
    [659, 0.4],
    [523, 0.4],
    [494, 0.4],
    [440, 0.7],
    [698, 0.2],
    [698, 0.2],
    [659, 0.4],
    [523, 0.4],
    [587, 0.4],
    [523, 0.85],
  ];
  let start = 0;
  melody.forEach(([frequency, duration]) => {
    tone(frequency, start, duration, 'triangle', 0.08);
    if (withHarmony) {
      // Soft octave-below cushion keeps the melody warm without harshness
      tone(frequency * 0.5, start, duration, 'sine', 0.035);
    }
    start += duration + 0.035;
  });
}