import { useEffect } from 'react';

interface ErrorAlertProps {
  message: string;
  onDone: () => void;
}

/**
 * Loud, red "system error" popup for the Reject Birthday troll.
 * One-shot shake + red screen flash, auto-dismisses.
 */
export default function ErrorAlert({ message, onDone }: ErrorAlertProps) {
  useEffect(() => {
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, [message, onDone]);

  return (
    <>
      {/* One-shot red vignette flash */}
      <div className="red-flash pointer-events-none fixed inset-0 z-40 bg-red-600/25" />
      <div
        role="alert"
        className="pointer-events-none fixed inset-x-0 top-14 z-50 flex justify-center px-4"
      >
        <div className="animate-shake w-full max-w-sm overflow-hidden rounded-2xl border-2 border-red-500/80 bg-[#2a0a12] shadow-[0_0_50px_rgba(239,68,68,0.45)]">
          <div className="flex items-center justify-between bg-gradient-to-r from-red-600 to-red-700 px-4 py-2">
            <p className="font-display text-sm font-bold tracking-wide text-white">
              ⛔ ERROR 404
            </p>
            <p className="font-body text-[10px] font-bold uppercase tracking-widest text-red-100">
              North Pole Firewall
            </p>
          </div>
          <div className="px-4 py-4 text-center">
            <p className="text-3xl">🚫🎂🚫</p>
            <p className="font-body mt-2 text-sm font-bold leading-snug text-red-100">
              {message}
            </p>
          </div>
          <div className="border-t border-red-500/30 px-4 py-1.5">
            <p className="font-body text-center text-[10px] uppercase tracking-widest text-red-300/70">
              Birthday denial rejected by the elves
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
