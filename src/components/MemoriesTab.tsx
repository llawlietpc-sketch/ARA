import { useState } from 'react';
import fireConfetti from './confetti';
import { MEMORIES, type Memory } from '@/config';

function MemoryCard({ memory }: { memory: Memory }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      onClick={() => {
        setFlipped((f) => !f);
        if (!flipped) fireConfetti(0.5, 0.7, 50);
      }}
      className="group h-56 w-full max-w-sm text-left"
      style={{ perspective: '1000px' }}
      aria-label={flipped ? `Memory: ${memory.title}` : 'Tap to reveal memory'}
    >
      <div
        className="relative h-full w-full transition-transform duration-500"
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl border border-gold-400/25 bg-gradient-to-br from-night-700 to-night-800 p-6 shadow-lg"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <span className="text-5xl transition-transform duration-300 group-hover:scale-110">
            {memory.emoji}
          </span>
          <p className="font-display text-center text-lg font-semibold text-white">
            {memory.title}
          </p>
          <p className="font-body text-xs uppercase tracking-widest text-gold-400/80">
            Tap to reveal
          </p>
        </div>
        {/* Back */}
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-coral-500/40 bg-gradient-to-br from-coral-600/90 to-night-800 p-6 shadow-lg"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <p className="font-body text-[15px] leading-relaxed text-white">
            {memory.caption}
          </p>
          <p className="font-body text-right text-xs font-bold uppercase tracking-widest text-gold-300">
            {memory.date}
          </p>
        </div>
      </div>
    </button>
  );
}

export default function MemoriesTab() {
  return (
    <div className="flex flex-col items-center gap-5 px-5 pt-safe">
      <div className="pt-safe text-center">
        <p className="font-body text-[11px] font-bold uppercase tracking-[0.3em] text-gold-400/80">
          Looking back
        </p>
        <h2 className="font-display mt-1 text-3xl font-bold text-white">Memories</h2>
        <p className="font-body mt-1.5 text-sm text-white/60">
          The greatest hits. Tap a card to flip it.
        </p>
      </div>
      {MEMORIES.map((m) => (
        <MemoryCard key={m.title} memory={m} />
      ))}
    </div>
  );
}
