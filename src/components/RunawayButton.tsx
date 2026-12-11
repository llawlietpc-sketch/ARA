import { useState } from 'react';
import fireConfetti from './confetti';
import ErrorAlert from './ErrorAlert';
import { playError } from '@/sounds';
import { REJECT_TOASTS } from '@/birthdayConfig';

function randomToast(): string {
  return REJECT_TOASTS[Math.floor(Math.random() * REJECT_TOASTS.length)];
}

export default function RunawayButton() {
  const [toast, setToast] = useState<string | null>(null);

  const rejectBirthday = () => {
    let next = randomToast();
    if (next === toast && REJECT_TOASTS.length > 1) {
      next = REJECT_TOASTS[(REJECT_TOASTS.indexOf(next) + 1) % REJECT_TOASTS.length];
    }
    setToast(next);
    playError();
    fireConfetti(0.5, 0.35, 24, ['#ef4444', '#ff7e5f', '#f97316', '#ffffff']);
  };

  return (
    <>
      <button
        type="button"
        onClick={rejectBirthday}
        className="font-display self-center rounded-full border-2 border-dashed border-red-500/70 bg-red-950/70 px-4 py-2.5 text-xs font-bold text-red-200 shadow-[0_0_20px_rgba(239,68,68,0.3)] transition-transform duration-200 active:scale-95"
      >
        Reject Birthday / Stay Same Age
      </button>
      {toast && <ErrorAlert message={toast} onDone={() => setToast(null)} />}
    </>
  );
}
