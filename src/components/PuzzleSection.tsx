"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Eye,
  Puzzle,
  RotateCcw,
  Shuffle,
  Trophy,
  X,
} from "lucide-react";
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

  ctx.fillStyle = "#f2d8a7";
  ctx.beginPath();
  ctx.arc(275, 76, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#112124";
  ctx.beginPath();
  ctx.arc(288, 70, 26, 0, Math.PI * 2);
  ctx.fill();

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
  const [puzzleOpen, setPuzzleOpen] = useState(false);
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

  // Close puzzle pop-up on Escape (stop propagation so DayModal stays open underneath)
  useEffect(() => {
    if (!puzzleOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setPuzzleOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey, true);
    return () => window.removeEventListener("keydown", handleKey, true);
  }, [puzzleOpen]);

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
    <>
      {/* Full-width parchment letter card with clear CTA to open the puzzle pop-up */}
      <article className="parchment-surface relative overflow-hidden rounded-2xl border border-gold-deep/35 p-5 text-ink shadow-xl sm:px-7 sm:py-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-2.5 top-2.5 h-5 w-5 border-l border-t border-gold-deep/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-2.5 h-5 w-5 border-r border-t border-gold-deep/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 left-2.5 h-5 w-5 border-b border-l border-gold-deep/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 right-2.5 h-5 w-5 border-b border-r border-gold-deep/40"
        />

        <p className="font-serif text-xl font-semibold italic text-burgundy sm:text-[23px]">
          {puzzle.salutation}
        </p>

        <div className="mt-3 space-y-2.5 font-serif text-[16px] font-medium leading-[1.62] text-[#1b100d] sm:text-[17.5px]">
          {puzzle.instructions.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>

        <p className="mt-4 font-hand text-2xl text-burgundy">
          {puzzle.signature}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gold-deep/20 pt-4">
          <div className="flex items-center gap-2 text-xs text-ink/70">
            {solved ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-pine/10 px-3 py-1 font-medium text-pine">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Reto completado
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-burgundy/10 px-3 py-1 font-medium text-burgundy">
                <Puzzle className="h-3.5 w-3.5" />
                Rompecabezas 3×3
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setPuzzleOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-parchment shadow-md transition hover:bg-burgundy-bright"
          >
            <Puzzle className="h-4 w-4" />
            <span>{solved ? "Ver mi premio" : "Abrir rompecabezas"}</span>
          </button>
        </div>
      </article>

      {/* Dedicated large Puzzle Pop-up */}
      <AnimatePresence>
        {puzzleOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPuzzleOpen(false)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="puzzle-popup-title"
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-gold/45 bg-gradient-to-b from-[#162922] via-[#0f1a16] to-[#1d0d13] p-5 text-center shadow-2xl sm:p-6"
            >
              {/* Pop-up header */}
              <div className="flex items-center justify-between border-b border-gold/20 pb-3.5">
                <div className="text-left">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold-light/75">
                    Día {dayNumber} · Juego
                  </p>
                  <h3
                    id="puzzle-popup-title"
                    className="font-serif text-xl font-semibold text-parchment"
                  >
                    {solved ? "¡Reto completado!" : "Arma el rompecabezas"}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setPuzzleOpen(false)}
                  aria-label="Cerrar rompecabezas"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 bg-midnight/60 text-parchment/75 transition hover:border-gold/60 hover:text-gold-light"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Pop-up body */}
              <div className="mt-4 flex flex-col items-center">
                {!solved ? (
                  <>
                    <p className="mb-3 text-xs text-parchment/80">
                      {selectedSlot === null
                        ? "Toca una pieza y luego otra para intercambiarlas"
                        : "Ahora toca la pieza con la que quieres cambiarla"}
                    </p>

                    <div className="grid h-[290px] w-[290px] grid-cols-3 grid-rows-3 gap-1.5 rounded-2xl border border-gold/45 bg-midnight/85 p-2 shadow-2xl sm:h-[360px] sm:w-[360px]">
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
                            className={`relative h-full w-full rounded-lg bg-pine-light transition-transform duration-150 ${
                              isSelected
                                ? "z-10 scale-[0.95] ring-2 ring-gold-light shadow-[0_0_18px_rgba(242,216,167,0.8)]"
                                : isCorrect
                                ? "ring-1 ring-gold/45 hover:brightness-110"
                                : "opacity-95 hover:brightness-110"
                            }`}
                          />
                        );
                      })}
                    </div>

                    {showGuide && activePuzzleBg && (
                      <div className="mt-3 flex items-center justify-center gap-2.5 rounded-xl border border-gold/25 bg-midnight/60 px-3 py-2">
                        <div
                          className="h-16 w-16 rounded-lg border border-gold/50 bg-cover bg-center shadow-md"
                          style={{ backgroundImage: `url("${activePuzzleBg}")` }}
                        />
                        <span className="text-xs text-parchment/75">
                          Imagen guía completa
                        </span>
                      </div>
                    )}

                    {/* Controls row */}
                    <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                      <span className="rounded-full border border-gold/25 bg-midnight/60 px-3 py-1.5 text-xs tabular-nums text-gold-light">
                        Movimientos: {moves}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowGuide((g) => !g)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-pine/70 px-3.5 py-1.5 text-xs text-parchment/85 transition hover:border-gold hover:text-gold-light"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        {showGuide ? "Ocultar guía" : "Ver guía"}
                      </button>
                      <button
                        type="button"
                        onClick={handleRestart}
                        className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-pine/70 px-3.5 py-1.5 text-xs text-parchment/85 transition hover:border-gold hover:text-gold-light"
                      >
                        <Shuffle className="h-3.5 w-3.5" />
                        Mezclar
                      </button>
                    </div>

                    {usingFallbackPuzzle && isPreviewMode && (
                      <p className="mt-3 rounded bg-midnight/60 px-2.5 py-1 text-[10px] leading-snug text-gold-light/85">
                        Imagen del puzzle: guarda{" "}
                        <code>public/memories/dia-{paddedDay}-puzzle.jpg</code>
                      </p>
                    )}
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="w-full py-2"
                  >
                    {hasRewardImage ? (
                      <div className="mx-auto w-fit overflow-hidden rounded-2xl border-2 border-gold/65 bg-white shadow-candle">
                        <img
                          src={customRewardSrc}
                          alt={puzzle.completionMessage}
                          onError={() => setRewardImgFailed(true)}
                          className="max-h-[300px] w-auto object-contain"
                        />
                      </div>
                    ) : (
                      <div className="mx-auto max-w-xs rounded-2xl border-2 border-gold/60 bg-gradient-to-br from-burgundy/80 via-[#38121c] to-midnight p-6 shadow-candle">
                        <Trophy className="mx-auto h-10 w-10 text-gold-light" />
                      </div>
                    )}

                    <p className="mt-4 font-serif text-2xl font-medium text-gold-light">
                      {puzzle.completionMessage}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleRestart}
                        className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-pine/70 px-4 py-2 text-xs text-parchment/85 transition hover:border-gold hover:text-gold-light"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Jugar de nuevo
                      </button>
                      <button
                        type="button"
                        onClick={() => setPuzzleOpen(false)}
                        className="rounded-full border border-gold/55 bg-gold/20 px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-gold-light transition hover:bg-gold/30"
                      >
                        Volver al sobre
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
