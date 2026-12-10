import { useState } from 'react';
import { Cake, Gift, Sparkles, Dices } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';
import CelebrateTab from '@/components/CelebrateTab';
import MemoriesTab from '@/components/MemoriesTab';
import CouponsTab from '@/components/CouponsTab';
import WheelTab from '@/components/WheelTab';
import { playTap } from '@/sounds';

const TABS = [
  { id: 'celebrate', label: 'Celebrate', icon: Cake },
  { id: 'memories', label: 'Memories', icon: Sparkles },
  { id: 'coupons', label: 'Coupons', icon: Gift },
  { id: 'wheel', label: 'Spin', icon: Dices },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function App() {
  const [tab, setTab] = useState<TabId>('celebrate');

  return (
    <div className="relative min-h-dvh font-body">
      <ParticleBackground />
      <main className="relative z-10 pb-safe">
        {tab === 'celebrate' && <CelebrateTab />}
        {tab === 'memories' && <MemoriesTab />}
        {tab === 'coupons' && <CouponsTab />}
        {tab === 'wheel' && <WheelTab />}
      </main>

      <nav
        className="fixed inset-x-0 bottom-0 z-20 border-t border-night-600 bg-night-950/80 backdrop-blur-xl"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="mx-auto flex max-w-md items-stretch justify-around gap-1 px-3 py-2">
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                onClick={() => {
                  playTap();
                  setTab(id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-1 flex-col items-center gap-1 rounded-full py-2 transition-colors duration-200 ${
                  active ? 'bg-gold-400/15' : ''
                }`}
              >
                <Icon
                  size={22}
                  strokeWidth={active ? 2.4 : 1.8}
                  className={active ? 'text-gold-400' : 'text-silver/50'}
                />
                <span
                  className={`text-[11px] font-bold tracking-wide ${
                    active ? 'text-gold-400' : 'text-silver/50'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
