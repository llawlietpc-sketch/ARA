import { useState } from 'react';
import { BIRTHDAY_PHOTO } from '@/config';
import { playReveal } from '@/sounds';

export default function BirthdayPhoto() {
  const [popped, setPopped] = useState(false);

  const reveal = () => {
    setPopped(true);
    playReveal();
  };

  return (
    <button
      type="button"
      onClick={reveal}
      className={`photo-card group relative w-full max-w-sm overflow-hidden rounded-3xl border border-gold-400/50 bg-night-800 p-2 text-left shadow-[0_18px_50px_rgba(0,0,0,0.35)] ${
        popped ? 'photo-card-popped' : ''
      }`}
      aria-label="Open your birthday photo"
    >
      <div className="relative overflow-hidden rounded-2xl bg-night-950">
        <img
          src={BIRTHDAY_PHOTO.src}
          alt={BIRTHDAY_PHOTO.alt}
          className="h-auto max-h-[24rem] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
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
            {popped ? BIRTHDAY_PHOTO.openCaption : BIRTHDAY_PHOTO.closedCaption}
          </p>
        </div>
      </div>
      <span className="absolute right-5 top-5 rounded-full border border-gold-400/50 bg-night-950/80 px-2.5 py-1 text-xs font-bold text-gold-400 backdrop-blur">
        {popped ? 'OPENED' : 'TAP ME'}
      </span>
    </button>
  );
}
