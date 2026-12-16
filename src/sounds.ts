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
  vol = 0.12
) {
  const c = getCtx();
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, c.currentTime + start);
  g.gain.setValueAtTime(0, c.currentTime + start);
  g.gain.linearRampToValueAtTime(vol, c.currentTime + start + 0.012);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + start + dur);
  o.connect(g);
  g.connect(c.destination);
  o.start(c.currentTime + start);
  o.stop(c.currentTime + start + dur + 0.05);
}

/** Soft double-blip for generic button taps. */
export function playTap() {
  tone(540, 0, 0.08, 'triangle');
  tone(820, 0.055, 0.1, 'triangle', 0.1);
}

/** Airy noise sweep for the candle blow. */
export function playBlow() {
  const c = getCtx();
  const dur = 0.55;
  const buffer = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buffer;
  const filter = c.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1400, c.currentTime);
  filter.frequency.exponentialRampToValueAtTime(180, c.currentTime + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.28, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
  src.connect(filter);
  filter.connect(g);
  g.connect(c.destination);
  src.start();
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
  const c = getCtx();
  const dur = 0.18;
  const buffer = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const source = c.createBufferSource();
  const filter = c.createBiquadFilter();
  const gain = c.createGain();
  source.buffer = buffer;
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(2600, c.currentTime);
  filter.frequency.exponentialRampToValueAtTime(700, c.currentTime + dur);
  gain.gain.setValueAtTime(0.11, c.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(c.destination);
  source.start();
}

/** Cash-register ka-ching for a confirmed redeemed pass. */
export function playCashRegister() {
  tone(880, 0, 0.08, 'square', 0.08);
  tone(1175, 0.08, 0.1, 'square', 0.09);
  tone(1568, 0.18, 0.18, 'triangle', 0.13);
  tone(2093, 0.28, 0.28, 'sine', 0.1);
}

/** Fuller synthesized first verse of Happy Birthday for the photo reveal. */
export function playBirthdaySong() {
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
    start += duration + 0.035;
  });
}
