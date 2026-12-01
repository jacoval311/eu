"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Gift, RotateCcw, Sparkles } from "lucide-react";
import type { VoucherContent } from "@/types/advent";

interface ScratchVoucherSectionProps {
  voucher: VoucherContent;
  isPreviewMode: boolean;
}

const VOUCHER_STORAGE_KEY = "eukarys-advent-2026-day11-voucher";

interface StoredVoucherState {
  shuffledPrizes: string[];
  pickedIndex: number | null;
  revealed: boolean;
}

function shuffleStrings(items: string[]): string[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function ScratchVoucherSection({
  voucher,
  isPreviewMode,
}: ScratchVoucherSectionProps) {
  const [shuffledPrizes, setShuffledPrizes] = useState<string[]>(voucher.prizes);
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardBoxRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const strokesSinceCheckRef = useRef(0);

  // Hydrate or shuffle on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(VOUCHER_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredVoucherState;
        if (
          Array.isArray(parsed.shuffledPrizes) &&
          parsed.shuffledPrizes.length === voucher.prizes.length
        ) {
          setShuffledPrizes(parsed.shuffledPrizes);
          setPickedIndex(parsed.pickedIndex);
          setRevealed(Boolean(parsed.revealed));
          return;
        }
      }
    } catch {
      // ignore storage errors
    }
    const fresh = shuffleStrings(voucher.prizes);
    setShuffledPrizes(fresh);
  }, [voucher.prizes]);

  const persistState = useCallback(
    (nextPicked: number | null, nextRevealed: boolean, prizes: string[]) => {
      try {
        const payload: StoredVoucherState = {
          shuffledPrizes: prizes,
          pickedIndex: nextPicked,
          revealed: nextRevealed,
        };
        window.localStorage.setItem(
          VOUCHER_STORAGE_KEY,
          JSON.stringify(payload)
        );
      } catch {
        // ignore storage errors
      }
    },
    []
  );

  // Paint metallic gold foil canvas whenever a card is picked and not yet revealed
  const paintFoilCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const box = cardBoxRef.current;
    if (!canvas || !box || revealed || pickedIndex === null) return;

    const rect = box.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    canvas.width = Math.round(rect.width);
    canvas.height = Math.round(rect.height);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#b8873d");
    grad.addColorStop(0.35, "#e6c37a");
    grad.addColorStop(0.7, "#c99749");
    grad.addColorStop(1, "#f2d8a7");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle diagonal foil texture stripes
    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
    ctx.lineWidth = 2;
    for (let x = -canvas.height; x < canvas.width + canvas.height; x += 18) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + canvas.height, canvas.height);
      ctx.stroke();
    }

    // Centered scratch prompt
    ctx.fillStyle = "#2b1d19";
    ctx.font = "600 15px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      "Raspa aquí con tu dedo o mouse",
      canvas.width / 2,
      canvas.height / 2 - 8
    );
    ctx.font = "400 11px sans-serif";
    ctx.fillStyle = "rgba(43, 29, 25, 0.78)";
    ctx.fillText(
      "Tarjeta misteriosa lista para descubrir",
      canvas.width / 2,
      canvas.height / 2 + 16
    );
  }, [pickedIndex, revealed]);

  useEffect(() => {
    if (pickedIndex === null || revealed) return;
    paintFoilCanvas();
    const box = cardBoxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(() => paintFoilCanvas());
    observer.observe(box);
    return () => observer.disconnect();
  }, [pickedIndex, revealed, paintFoilCanvas]);

  const checkScratchedProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparentCount = 0;
    const step = 16; // sample every 4th pixel for speed
    const totalSamples = Math.floor(data.length / step);

    for (let i = 3; i < data.length; i += step) {
      if (data[i] < 128) transparentCount++;
    }

    if (totalSamples > 0 && transparentCount / totalSamples >= 0.42) {
      setRevealed(true);
      persistState(pickedIndex, true, shuffledPrizes);
    }
  };

  const scratchAtPoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    strokesSinceCheckRef.current += 1;
    if (strokesSinceCheckRef.current % 8 === 0) {
      checkScratchedProgress();
    }
  };

  const handleSelectCard = (idx: number) => {
    setPickedIndex(idx);
    setRevealed(false);
    persistState(idx, false, shuffledPrizes);
  };

  const handleRevealQuick = () => {
    setRevealed(true);
    persistState(pickedIndex, true, shuffledPrizes);
  };

  const handleResetDemo = () => {
    const fresh = shuffleStrings(voucher.prizes);
    setShuffledPrizes(fresh);
    setPickedIndex(null);
    setRevealed(false);
    try {
      window.localStorage.removeItem(VOUCHER_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const cardLabels = ["Tarjeta I", "Tarjeta II", "Tarjeta III"];
  const wonPrize =
    pickedIndex !== null ? shuffledPrizes[pickedIndex] ?? voucher.prizes[0] : "";

  return (
    <section className="rounded-2xl border border-gold/30 bg-gradient-to-br from-pine/85 via-[#13221c] to-[#1f1016] p-5 text-center shadow-xl sm:p-6">
      <p className="mx-auto max-w-xl font-serif text-base leading-relaxed text-parchment/90 sm:text-lg">
        {voucher.instruction}
      </p>

      {pickedIndex === null ? (
        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          {cardLabels.map((label, idx) => (
            <motion.button
              key={label}
              type="button"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelectCard(idx)}
              className="group flex flex-col items-center justify-center rounded-2xl border border-gold/45 bg-gradient-to-br from-burgundy/90 via-[#47131f] to-[#1d0a10] px-4 py-7 shadow-candle transition hover:border-gold-light"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-gold/15 text-gold-light transition group-hover:scale-110">
                <Gift className="h-5 w-5" />
              </div>
              <span className="mt-3 font-serif text-xl font-semibold text-parchment">
                {label}
              </span>
              <span className="mt-1 text-[11px] uppercase tracking-[0.18em] text-gold-light/80">
                Elegir esta
              </span>
            </motion.button>
          ))}
        </div>
      ) : (
        <div className="mt-5">
          <div
            ref={cardBoxRef}
            className="parchment-surface relative mx-auto flex min-h-[175px] w-full max-w-md flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-gold/60 p-6 text-ink shadow-2xl"
          >
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy/80">
              <Sparkles className="h-3.5 w-3.5 text-gold-deep" />
              <span>Vale ganado · {cardLabels[pickedIndex]}</span>
            </div>

            <p className="mt-2.5 font-serif text-xl font-semibold leading-snug text-burgundy sm:text-2xl">
              {wonPrize}
            </p>

            <p className="mt-3 text-xs italic text-ink/70">
              {voucher.footerNote}
            </p>

            {!revealed && (
              <canvas
                ref={canvasRef}
                onPointerDown={(e) => {
                  isDrawingRef.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  scratchAtPoint(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (!isDrawingRef.current) return;
                  scratchAtPoint(e.clientX, e.clientY);
                }}
                onPointerUp={() => {
                  isDrawingRef.current = false;
                  checkScratchedProgress();
                }}
                onPointerCancel={() => {
                  isDrawingRef.current = false;
                }}
                className="absolute inset-0 h-full w-full cursor-crosshair touch-none"
              />
            )}
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5">
            {!revealed && (
              <button
                type="button"
                onClick={handleRevealQuick}
                className="rounded-full border border-gold/35 bg-pine/70 px-3.5 py-1.5 text-xs text-gold-light transition hover:border-gold hover:bg-pine-light"
              >
                Revelar rápido
              </button>
            )}

            {isPreviewMode && (
              <button
                type="button"
                onClick={handleResetDemo}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-midnight/60 px-3.5 py-1.5 text-xs text-parchment/80 transition hover:border-gold/60 hover:text-gold-light"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Probar otra tarjeta
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
