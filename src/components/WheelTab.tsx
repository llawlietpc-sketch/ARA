import { useRef, useState } from 'react';
import fireConfetti from './confetti';
import { playReveal, playTap } from '@/sounds';
import { WHEEL_PRIZES } from '@/birthdayConfig';

type Phase = 'idle' | 'spinning' | 'result';

export default function WheelTab() {
  const [rotation, setRotation] = useState(0);
  const [phase, setPhase] = useState<Phase>('idle');
  const [result, setResult] = useState<string | null>(null);
  const spinningRef = useRef(false);

  const count = WHEEL_PRIZES.length;
  const segment = 360 / count;

  const spin = () => {
    if (spinningRef.current) return;
    playTap();
    spinningRef.current = true;
    setPhase('spinning');
    setResult(null);

    const winnerIndex = Math.floor(Math.random() * count);
    const turns = 5 + Math.floor(Math.random() * 3);
    // Pointer sits at the top; land so the winning wedge centers under it.
    const winnerAngle = winnerIndex * segment + segment / 2;
    const target = rotation + turns * 360 + (360 - winnerAngle - (rotation % 360));

    setRotation(target);

    setTimeout(() => {
      spinningRef.current = false;
      setPhase('result');
      setResult(`${WHEEL_PRIZES[winnerIndex].emoji} ${WHEEL_PRIZES[winnerIndex].label}`);
      playReveal();
      fireConfetti(0.5, 0.5, 80);
    }, 4300);
  };

  const gradient = WHEEL_PRIZES.map(
    (p, i) => `${p.color} ${i * segment}deg ${(i + 1) * segment}deg`
  ).join(', ');

  return (
    <div className="flex flex-col items-center gap-6 px-5">
      <div className="pt-safe text-center">
        <p className="font-body text-[11px] font-bold uppercase tracking-[0.3em] text-coral-400/90">
          Dare Time
        </p>
        <h2 className="font-display mt-1 text-3xl font-bold text-paper">
          Spin the Dare Wheel (with friends) 🔥
        </h2>
        <p className="font-body mt-1.5 text-sm text-silver/70">
          No escaping. No excuses. The wheel decides your fate.
        </p>
      </div>

      <div className="relative mt-2 flex items-center justify-center">
        {/* Pointer */}
        <div className="absolute -top-2 z-10 h-0 w-0 border-x-[12px] border-t-[20px] border-x-transparent border-t-gold-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]" />
        <button
          onClick={spin}
          disabled={phase === 'spinning'}
          aria-label="Spin the wheel"
          className="relative block h-72 w-72 rounded-full border-8 border-gold-400/80 shadow-[0_0_50px_rgba(251,191,36,0.2)] transition-transform active:scale-95 sm:h-80 sm:w-80"
          style={{
            background: `conic-gradient(${gradient})`,
            transform: `rotate(${rotation}deg)`,
            transition: 'transform 4.2s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {WHEEL_PRIZES.map((p, i) => (
            <span
              key={p.label}
              className="absolute left-1/2 top-3 text-xl drop-shadow"
              style={{
                transform: `translateX(-50%) rotate(${i * segment + segment / 2}deg) translateY(0)`,
                transformOrigin: `50% ${136 - 12}px`,
              }}
            >
              {p.emoji}
            </span>
          ))}
          <span className="font-display absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-night-950 bg-gold-400 text-sm font-bold text-night-950">
            SPIN
          </span>
        </button>
      </div>

      <div className="flex min-h-[5.5rem] w-full max-w-sm flex-col items-center justify-center gap-3 text-center">
        {phase === 'result' && result && (
          <div className="animate-pop-in w-full rounded-2xl border border-gold-400/40 bg-night-800 p-5">
            <p className="font-body text-xs uppercase tracking-widest text-coral-400/90">
              Your dare
            </p>
            <p className="font-display mt-1 text-lg font-semibold text-paper">{result}</p>
          </div>
        )}
        {phase === 'spinning' && (
          <p className="font-body text-sm text-silver/60">Round and round...</p>
        )}
        {phase === 'idle' && (
          <p className="font-body text-sm text-silver/60">Tap the wheel to accept your dare</p>
        )}
        {phase !== 'spinning' && phase !== 'idle' && (
          <button
            onClick={spin}
            className="font-display rounded-xl bg-coral-500 px-8 py-3 font-semibold text-paper transition-transform duration-200 active:scale-95"
          >
            Spin Again
          </button>
        )}
      </div>
    </div>
  );
}
