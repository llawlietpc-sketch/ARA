import { useState } from 'react';
import fireConfetti from './confetti';
import { ROASTS } from '@/config';

export default function RoastGenerator() {
  const [index, setIndex] = useState<number | null>(null);
  const [rolling, setRolling] = useState(false);

  const generate = () => {
    if (rolling) return;
    setRolling(true);
    setIndex(null);

    const cycle = setInterval(() => {
      setIndex(Math.floor(Math.random() * ROASTS.length));
    }, 90);

    setTimeout(() => {
      clearInterval(cycle);
      setIndex(Math.floor(Math.random() * ROASTS.length));
      setRolling(false);
      fireConfetti(0.5, 0.55, 45);
    }, 900);
  };

  return (
    <div className="w-full max-w-sm rounded-3xl border border-coral-500/30 bg-night-800/80 p-5 text-center">
      <p className="font-display text-sm font-semibold uppercase tracking-widest text-coral-400">
        Friendship & North Pole Roast
      </p>
      <div className="my-4 flex min-h-[5.5rem] items-center justify-center">
        {index !== null && (
          <p
            key={`${index}-${ROASTS[index]}`}
            className="font-body animate-pop-in text-[15px] font-semibold leading-relaxed text-white"
          >
            {ROASTS[index]}
          </p>
        )}
        {rolling && (
          <p className="font-body text-sm text-white/50">
            Consulting the North Pole archives...
          </p>
        )}
        {index === null && !rolling && (
          <p className="font-body text-sm text-white/50">
            Press the button for a 100% honest birthday fact.
          </p>
        )}
      </div>
      <button
        onClick={generate}
        disabled={rolling}
        className="font-display w-full rounded-full bg-gradient-to-r from-coral-500 to-gold-500 px-5 py-3 text-sm font-semibold text-night-950 shadow-lg transition-transform duration-200 active:scale-95 disabled:opacity-50"
      >
        {rolling ? 'Rolling...' : 'Generate Honest Birthday Fact'}
      </button>
    </div>
  );
}
