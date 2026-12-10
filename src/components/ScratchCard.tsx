import { useEffect, useRef, useState } from 'react';
import fireConfetti from './confetti';
import { playReveal, playTap } from '@/sounds';
import type { Coupon } from '@/config';

interface ScratchCardProps {
  coupon: Coupon;
  number: number;
  claimed: boolean;
  onRedeem: (id: string) => void;
}

interface Point {
  x: number;
  y: number;
}

const BRUSH = 26;

/**
 * Interactive scratch-card: a metallic gold foil canvas covers the prize.
 * Swiping erases the foil; past 45% scratched it fully clears itself.
 */
export default function ScratchCard({ coupon, number, claimed, onRedeem }: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const revealed = progress > 0.45 || claimed;
  const drawing = useRef(false);
  const last = useRef<Point | null>(null);
  const checked = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    // Metallic gold foil
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#8a6d1d');
    grad.addColorStop(0.25, '#d4af37');
    grad.addColorStop(0.5, '#f5d76e');
    grad.addColorStop(0.75, '#d4af37');
    grad.addColorStop(1, '#8a6d1d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.font = 'bold 13px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH HERE', width / 2, height / 2 - 6);
    ctx.font = '11px Nunito, sans-serif';
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.fillText('to reveal your prize', width / 2, height / 2 + 12);
  }, [revealed]);

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);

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

    if (!checked.current) {
      checked.current = true;
      // Sample a sparse grid instead of reading every pixel
      setTimeout(() => {
        const { width, height } = canvas;
        const data = ctx.getImageData(0, 0, width, height).data;
        let clear = 0;
        const total = 400;
        for (let i = 0; i < total; i++) {
          const px = Math.floor(Math.random() * width);
          const py = Math.floor(Math.random() * height);
          if (data[(py * width + px) * 4 + 3] === 0) clear++;
        }
        setProgress(clear / total);
        checked.current = false;
      }, 400);
    }
  };

  const finish = () => {
    drawing.current = false;
    last.current = null;
    if (progress > 0.45 && !claimed) {
      playReveal();
      fireConfetti(0.5, 0.55, 60);
      onRedeem(coupon.id);
    }
  };

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-night-600 bg-night-800">
      <div className="flex items-center gap-4 p-5">
        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-night-700 text-3xl">
          {coupon.emoji}
          <span className="font-display absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold-400 text-[9px] font-bold text-night-950">
            {String(number).padStart(2, '0')}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-display text-lg font-semibold text-paper">
            Coupon #{String(number).padStart(2, '0')} · {coupon.title}
          </p>
          <p className="font-body mt-0.5 text-xs leading-relaxed text-silver/70">
            {coupon.description}
          </p>
        </div>
        {claimed && (
          <div className="flex shrink-0 animate-stamp items-center justify-center rounded-lg border-2 border-coral-500 px-2 py-1">
            <span className="font-display text-xs font-bold uppercase tracking-wider text-coral-500">
              Claimed
            </span>
          </div>
        )}
      </div>

      {/* Prize underneath the foil */}
      <div className="mx-5 mb-5 flex h-20 items-center justify-center rounded-xl border border-gold-400/30 bg-night-900">
        <p className="font-display text-lg font-bold text-gold-400">
          🎉 {coupon.emoji} Prize Unlocked! 🎉
        </p>
      </div>

      {!revealed && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full cursor-pointer touch-none rounded-2xl"
          onPointerDown={(e) => {
            drawing.current = true;
            playTap();
            scratch(e);
          }}
          onPointerMove={(e) => drawing.current && scratch(e)}
          onPointerUp={finish}
          onPointerLeave={finish}
        />
      )}
      {revealed && !claimed && (
        <button
          onClick={() => {
            playReveal();
            fireConfetti(0.5, 0.55, 60);
            onRedeem(coupon.id);
          }}
          className="font-display absolute inset-x-5 bottom-5 h-20 rounded-xl bg-coral-500 text-base font-semibold text-paper transition-transform duration-200 active:scale-[0.98]"
        >
          Claim This Prize
        </button>
      )}
    </div>
  );
}
