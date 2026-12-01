"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye, RotateCcw, Shuffle, Sparkles, Trophy } from "lucide-react";
import type { PuzzleContent } from "@/types/advent";

interface PuzzleSectionProps {
  puzzle: PuzzleContent;
  dayNumber: number;
  isPreviewMode: boolean;
}

const SOLVED_STORAGE_KEY = "eukarys-advent-2026-day3-solved";

function generateFallbackArtworkUrl(): string {
  if (typeof document === "undefined") return "";
  const canvas = document.createElement("canvas");
  canvas.width = 360;
  canvas.height = 360;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const sky = ctx.createLinearGradient(0, 0, 60, 360);
  sky.addColorStop(0, "#0b151a");
  sky.addColorStop(0.58, "#19332b");
  sky.addColorStop(1, "#4e1925");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 360, 360);

  // Moon
  ctx.fillStyle = "#f2d8a7";
  ctx.beginPath();
  ctx.arc(275, 76, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#112124";
  ctx.beginPath();
  ctx.arc(288, 70, 26, 0, Math.PI * 2);
  ctx.fill();

  // Stars
  const stars = [
    [62, 54, 2.5],
    [135, 36, 2],
    [192, 86, 2.8],
    [88, 112, 1.8],
    [315, 145, 2.2],
    [45, 165, 2],
  ];
  for (const [x, y, r] of stars) {
    ctx.fillStyle = "#faf3e6";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mountains
  ctx.fillStyle = "#29463b";
  ctx.beginPath();
  ctx.moveTo(0, 245);
  ctx.lineTo(95, 148);
  ctx.lineTo(185, 225);
  ctx.lineTo(268, 158);
  ctx.lineTo(360, 232);
  ctx.lineTo(360, 360);
  ctx.lineTo(0, 360);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#142620";
  ctx.beginPath();
  ctx.moveTo(0, 282);
  ctx.lineTo(128, 196);
  ctx.lineTo(222, 268);
  ctx.lineTo(315, 214);
  ctx.lineTo(360, 250);
  ctx.lineTo(360, 360);
  ctx.lineTo(0, 360);
  ctx.closePath();
  ctx.fill();

  // Warm lantern glow in center bottom
  ctx.fillStyle = "rgba(217, 176, 108, 0.28)";
  ctx.beginPath();
  ctx.arc(180, 295, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f2d8a7";
  ctx.beginPath();
  ctx.arc(180, 295, 8, 0, Math.PI * 2);
  ctx.fill();

  return canvas.toDataURL("image/png");
}

function createScrambledTiles(): number[] {
  const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (arr.every((val, idx) => val === idx)) {
    [arr[0], arr[4]] = [arr[4], arr[0]];
  }
  return arr;
}

function isPuzzleSolved(tiles: number[]): boolean {
  return tiles.every((val, idx) => val === idx);
}

export function PuzzleSection({
  puzzle,
  dayNumber,
  isPreviewMode,
}: PuzzleSectionProps) {
  const [tiles, setTiles] = useState<number[]>([3, 1, 7, 0, 5, 2, 8, 4, 6]);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [solved, setSolved] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [fallbackUrl, setFallbackUrl] = useState("");
  const [puzzleImgFailed, setPuzzleImgFailed] = useState(false);
  const [rewardImgFailed, setRewardImgFailed] = useState(false);

  const customPuzzleSrc = puzzle.puzzleImageSrc?.trim();
  const customRewardSrc = puzzle.rewardImageSrc?.trim();

  useEffect(() => {
    setFallbackUrl(generateFallbackArtworkUrl());
  }, []);

  useEffect(() => {
    setPuzzleImgFailed(false);
    if (!customPuzzleSrc) return;
    const img = new window.Image();
    img.onload = () => setPuzzleImgFailed(false);
    img.onerror = () => setPuzzleImgFailed(true);
    img.src = customPuzzleSrc;
  }, [customPuzzleSrc]);

  useEffect(() => {
    setRewardImgFailed(false);
  }, [customRewardSrc]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SOLVED_STORAGE_KEY);
      if (saved === "1") {
        setSolved(true);
        setTiles([0, 1, 2, 3, 4, 5, 6, 7, 8]);
        return;
      }
    } catch {
      // ignore storage errors
    }
    setTiles(createScrambledTiles());
  }, []);

  const usingFallbackPuzzle = !customPuzzleSrc || puzzleImgFailed;
  const activePuzzleBg = usingFallbackPuzzle ? fallbackUrl : customPuzzleSrc;
  const hasRewardImage = Boolean(customRewardSrc) && !rewardImgFailed;

  const handleTileClick = (slotIndex: number) => {
    if (solved) return;

    if (selectedSlot === null) {
      setSelectedSlot(slotIndex);
      return;
    }

    if (selectedSlot === slotIndex) {
      setSelectedSlot(null);
      return;
    }

    const next = [...tiles];
    [next[selectedSlot], next[slotIndex]] = [
      next[slotIndex],
      next[selectedSlot],
    ];
    setTiles(next);
    setSelectedSlot(null);
    setMoves((m) => m + 1);

    if (isPuzzleSolved(next)) {
      setSolved(true);
      try {
        window.localStorage.setItem(SOLVED_STORAGE_KEY, "1");
      } catch {
        // ignore storage errors
      }
    }
  };

  const handleRestart = () => {
    setSolved(false);
    setSelectedSlot(null);
    setMoves(0);
    setTiles(createScrambledTiles());
    try {
      window.localStorage.removeItem(SOLVED_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const paddedDay = String(dayNumber).padStart(2, "0");

  return (
    <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1.05fr_1fr]">
      <article className="parchment-surface relative overflow-hidden rounded-2xl border border-gold-deep/35 p-5 text-ink shadow-xl">
        <p className="font-serif text-xl font-semibold italic text-burgundy">
          {puzzle.salutation}
        </p>

        <div className="mt-2.5 space-y-2 font-serif text-[15.5px] leading-relaxed text-ink/90">
          {puzzle.instructions.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>

        <p className="mt-3 font-hand text-2xl text-burgundy">
          {puzzle.signature}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gold-deep/20 pt-3">
          {!solved ? (
            <>
              <span className="rounded-full bg-burgundy/10 px-2.5 py-1 text-[11px] font-medium tabular-nums text-burgundy">
                Movimientos: {moves}
              </span>
              <button
                type="button"
                onClick={() => setShowGuide((g) => !g)}
                className="inline-flex items-center gap-1 rounded-full border border-burgundy/25 bg-white/70 px-2.5 py-1 text-[11px] font-medium text-burgundy transition hover:bg-burgundy hover:text-parchment"
              >
                <Eye className="h-3 w-3" />
                {showGuide ? "Ocultar guía" : "Ver guía"}
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1 rounded-full border border-burgundy/25 bg-white/70 px-2.5 py-1 text-[11px] font-medium text-burgundy transition hover:bg-burgundy hover:text-parchment"
              >
                <Shuffle className="h-3 w-3" />
                Mezclar
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 rounded-full border border-burgundy/25 bg-white/75 px-3 py-1 text-xs font-medium text-burgundy transition hover:bg-burgundy hover:text-parchment"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Jugar de nuevo
            </button>
          )}
        </div>
      </article>

      <div className="flex flex-col items-center justify-center rounded-2xl border border-gold/25 bg-pine/70 p-4 text-center backdrop-blur-md">
        {!solved ? (
          <>
            <p className="mb-2.5 text-[11px] uppercase tracking-[0.18em] text-gold-light/85">
              {selectedSlot === null
                ? "Toca una pieza y luego otra para intercambiar"
                : "Ahora toca la pieza con la que quieres cambiarla"}
            </p>

            <div className="relative">
              <div className="grid h-[234px] w-[234px] grid-cols-3 grid-rows-3 gap-1 rounded-xl border border-gold/40 bg-midnight/85 p-1.5 shadow-xl sm:h-[258px] sm:w-[258px]">
                {tiles.map((pieceIndex, slotIndex) => {
                  const row = Math.floor(pieceIndex / 3);
                  const col = pieceIndex % 3;
                  const isSelected = selectedSlot === slotIndex;
                  const isCorrect = pieceIndex === slotIndex;

                  return (
                    <button
                      key={slotIndex}
                      type="button"
                      onClick={() => handleTileClick(slotIndex)}
                      aria-label={`Pieza ${slotIndex + 1}`}
                      style={{
                        backgroundImage: activePuzzleBg
                          ? `url("${activePuzzleBg}")`
                          : undefined,
                        backgroundSize: "300% 300%",
                        backgroundPosition: `${col * 50}% ${row * 50}%`,
                      }}
                      className={`relative h-full w-full rounded-md bg-pine-light transition-transform duration-150 ${
                        isSelected
                          ? "z-10 scale-[0.95] ring-2 ring-gold-light shadow-[0_0_16px_rgba(242,216,167,0.75)]"
                          : isCorrect
                          ? "ring-1 ring-gold/45 hover:brightness-110"
                          : "opacity-95 hover:brightness-110"
                      }`}
                    />
                  );
                })}
              </div>

              {showGuide && activePuzzleBg && (
                <div className="mt-2.5 flex items-center justify-center gap-2">
                  <div
                    className="h-14 w-14 rounded-lg border border-gold/50 bg-cover bg-center shadow-md"
                    style={{ backgroundImage: `url("${activePuzzleBg}")` }}
                  />
                  <span className="text-[11px] text-parchment/70">
                    Imagen guía
                  </span>
                </div>
              )}
            </div>

            {usingFallbackPuzzle && isPreviewMode && (
              <p className="mt-2.5 rounded bg-midnight/60 px-2.5 py-1 text-[10px] leading-snug text-gold-light/85">
                Imagen del puzzle: guarda <code>public/memories/dia-{paddedDay}-puzzle.jpg</code> y agrégala en <code>src/data/days.ts</code>
              </p>
            )}
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-[280px]"
          >
            {hasRewardImage ? (
              <div className="mx-auto w-fit overflow-hidden rounded-xl border-2 border-gold/65 bg-white shadow-candle">
                <img
                  src={customRewardSrc}
                  alt={puzzle.completionMessage}
                  onError={() => setRewardImgFailed(true)}
                  className="max-h-[245px] w-auto object-contain"
                />
              </div>
            ) : (
              <div className="rounded-xl border-2 border-gold/60 bg-gradient-to-br from-burgundy/80 via-[#38121c] to-midnight p-5 shadow-candle">
                <Trophy className="mx-auto h-9 w-9 text-gold-light" />
                <p className="mt-2 font-serif text-2xl font-semibold text-gold-light">
                  +1000 Good Girl Points
                </p>
                {isPreviewMode && (
                  <p className="mt-2 text-[10px] leading-snug text-parchment/75">
                    Imagen del premio: guarda <code>public/memories/dia-{paddedDay}-premio.jpg</code> y agrégala en <code>src/data/days.ts</code>
                  </p>
                )}
              </div>
            )}

            <p className="mt-3 font-serif text-base font-medium text-gold-light">
              {puzzle.completionMessage}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
