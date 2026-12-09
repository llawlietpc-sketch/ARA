import { useState } from 'react';
import fireConfetti from './confetti';
import { COUPONS, COUPON_TERMS, type Coupon } from '@/config';

const STORAGE_KEY = 'birthday-coupons-claimed';

function loadClaimed(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

interface CouponCardProps {
  coupon: Coupon;
  claimed: boolean;
  onRedeem: (id: string) => void;
}

function CouponCard({ coupon, claimed, onRedeem }: CouponCardProps) {
  return (
    <div
      className={`relative w-full max-w-sm overflow-hidden rounded-3xl border transition-colors duration-300 ${
        claimed
          ? 'border-white/10 bg-night-800/60 opacity-90'
          : 'border-gold-400/30 bg-gradient-to-br from-night-700 to-night-800 shadow-[0_0_30px_rgba(255,209,102,0.12)]'
      }`}
    >
      <div className="flex items-center gap-4 p-5">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl ${
            claimed ? 'bg-night-700' : 'bg-night-600'
          }`}
        >
          {coupon.emoji}
        </div>
        <div className="min-w-0 flex-1">
          <p
            className={`font-display text-lg font-semibold ${claimed ? 'text-white/60' : 'text-white'}`}
          >
            {coupon.title}
          </p>
          <p className="font-body mt-0.5 text-xs leading-relaxed text-white/60">
            {coupon.description}
          </p>
          <p className="font-body mt-1 text-[10px] italic leading-snug text-gold-300/60">
            {coupon.finePrint}
          </p>
        </div>
        {claimed ? (
          <div className="flex shrink-0 animate-stamp items-center justify-center rounded-lg border-2 border-coral-500 px-2 py-1">
            <span className="font-display text-xs font-bold uppercase tracking-wider text-coral-500">
              Claimed
            </span>
          </div>
        ) : (
          <button
            onClick={() => onRedeem(coupon.id)}
            className="font-display shrink-0 rounded-full bg-gradient-to-r from-gold-400 to-coral-500 px-4 py-2 text-sm font-semibold text-night-950 transition-transform duration-200 active:scale-90"
          >
            Redeem
          </button>
        )}
      </div>
      {!claimed && (
        <div className="absolute inset-y-0 left-1/2 w-px border-l border-dashed border-white/15" />
      )}
    </div>
  );
}

export default function CouponsTab() {
  const [claimed, setClaimed] = useState<string[]>(loadClaimed);

  const redeem = (id: string) => {
    const next = [...new Set([...claimed, id])];
    setClaimed(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // storage unavailable; state still updates for this session
    }
    fireConfetti(0.5, 0.6, 60);
  };

  return (
    <div className="flex flex-col items-center gap-5 px-5 pt-safe">
      <div className="pt-safe text-center">
        <p className="font-body text-[11px] font-bold uppercase tracking-[0.3em] text-gold-400/80">
          Spend wisely
        </p>
        <h2 className="font-display mt-1 text-3xl font-bold text-white">Birthday Coupons</h2>
        <p className="font-body mt-1.5 text-sm text-white/60">
          Yours to spend. Claimed ones stay saved.
        </p>
      </div>
      {COUPONS.map((c) => (
        <CouponCard
          key={c.id}
          coupon={c}
          claimed={claimed.includes(c.id)}
          onRedeem={redeem}
        />
      ))}
      <p className="font-body pb-2 text-xs text-white/40">
        {claimed.length} of {COUPONS.length} claimed
      </p>
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-night-800/60 p-4">
        <p className="font-body text-[10px] font-bold uppercase tracking-widest text-white/40">
          Terms & Conditions
        </p>
        {COUPON_TERMS.map((term) => (
          <p key={term} className="font-body mt-1 text-[10px] italic leading-snug text-white/35">
            {term}
          </p>
        ))}
      </div>
    </div>
  );
}
