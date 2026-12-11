import { useEffect, useRef } from 'react';
import fireConfetti from './confetti';
import { playScratch, playTap } from '@/sounds';
import type { Coupon } from '@/birthdayConfig';

interface ScratchCardProps {
  coupon: Coupon;
  number: number;
  status: 'Unclaimed' | 'Scratch to Reveal' | 'Redeemed';
  revealed: boolean;
  claimed: boolean;
  copied?: boolean;
  onReveal: (id: string) => void;
  onRedeemRequest: (coupon: Coupon) => void;
  onCopyReceipt: (coupon: Coupon) => void;
}

interface Point {
  x: number;
  y: number;
}

const BRUSH = 30;

function passNumber(number: number): string {
  return String(number).padStart(2, '0');
}

/** Lightweight foil interaction shared by all four gift passes. */
export default function ScratchCard({
  coupon,
  number,
  status,
  revealed,
  claimed,
  copied,
  onReveal,
  onRedeemRequest,
  onCopyReceipt,
}: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const moved = useRef(false);
  const last = useRef<Point | null>(null);
  const clearedEnough = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed || claimed) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    const foil = ctx.createLinearGradient(0, 0, width, height);
    foil.addColorStop(0, '#8a6d1d');
    foil.addColorStop(0.22, '#d4af37');
    foil.addColorStop(0.5, '#f5d76e');
    foil.addColorStop(0.78, '#d4af37');
    foil.addColorStop(1, '#8a6d1d');
    ctx.fillStyle = foil;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.font = 'bold 14px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH OR TAP', width / 2, height / 2 - 5);
    ctx.font = '11px Nunito, sans-serif';
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillText('to reveal your birthday privilege', width / 2, height / 2 + 15);
  }, [revealed, claimed]);

  const reveal = () => {
    if (revealed || claimed) return;
    playScratch();
    fireConfetti(0.5, 0.55, 40);
    onReveal(coupon.id);
  };

  const scratch = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed || claimed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * (canvas.width / rect.width);
    const y = (event.clientY - rect.top) * (canvas.height / rect.height);

    moved.current = true;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = BRUSH * (canvas.width / rect.width);
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (last.current) {
      ctx.moveTo(last.current.x, last.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.arc(x, y, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    last.current = { x, y };
  };

  const finishScratch = () => {
    if (!drawing.current) return;
    drawing.current = false;
    last.current = null;
    if (!moved.current) {
      reveal();
      return;
    }
    moved.current = false;
    if (!clearedEnough.current) {
      clearedEnough.current = true;
      window.setTimeout(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let clear = 0;
        for (let i = 0; i < 300; i++) {
          const px = Math.floor(Math.random() * canvas.width);
          const py = Math.floor(Math.random() * canvas.height);
          if (data[(py * canvas.width + px) * 4 + 3] === 0) clear++;
        }
        clearedEnough.current = false;
        if (clear / 300 > 0.35) reveal();
      }, 120);
    }
  };

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-gold-400/40 bg-night-800 shadow-[0_8px_30px_rgba(251,191,36,0.08)]">
      <div className="flex items-start gap-4 p-5">
        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-night-700 text-3xl">
          {coupon.emoji}
          <span className="font-display absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold-400 text-[9px] font-bold text-night-950">
            {passNumber(number)}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="font-body text-[10px] font-bold uppercase tracking-widest text-gold-400/80">
              Gift Pass #{passNumber(number)}
            </span>
            <span
              className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-bold uppercase tracking-wider ${
                claimed
                  ? 'bg-coral-500/15 text-coral-400'
                  : revealed
                    ? 'bg-gold-400/15 text-gold-400'
                    : 'bg-night-600 text-silver/70'
              }`}
            >
              {status}
            </span>
          </div>
          <p className="font-display text-lg font-semibold leading-tight text-paper">
            {coupon.title}
          </p>
        </div>
      </div>

      <div className="relative mx-5 mb-4 min-h-28 rounded-xl border border-night-600 bg-night-900 p-4">
        <p className="font-body text-sm leading-relaxed text-silver">{coupon.description}</p>
        <p className="font-body mt-2 text-[10px] italic leading-snug text-gold-400/70">
          {coupon.finePrint}
        </p>
        {!revealed && !claimed && (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full cursor-pointer touch-none rounded-xl"
            onPointerDown={(event) => {
              drawing.current = true;
              moved.current = false;
              playTap();
              scratch(event);
            }}
            onPointerMove={(event) => drawing.current && scratch(event)}
            onPointerUp={finishScratch}
            onPointerLeave={finishScratch}
          />
        )}
      </div>

      {claimed ? (
        <div className="mx-5 mb-5 rounded-xl border border-coral-500/30 bg-coral-500/5 p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="animate-stamp rounded-lg border-2 border-coral-500 px-2 py-1">
              <span className="font-display text-xs font-bold uppercase tracking-widest text-coral-500">
                Claimed
              </span>
            </div>
            <div className="text-right">
              <p className="font-display text-sm font-bold text-paper">{coupon.passCode}</p>
              <p className="font-body text-[10px] text-silver/60">Redeemed pass code</p>
            </div>
          </div>
          <p className="font-body mt-3 rounded-lg bg-night-900 px-3 py-2 text-center text-[11px] font-bold uppercase tracking-wide text-gold-400">
            {coupon.claimPhrase}
          </p>
          <button
            type="button"
            onClick={() => onCopyReceipt(coupon)}
            className="font-display mt-3 w-full rounded-xl border border-coral-500/40 bg-night-900 px-4 py-2.5 text-sm font-semibold text-coral-400 transition-colors hover:bg-coral-500/10 active:scale-[0.98]"
          >
            {copied ? 'Receipt Copied' : 'Copy Claim Receipt'}
          </button>
        </div>
      ) : revealed ? (
        <button
          type="button"
          onClick={() => onRedeemRequest(coupon)}
          className="font-display mx-5 mb-5 block w-[calc(100%-2.5rem)] rounded-xl bg-coral-500 px-4 py-3 text-sm font-semibold text-paper transition-transform active:scale-[0.98]"
        >
          Redeem Pass · {coupon.passCode}
        </button>
      ) : (
        <p className="font-body px-5 pb-5 text-center text-xs font-bold text-gold-400/80">
          Scratch or tap the foil to unlock this pass
        </p>
      )}
    </div>
  );
}
