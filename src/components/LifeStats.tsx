import { useEffect, useMemo, useState } from 'react';
import { LIFE_STATS } from '@/birthdayConfig';

function computeStats() {
  const birth = new Date(`${LIFE_STATS.birthDate}T00:00:00`);
  const now = new Date();
  const days = Math.max(0, Math.floor((now.getTime() - birth.getTime()) / 86_400_000));
  return {
    days,
    chai: Math.floor(days * LIFE_STATS.chaiPerDay),
    authority: '99.9%',
  };
}

function useNowInterval(ms: number) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(id);
  }, [ms]);
  return now;
}

export default function LifeStats() {
  // Refresh once a minute; cheap re-render of three numbers only
  useNowInterval(60_000);
  const stats = useMemo(computeStats, []);

  const items = [
    { value: stats.days.toLocaleString(), label: LIFE_STATS.labels.days, accent: 'text-paper' },
    {
      value: stats.chai.toLocaleString(),
      label: LIFE_STATS.labels.chai,
      accent: 'text-gold-400',
    },
    {
      value: stats.authority,
      label: LIFE_STATS.labels.authority,
      accent: 'text-coral-500',
    },
  ];

  return (
    <div className="grid w-full max-w-sm grid-cols-3 overflow-hidden rounded-2xl border border-night-600 bg-night-800">
      {items.map((item, i) => (
        <div
          key={item.label}
          className={`flex flex-col items-center gap-1 px-2 py-4 text-center ${
            i > 0 ? 'border-l border-night-600' : ''
          }`}
        >
          <span className={`font-display text-lg font-bold leading-none ${item.accent}`}>
            {item.value}
          </span>
          <span className="font-body text-[9px] font-bold uppercase leading-tight tracking-wider text-silver/70">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
