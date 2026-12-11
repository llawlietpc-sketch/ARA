import { useEffect } from 'react';
import { playTap } from '@/sounds';
import { GIFT_PASS_SYSTEM, type Coupon } from '@/birthdayConfig';

interface RedeemModalProps {
  coupon: Coupon;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function RedeemModal({ coupon, onConfirm, onCancel }: RedeemModalProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onCancel]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-5 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="redeem-title"
        className="animate-pop-in w-full max-w-sm rounded-3xl border border-gold-400/50 bg-night-800 p-6 shadow-[0_0_60px_rgba(251,191,36,0.18)]"
      >
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-400/10 text-4xl">
            {coupon.emoji}
          </div>
          <p className="font-body mt-4 text-[10px] font-bold uppercase tracking-[0.25em] text-gold-400">
            {GIFT_PASS_SYSTEM.title}
          </p>
          <h3 id="redeem-title" className="font-display mt-2 text-xl font-bold text-paper">
            {GIFT_PASS_SYSTEM.confirmTitle}
          </h3>
          <p className="font-body mt-3 text-sm leading-relaxed text-silver">
            {GIFT_PASS_SYSTEM.confirmText}
          </p>
          <p className="font-display mt-3 text-sm font-semibold text-gold-400">
            Coupon · {coupon.passCode}
          </p>
        </div>
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => {
              playTap();
              onCancel();
            }}
            className="font-display flex-1 rounded-xl border border-night-600 bg-night-900 px-4 py-3 text-sm font-semibold text-silver transition-colors hover:border-silver/50 active:scale-95"
          >
            Not Yet
          </button>
          <button
            type="button"
            onClick={() => {
              playTap();
              onConfirm();
            }}
            className="font-display flex-1 rounded-xl bg-coral-500 px-4 py-3 text-sm font-semibold text-paper transition-transform active:scale-95"
          >
            {GIFT_PASS_SYSTEM.confirmButton}
          </button>
        </div>
      </div>
    </div>
  );
}
