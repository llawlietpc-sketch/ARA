import { useState } from 'react';
import ScratchCard from './ScratchCard';
import { playTap } from '@/sounds';
import { COUPONS, COUPON_RULES, COUPON_TERMS, type Coupon } from '@/config';

const STORAGE_KEY = 'birthday-coupons-claimed';
const SCRATCH_ID = 'wish-pass';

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

function CouponCard({ coupon, number, claimed, onRedeem }: CouponCardProps & { number: number }) {
  return (
    <div
      className={`relative w-full max-w-sm overflow-hidden rounded-2xl border transition-colors duration-300 ${
        claimed ? 'border-night-600 bg-night-800/60 opacity-90' : 'border-night-600 bg-night-800'
      }`}
    >
      <div className="flex items-center gap-4 p-5">
        <div
          className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-3xl ${
            claimed ? 'bg-night-700' : 'bg-night-700'
          }`}
        >
          {coupon.emoji}
          <span className="font-display absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold-400 text-[9px] font-bold text-night-950">
            {String(number).padStart(2, '0')}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <p
            className={`font-display text-lg font-semibold ${claimed ? 'text-silver/60' : 'text-paper'}`}
          >
            Coupon #{String(number).padStart(2, '0')} · {coupon.title}
          </p>
          <p className="font-body mt-0.5 text-xs leading-relaxed text-silver/70">
            {coupon.description}
          </p>
          <p className="font-body mt-1 text-[10px] italic leading-snug text-gold-400/60">
            {coupon.finePrint}
          </p>
        </div>
        {claimed ? (
          <div className="flex shrink-0 animate-stamp items-center justify-center rounded-lg border-2 border-coral-500 px-2 py-1">
            <span className="font-display text-xs font-bold uppercase tracking-wider text-coral-500">
              Used
            </span>
          </div>
        ) : (
          <button
            onClick={() => {
              playTap();
              onRedeem(coupon.id);
            }}
            className="font-display shrink-0 rounded-xl bg-coral-500 px-4 py-2 text-sm font-semibold text-paper transition-transform duration-200 active:scale-90"
          >
            Claim
          </button>
        )}
      </div>
      <div className="flex items-center justify-between border-t border-night-600 px-5 py-2.5">
        <span className={`font-body text-[10px] font-bold uppercase tracking-widest ${claimed ? 'text-coral-400' : 'text-gold-400'}`}>
          {claimed ? 'Used once' : 'Ready to claim'}
        </span>
        <span className="font-body text-[10px] text-silver/50">
          {claimed ? `Coupon #${String(number).padStart(2, '0')} redeemed` : `Say: Redeem #${String(number).padStart(2, '0')}`}
        </span>
      </div>
      {!claimed && (
        <div className="absolute inset-y-0 left-1/2 w-px border-l border-dashed border-night-600" />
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
  };

  const scratchIndex = COUPONS.findIndex((c) => c.id === SCRATCH_ID);
  const scratchCoupon = COUPONS[scratchIndex];
  const otherCoupons = COUPONS.filter((c) => c.id !== SCRATCH_ID);

  return (
    <div className="flex flex-col items-center gap-5 px-5 pt-safe">
      <div className="pt-safe text-center">
        <p className="font-body text-[11px] font-bold uppercase tracking-[0.3em] text-gold-400/80">
          Spend wisely
        </p>
        <h2 className="font-display mt-1 text-3xl font-bold text-paper">Birthday Coupons</h2>
        <p className="font-body mt-1.5 text-sm text-silver/70">
          Yours to spend. Claimed ones stay saved.
        </p>
      </div>

      {scratchCoupon && (
        <ScratchCard
          coupon={scratchCoupon}
          number={scratchIndex + 1}
          claimed={claimed.includes(SCRATCH_ID)}
          onRedeem={redeem}
        />
      )}

      {otherCoupons.map((c) => (
        <CouponCard
          key={c.id}
          coupon={c}
          number={COUPONS.indexOf(c) + 1}
          claimed={claimed.includes(c.id)}
          onRedeem={redeem}
        />
      ))}

      <div className="w-full max-w-sm rounded-2xl border border-night-600 bg-night-800 p-4">
        <div className="mb-2 flex items-center justify-between">
          <p className="font-display text-sm font-semibold text-paper">Coupon progress</p>
          <p className="font-body text-xs font-bold text-gold-400">{claimed.length}/{COUPONS.length}</p>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-night-600">
          <div
            className="h-full rounded-full bg-gradient-to-r from-coral-500 to-gold-400 transition-[width] duration-300"
            style={{ width: `${(claimed.length / COUPONS.length) * 100}%` }}
          />
        </div>
        <p className="font-body mt-2 text-xs text-silver/60">
          {claimed.length === COUPONS.length ? 'All birthday privileges have been activated.' : `${COUPONS.length - claimed.length} birthday privilege${COUPONS.length - claimed.length === 1 ? '' : 's'} still waiting.`}
        </p>
      </div>
      <div className="w-full max-w-sm rounded-2xl border border-gold-400/30 bg-night-800 p-4">
        <p className="font-display text-xs font-bold uppercase tracking-widest text-gold-400">
          How to Claim
        </p>
        <ol className="mt-2 space-y-1.5">
          {COUPON_RULES.map((rule, i) => (
            <li key={rule} className="font-body flex gap-2 text-xs leading-relaxed text-silver/80">
              <span className="font-display shrink-0 font-bold text-gold-400/80">
                {i + 1}.
              </span>
              {rule}
            </li>
          ))}
        </ol>
      </div>
      <div className="w-full max-w-sm rounded-2xl border border-night-600 bg-night-800 p-4">
        <p className="font-body text-[10px] font-bold uppercase tracking-widest text-silver/50">
          Terms & Conditions
        </p>
        {COUPON_TERMS.map((term) => (
          <p key={term} className="font-body mt-1 text-[10px] italic leading-snug text-silver/40">
            {term}
          </p>
        ))}
      </div>
    </div>
  );
}
