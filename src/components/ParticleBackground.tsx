/**
 * Static (zero-cost) night sky: a fixed gradient plus a handful of
 * non-animated stars. No loops, no timers, no continuous repaints.
 */

interface Star {
  left: string;
  top: string;
  size: number;
  opacity: number;
}

const STARS: Star[] = [
  { left: '8%', top: '12%', size: 2, opacity: 0.7 },
  { left: '22%', top: '28%', size: 1.5, opacity: 0.5 },
  { left: '35%', top: '8%', size: 2.5, opacity: 0.8 },
  { left: '48%', top: '18%', size: 1.5, opacity: 0.4 },
  { left: '62%', top: '10%', size: 2, opacity: 0.6 },
  { left: '75%', top: '24%', size: 1.5, opacity: 0.5 },
  { left: '88%', top: '14%', size: 2.5, opacity: 0.7 },
  { left: '15%', top: '45%', size: 1.5, opacity: 0.4 },
  { left: '42%', top: '38%', size: 2, opacity: 0.5 },
  { left: '68%', top: '44%', size: 1.5, opacity: 0.6 },
  { left: '90%', top: '52%', size: 2, opacity: 0.45 },
  { left: '6%', top: '68%', size: 1.5, opacity: 0.5 },
  { left: '30%', top: '58%', size: 2, opacity: 0.35 },
  { left: '55%', top: '66%', size: 1.5, opacity: 0.45 },
  { left: '80%', top: '74%', size: 2, opacity: 0.4 },
];

export default function ParticleBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-b from-night-800 via-night-900 to-night-950" />
      <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-400/[0.04] blur-3xl" />
      {STARS.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-gold-400"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
          }}
        />
      ))}
    </div>
  );
}
