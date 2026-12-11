import { useEffect, useState } from 'react';
import Cake from './Cake';
import RunawayButton from './RunawayButton';
import RoastGenerator from './RoastGenerator';
import BirthdayPhoto from './BirthdayPhoto';
import LifeStats from './LifeStats';
import fireConfetti, { useWelcomeBurst } from './confetti';
import { playBlow, playTap } from '@/sounds';
import { APP, BIRTHDAY_NOTE, LIFE_STATS, NORTH_POLE_ALERT, VIP_BADGE } from '@/birthdayConfig';

function NorthPoleAlert() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-6">
      <div className="w-full max-w-sm animate-pop-in rounded-3xl border border-coral-500/60 bg-night-800 p-6 shadow-[0_0_60px_rgba(244,63,94,0.35)]">
        <p className="font-display text-center text-lg font-bold text-coral-500">
          {NORTH_POLE_ALERT.title}
        </p>
        <div className="my-5 min-h-[4.5rem] text-left">
          {NORTH_POLE_ALERT.lines.map((line, i) => (
            <p
              key={line}
              className="font-body animate-pop-in text-sm text-silver"
              style={{ animationDelay: `${i * 0.6}s`, animationFillMode: 'both' }}
            >
              {line}
            </p>
          ))}
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-night-600">
          <div className="load-bar h-full rounded-full bg-gradient-to-r from-gold-400 to-coral-500" />
        </div>
        <p className="font-body mt-3 text-center text-xs uppercase tracking-widest text-silver/50">
          Do not turn off the magic...
        </p>
      </div>
    </div>
  );
}

export default function CelebrateTab() {
  const [lit, setLit] = useState(true);
  const [blowingOut, setBlowingOut] = useState(false);
  const [noteRevealed, setNoteRevealed] = useState(false);
  const [scanning, setScanning] = useState(false);
  useWelcomeBurst();

  const handleBlow = () => {
    if (!lit || blowingOut || scanning) return;
    playTap();
    setScanning(true);

    // Fake North Pole scan, then blow out the candles
    setTimeout(() => {
      setScanning(false);
      playBlow();
      setBlowingOut(true);
      setTimeout(() => {
        setLit(false);
        fireConfetti(0.5, 0.6, 80);
        setTimeout(() => setBlowingOut(false), 1400);
        setNoteRevealed(true);
      }, 600);
    }, 2000);
  };

  useEffect(() => {
    document.title = `Happy Birthday, ${APP.friendName}!`;
  }, [APP.friendName]);

  return (
    <div className="flex flex-col items-center gap-6 px-5">
      {scanning && <NorthPoleAlert />}

      <div className="pt-safe w-full text-center">
        <p className="font-body inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.3em] text-gold-400">
          <span aria-hidden="true">✦</span> It's your day <span aria-hidden="true">✦</span>
        </p>
        <h1 className="font-display mt-3 text-[2.6rem] font-bold leading-[1.15] text-paper sm:text-5xl">
          Happy Birthday,
          <span className="mt-1 block bg-gradient-to-r from-gold-400 via-coral-400 to-gold-400 bg-clip-text pb-1 text-transparent">
            {APP.friendName}!
          </span>
        </h1>
        <div className="mx-auto mt-4 inline-block rounded-2xl border border-gold-400/50 bg-gold-400/10 px-5 py-2.5 shadow-[0_0_30px_rgba(251,191,36,0.2)]">
          <p className="font-display text-[15px] font-semibold text-gold-400">{VIP_BADGE}</p>
          <p className="font-body mt-0.5 text-[10px] uppercase tracking-[0.25em] text-gold-400/60">
            Verified · North Pole Registry
          </p>
        </div>
        <p className="font-body mx-auto mt-4 max-w-xs text-[15px] leading-relaxed text-silver">
          {APP.tagline}
        </p>
      </div>

      <BirthdayPhoto />

      <LifeStats />

      <Cake lit={lit} blowingOut={blowingOut} />

      <div className="flex w-full max-w-xs flex-col items-center gap-3">
        {!noteRevealed ? (
          <button
            onClick={handleBlow}
            disabled={!lit || scanning}
            className="font-display w-full rounded-2xl bg-coral-500 px-6 py-4 text-lg font-semibold text-paper shadow-[0_8px_30px_rgba(244,63,94,0.35)] transition-transform duration-200 active:scale-95 disabled:opacity-50"
          >
            Make a Wish & Blow Out Candles
          </button>
        ) : (
          <div className="animate-pop-in w-full rounded-2xl border border-night-600 bg-night-800 p-6">
            <p className="font-display mb-3 text-center text-lg font-semibold text-gold-400">
              A note for you
            </p>
            <p className="font-body whitespace-pre-line text-[15px] leading-relaxed text-silver">
              {BIRTHDAY_NOTE}
            </p>
          </div>
        )}
        <RunawayButton />
      </div>

      <RoastGenerator />
    </div>
  );
}
