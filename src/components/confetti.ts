import confetti from 'canvas-confetti';
import { useRef } from 'react';

const COLORS = ['#ffd166', '#ff7e5f', '#f472b6', '#5eead4', '#a78bfa', '#ffffff'];

/** One short, capped burst (<= 80 particles). Fires and forgets. */
export default function fireConfetti(x = 0.5, y = 0.6, count = 70, colors = COLORS) {
  confetti({
    particleCount: Math.min(count, 80),
    spread: 75,
    scalar: 0.9,
    disableForReducedMotion: true,
    origin: { x, y },
    colors: COLORS,
    // canvas-confetti removes its own ticker ~3s after the last burst
  });
}

/** Hook that fires a single welcome burst shortly after mount. */
export function useWelcomeBurst(delayMs = 400, count = 60) {
  const fired = useRef(false);
  if (!fired.current) {
    fired.current = true;
    setTimeout(() => fireConfetti(0.5, 0.4, count), delayMs);
  }
}
