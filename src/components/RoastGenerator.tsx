import { useState } from 'react';
import fireConfetti from './confetti';
import { playTap } from '@/sounds';
import { ROASTS } from '@/birthdayConfig';

export default function RoastGenerator() {
  const [index, setIndex] = useState<number | null>(null);
  const [rolling, setRolling] = useState(false);

  const generate = () => {
    if (rolling) return;
    playTap();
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
    <div className="w-full max-w-sm rounded-2xl border border-night-600 bg-night-800 p-5 text-center">
      <p className="font-display text-sm font-semibold uppercase tracking-widest text-coral-400">
        FUNN FACTS AND JOKES (AI is responsible for santa joke ,not me)
      </p>
      <div className="my-4 flex min-h-[5.5rem] items-center justify-center">
        {index !== null && (
          <p
            key={`${index}-${ROASTS[index]}`}
            className="font-body animate-pop-in text-[15px] font-semibold leading-relaxed text-paper"
          >
            {ROASTS[index]}
          </p>
        )}
        {rolling && (
          <p className="font-body text-sm text-silver/60">
            Consulting the North Pole archives...
          </p>
        )}
        {index === null && !rolling && (
          <p className="font-body text-sm text-silver/60">
            Press the button for a 100% honest birthday fact.
          </p>
        )}
      </div>
      <button
        onClick={generate}
        disabled={rolling}
        className="font-display w-full rounded-xl bg-coral-500 px-5 py-3 text-sm font-semibold text-paper transition-transform duration-200 active:scale-95 disabled:opacity-50"
      >
        {rolling ? 'Rolling...' : 'Generate Honest Birthday Fact'}
      </button>
    </div>
  );
}
