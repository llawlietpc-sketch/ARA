import { APP } from '@/birthdayConfig';

interface CakeProps {
  lit: boolean;
  blowingOut: boolean;
}

interface FlameProps {
  index: number;
  lit: boolean;
  blowingOut: boolean;
}

function Flame({ index, lit, blowingOut }: FlameProps) {
  return (
    <div className="relative h-12 w-8">
      <div
        className={`absolute bottom-1 left-1/2 -translate-x-1/2 transition-opacity duration-300 ${
          lit ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Static flame shape — no animation loop, just a glow */}
        <div
          className="h-9 w-5 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-gradient-to-b from-gold-300 via-gold-400 to-coral-500 shadow-[0_0_18px_6px_rgba(255,209,102,0.55)]"
          style={blowingOut ? { opacity: 0.3 } : undefined}
        />
        <div className="absolute bottom-0 left-1/2 h-3.5 w-2 -translate-x-1/2 rounded-full bg-white/90 blur-[1px]" />
        {blowingOut && (
          <>
            <span className="smoke absolute -top-6 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-white/40 blur-[2px]" />
            <span
              className="smoke absolute -top-8 left-[45%] h-1.5 w-1.5 rounded-full bg-white/30 blur-[2px]"
              style={{ animationDelay: '0.15s', animationDuration: '1.4s' }}
            />
            <span
              className="smoke absolute -top-5 left-[58%] h-2 w-2 rounded-full bg-white/25 blur-[2px]"
              style={{ animationDelay: '0.3s', animationDuration: '1.2s' }}
            />
          </>
        )}
      </div>
      <div
        className={`absolute bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-coral-600 transition-opacity duration-300 ${
          lit ? 'opacity-100' : 'opacity-40'
        }`}
      />
      <div
        className="absolute bottom-0 left-1/2 w-1.5 -translate-x-1/2 rounded-t-full"
        style={{
          height: '1.7rem',
          background:
            index % 2 === 0
              ? 'repeating-linear-gradient(45deg, #5eead4, #5eead4 4px, #0f766e 4px, #0f766e 8px)'
              : 'repeating-linear-gradient(45deg, #f472b6, #f472b6 4px, #be185d 4px, #be185d 8px)',
        }}
      />
    </div>
  );
}

export default function Cake({ lit, blowingOut }: CakeProps) {
  const candleCount = 5;

  return (
    <div className="flex flex-col items-center" style={{ perspective: '700px' }}>
      <div
        className="flex flex-col items-center rounded-3xl px-6 pb-8 pt-10 shadow-[0_0_60px_rgba(255,126,95,0.18)] transition-transform duration-300 hover:-translate-y-1"
        style={{
          transform: 'rotateX(8deg)',
          background: 'linear-gradient(180deg, #331a55 0%, #251240 100%)',
          border: '1px solid rgba(255,209,102,0.25)',
        }}
        aria-label={`${APP.friendName}'s birthday cake with ${candleCount} candles`}
      >
        <div className="flex items-end gap-4">
          {Array.from({ length: candleCount }, (_, i) => (
            <Flame key={i} index={i} lit={lit} blowingOut={blowingOut} />
          ))}
        </div>
        <div className="relative mt-1 w-56">
          <div className="h-6 w-full rounded-t-lg bg-gradient-to-b from-coral-500 to-coral-600" />
          <div className="h-14 w-full rounded-b-xl bg-gradient-to-b from-gold-400 to-gold-500" />
          <div className="absolute top-2 w-full">
            <svg viewBox="0 0 224 24" className="h-6 w-full" preserveAspectRatio="none">
              <path
                d="M0 8 Q14 0 28 8 T56 8 T84 8 T112 8 T140 8 T168 8 T196 8 T224 8 V24 H0 Z"
                fill="#fff3e0"
                opacity="0.95"
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="mt-4 h-3 w-64 rounded-full bg-black/40 blur-md" />
    </div>
  );
}
