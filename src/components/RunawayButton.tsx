import { useRef, useState } from 'react';
import fireConfetti from './confetti';
import ErrorAlert from './ErrorAlert';
import { playError } from '@/sounds';
import { REJECT_TOASTS } from '@/config';

interface Offset {
  x: number;
  y: number;
}

function randomToast(): string {
  return REJECT_TOASTS[Math.floor(Math.random() * REJECT_TOASTS.length)];
}

function randomOffset(): Offset {
  const margin = 24;
  const width = window.innerWidth;
  const height = window.innerHeight;
  return {
    x: margin + Math.random() * Math.max(width - margin * 2 - 230, 1),
    y: margin + Math.random() * Math.max(height - margin * 2 - 140, 1),
  };
}

export default function RunawayButton() {
  const [escaped, setEscaped] = useState<Offset | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const lastToast = useRef('');

  const dodge = () => {
    setEscaped(randomOffset());
    let next = randomToast();
    while (next === lastToast.current) next = randomToast();
    lastToast.current = next;
    setToast(next);
    playError();
    fireConfetti(0.5, 0.35, 30, ['#ef4444', '#ff7e5f', '#f97316', '#ffffff']);
  };

  return (
    <>
      <button
        onPointerEnter={dodge}
        onTouchStart={dodge}
        onClick={(e) => {
          e.preventDefault();
          dodge();
        }}
        className={`font-display z-30 rounded-full border-2 border-dashed border-red-500/70 bg-red-950/70 px-4 py-2.5 text-xs font-bold text-red-200 shadow-[0_0_20px_rgba(239,68,68,0.3)] ${
          escaped ? 'fixed' : 'self-center'
        }`}
        style={escaped ? { left: escaped.x, top: escaped.y, position: 'fixed' } : undefined}
      >
        🚫 Reject Birthday / Stay Same Age
      </button>
      {toast && <ErrorAlert message={toast} onDone={() => setToast(null)} />}
    </>
  );
}
