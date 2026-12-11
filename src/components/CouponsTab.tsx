import { useMemo, useState } from 'react';
import ScratchCard from './ScratchCard';
import RedeemModal from './RedeemModal';
import { playCashRegister, playTap } from '@/sounds';
import { COUPONS, COUPON_RULES, COUPON_TERMS, GIFT_PASS_SYSTEM, type Coupon } from '@/birthdayConfig';

const STORAGE_KEY = 'birthday-gift-passes-v3';

type Filter = 'all' | 'available' | 'claimed';

type ClaimRecord = {
  redeemed: true;
};

type Claims = Record<string, ClaimRecord>;

function loadClaims(): Claims {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    const validIds = new Set(COUPONS.map((coupon) => coupon.id));
    if (Array.isArray(parsed)) {
      return Object.fromEntries(
        parsed
          .map(String)
          .filter((id) => validIds.has(id))
          .map((id) => [id, { redeemed: true as const }])
      );
    }
    if (parsed && typeof parsed === 'object') {
      return Object.fromEntries(
        Object.keys(parsed)
          .filter((id) => validIds.has(id))
          .map((id) => [id, { redeemed: true as const }])
      );
    }
    return {};
  } catch {
    return {};
  }
}

function saveClaims(claims: Claims) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(claims));
  } catch {
    // The in-memory state still keeps the pass usable for this session.
  }
}

function statusFor(coupon: Coupon, claims: Claims, revealed: Set<string>) {
  if (claims[coupon.id]) return 'Redeemed' as const;
  if (revealed.has(coupon.id)) return 'Unclaimed' as const;
  return 'Scratch to Reveal' as const;
}

export default function CouponsTab() {
  const [claims, setClaims] = useState<Claims>(loadClaims);
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set());
  const [filter, setFilter] = useState<Filter>('all');
  const [pendingCoupon, setPendingCoupon] = useState<Coupon | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const redeemedCount = Object.keys(claims).length;
  const visibleCoupons = useMemo(
    () =>
      COUPONS.filter((coupon) => {
        if (filter === 'claimed') return Boolean(claims[coupon.id]);
        if (filter === 'available') return !claims[coupon.id];
        return true;
      }),
    [claims, filter]
  );

  const reveal = (id: string) => {
    setRevealed((current) => new Set(current).add(id));
  };

  const confirmRedeem = () => {
    if (!pendingCoupon) return;
    const nextClaims: Claims = {
      ...claims,
      [pendingCoupon.id]: { redeemed: true },
    };
    setClaims(nextClaims);
    saveClaims(nextClaims);
    playCashRegister();
    setPendingCoupon(null);
    setRevealed((current) => new Set(current).add(pendingCoupon.id));
  };

  const copyReceipt = async (coupon: Coupon) => {
    const message = `${GIFT_PASS_SYSTEM.receiptPrefix} ${coupon.title} [${coupon.passCode}]\nClaim phrase: ${coupon.claimPhrase}`;
    try {
      await navigator.clipboard.writeText(message);
      setCopiedId(coupon.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const resetDemo = () => {
    if (!window.confirm('Reset all redeemed passes for testing?')) return;
    setClaims({});
    setRevealed(new Set());
    setCopiedId(null);
    saveClaims({});
  };

  return (
    <div className="flex flex-col items-center gap-5 px-5 pt-safe">
      {pendingCoupon && (
        <RedeemModal
          coupon={pendingCoupon}
          onConfirm={confirmRedeem}
          onCancel={() => setPendingCoupon(null)}
        />
      )}

      <div className="pt-safe w-full max-w-sm text-center">
        <p className="font-body text-[11px] font-bold uppercase tracking-[0.3em] text-gold-400/80">
          North Pole privileges
        </p>
        <h2 className="font-display mt-1 text-3xl font-bold text-paper">
          {GIFT_PASS_SYSTEM.title}
        </h2>
        <p className="font-body mt-1.5 text-sm text-silver/70">
          Scratch, reveal, and spend your birthday powers wisely.
        </p>
      </div>

      <div className="w-full max-w-sm rounded-2xl border border-night-600 bg-night-800 p-4">
        <div className="flex items-center justify-between">
          <p className="font-display text-sm font-semibold text-paper">
            {GIFT_PASS_SYSTEM.couponsLabel}
          </p>
          <p className="font-display text-lg font-bold text-gold-400">
            {redeemedCount} / {COUPONS.length}
          </p>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-night-600">
          <div
            className="h-full rounded-full bg-gradient-to-r from-coral-500 to-gold-400 transition-[width] duration-300"
            style={{ width: `${(redeemedCount / COUPONS.length) * 100}%` }}
          />
        </div>
        <div className="mt-4 flex gap-2" role="tablist" aria-label="Filter gift passes">
          {([
            ['all', `All ${COUPONS.length}`],
            ['available', 'Available'],
            ['claimed', 'Claimed'],
          ] as const).map(([value, label]) => (
            <button
              type="button"
              key={value}
              role="tab"
              aria-selected={filter === value}
              onClick={() => {
                playTap();
                setFilter(value);
              }}
              className={`font-display flex-1 rounded-full px-2 py-2 text-xs font-semibold transition-colors ${
                filter === value
                  ? 'bg-gold-400 text-night-950'
                  : 'bg-night-900 text-silver/70 hover:text-paper'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {visibleCoupons.length > 0 ? (
        visibleCoupons.map((coupon) => (
          <ScratchCard
            key={coupon.id}
            coupon={coupon}
            number={COUPONS.indexOf(coupon) + 1}
            status={statusFor(coupon, claims, revealed)}
            revealed={revealed.has(coupon.id)}
            claimed={Boolean(claims[coupon.id])}
            copied={copiedId === coupon.id}
            onReveal={reveal}
            onRedeemRequest={setPendingCoupon}
            onCopyReceipt={copyReceipt}
          />
        ))
      ) : (
        <div className="w-full max-w-sm rounded-2xl border border-night-600 bg-night-800 p-6 text-center">
          <p className="text-3xl">🎅📁</p>
          <p className="font-display mt-2 text-lg font-semibold text-paper">No passes here</p>
          <p className="font-body mt-1 text-sm text-silver/70">
            The North Pole folder is empty. Try another filter.
          </p>
        </div>
      )}

      <div className="w-full max-w-sm rounded-2xl border border-gold-400/30 bg-night-800 p-4">
        <p className="font-display text-xs font-bold uppercase tracking-widest text-gold-400">
          How to Claim
        </p>
        <ol className="mt-2 space-y-1.5">
          {COUPON_RULES.map((rule, i) => (
            <li key={rule} className="font-body flex gap-2 text-xs leading-relaxed text-silver/80">
              <span className="font-display shrink-0 font-bold text-gold-400/80">{i + 1}.</span>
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

      <button
        type="button"
        onClick={resetDemo}
        className="font-body mb-4 text-[10px] text-silver/35 underline decoration-dotted underline-offset-4 transition-colors hover:text-silver/70"
      >
        Reset Demo (For Testing)
      </button>
    </div>
  );
}
