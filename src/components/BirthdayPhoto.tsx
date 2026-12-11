import { useEffect, useRef, useState } from 'react';
import { BIRTHDAY_PHOTO } from '@/birthdayConfig';
import { playBirthdaySong, playReveal, playTap } from '@/sounds';

type Countdown = 1 | 2 | 3;

export default function BirthdayPhoto() {
  const [popped, setPopped] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [countdown, setCountdown] = useState<Countdown | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => timers.current.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const reveal = () => {
    if (countdown !== null) return;
    timers.current.forEach((timer) => window.clearTimeout(timer));
    setPopped(false);
    setShowPopup(false);
    setCountdown(3);
    playTap();

    timers.current = [
      window.setTimeout(() => {
        setCountdown(2);
        playTap();
      }, 600),
      window.setTimeout(() => {
        setCountdown(1);
        playTap();
      }, 1200),
      window.setTimeout(() => {
        setCountdown(null);
        setPopped(true);
        setShowPopup(true);
        playReveal();
        playBirthdaySong();
      }, 1800),
    ];
  };

  return (
    <>
      <button
        type="button"
        onClick={reveal}
        disabled={countdown !== null}
        className={`photo-card group relative w-full max-w-sm overflow-hidden rounded-3xl border border-gold-400/50 bg-night-800 p-2 text-left shadow-[0_18px_50px_rgba(0,0,0,0.35)] ${
          popped ? 'photo-card-popped' : ''
        }`}
        aria-label="Open your birthday photo"
      >
        <div className="relative overflow-hidden rounded-2xl bg-night-950">
          <img
            src={BIRTHDAY_PHOTO.src}
            alt={BIRTHDAY_PHOTO.alt}
            className={`h-auto max-h-[24rem] w-full object-cover transition-[filter,transform] duration-500 ${
              popped ? 'photo-image-revealed' : 'photo-image-blurred'
            }`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night-950/90 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.3em] text-gold-400">
              {BIRTHDAY_PHOTO.eyebrow}
            </p>
            <p className="font-display mt-1 text-xl font-bold text-paper">
              {BIRTHDAY_PHOTO.title}
            </p>
            <p className="font-body mt-1 text-xs text-silver/80">
              {countdown !== null
                ? 'North Pole reveal sequence starting...'
                : popped
                  ? BIRTHDAY_PHOTO.openCaption
                  : BIRTHDAY_PHOTO.closedCaption}
            </p>
          </div>

          {countdown !== null && (
            <div className="absolute inset-0 flex items-center justify-center bg-night-950/55 backdrop-blur-[2px]">
              <span key={countdown} className="countdown-number font-display text-7xl font-bold text-gold-400">
                {countdown}
              </span>
            </div>
          )}
        </div>
        <span className="absolute right-5 top-5 rounded-full border border-gold-400/50 bg-night-950/80 px-2.5 py-1 text-xs font-bold text-gold-400 backdrop-blur">
          {countdown !== null ? 'LOADING' : popped ? 'OPENED' : 'TAP ME'}
        </span>
      </button>

      {showPopup && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 px-5 backdrop-blur-sm"
          onClick={() => setShowPopup(false)}
          role="dialog"
          aria-label={BIRTHDAY_PHOTO.popupTitle}
        >
          <div className="photo-popup relative w-full max-w-md rounded-3xl border border-gold-400/60 bg-night-800 p-2 shadow-[0_0_70px_rgba(251,191,36,0.3)]">
            <img
              src={BIRTHDAY_PHOTO.src}
              alt={BIRTHDAY_PHOTO.alt}
              className="w-full rounded-2xl object-cover"
            />
            <div className="px-4 pb-4 pt-3 text-center">
              <p className="font-display text-2xl font-bold text-gold-400">{BIRTHDAY_PHOTO.popupTitle}</p>
              <p className="font-body mt-1 text-xs text-silver/70">{BIRTHDAY_PHOTO.popupHint}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
