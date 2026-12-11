import { useRef, useState } from 'react';
import fireConfetti from './confetti';
import { playError, playReveal, playTap } from '@/sounds';
import { SECRET_VAULT } from '@/birthdayConfig';

export default function SecretVault() {
  const [unlocked, setUnlocked] = useState(false);
  const [code, setCode] = useState('');
  const [shaking, setShaking] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const attempt = () => {
    if (unlocked) return;
    if (code.trim() === SECRET_VAULT.passcode) {
      setUnlocked(true);
      playReveal();
      fireConfetti(0.5, 0.5, 60);
    } else {
      playError();
      setShaking(true);
      setCode('');
      setTimeout(() => setShaking(false), 500);
      inputRef.current?.focus();
    }
  };

  return (
    <div className="w-full max-w-sm">
      {!unlocked ? (
        <div
          className={`rounded-2xl border border-night-600 bg-night-800 p-5 ${shaking ? 'animate-shake' : ''}`}
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">🔐</span>
            <div>
              <p className="font-display text-base font-semibold text-paper">
                {SECRET_VAULT.title}
              </p>
              <p className="font-body text-xs text-silver/70">Clearance: Badi Behen only</p>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <input
              ref={inputRef}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
              onKeyDown={(e) => e.key === 'Enter' && attempt()}
              inputMode="numeric"
              autoComplete="off"
              placeholder="••••"
              aria-label="4-digit passcode"
              className="font-display w-full rounded-xl border border-night-600 bg-night-900 px-4 py-2.5 text-center text-lg tracking-[0.5em] text-paper placeholder:text-silver/30 focus:border-gold-400 focus:outline-none"
            />
            <button
              onClick={attempt}
              className="font-display shrink-0 rounded-xl bg-coral-500 px-4 py-2.5 text-sm font-semibold text-paper transition-transform duration-200 active:scale-95"
            >
              Unlock
            </button>
          </div>
          <button
            onClick={() => {
              setShowHint((s) => !s);
              playTap();
            }}
            className="font-body mt-3 text-xs font-bold text-gold-400/80 underline-offset-2 hover:underline"
          >
            {showHint ? 'Hide hint' : 'Need a hint?'}
          </button>
          {showHint && (
            <p className="font-body mt-1 text-xs italic leading-relaxed text-silver/70">
              {SECRET_VAULT.hint}
            </p>
          )}
        </div>
      ) : (
        <div className="animate-pop-in rounded-2xl border border-gold-400/50 bg-night-800 p-5 shadow-[0_0_40px_rgba(251,191,36,0.12)]">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📂</span>
            <div>
              <p className="font-display text-base font-semibold text-gold-400">
                File Unlocked
              </p>
              <p className="font-body text-xs text-silver/70">
                Decrypted by the North Pole IT department (an elf with a laptop)
              </p>
            </div>
          </div>
          <p className="font-body mt-4 whitespace-pre-line text-sm leading-relaxed text-silver">
            {SECRET_VAULT.letter}
          </p>
        </div>
      )}
    </div>
  );
}
