"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { CALENDAR_CONFIG } from "@/config/calendar";
import type { AdventDay } from "@/types/advent";
import { LetterSection } from "./LetterSection";
import { MediaSection } from "./MediaSection";
import { PolaroidSection } from "./PolaroidSection";
import { PuzzleSection } from "./PuzzleSection";
import { ScratchVoucherSection } from "./ScratchVoucherSection";
import { SongSection } from "./SongSection";
import { WaxSeal } from "./WaxSeal";

interface DayModalProps {
  dayItem: AdventDay | null;
  wasPreviouslyOpened: boolean;
  isFavorite: boolean;
  isPreviewMode: boolean;
  canGoPrev: boolean;
  canGoNext: boolean;
  onMarkOpened: (day: number) => void;
  onToggleFavorite: (day: number) => void;
  onNavigate: (direction: "prev" | "next") => void;
  onClose: () => void;
}

const SPARKLE_OFFSETS = [
  { x: -115, y: -70, delay: 0.02, size: 6 },
  { x: 120, y: -62, delay: 0.05, size: 7 },
  { x: -80, y: -118, delay: 0.08, size: 5 },
  { x: 85, y: -110, delay: 0.04, size: 6 },
  { x: -145, y: 12, delay: 0.07, size: 5 },
  { x: 145, y: 18, delay: 0.09, size: 7 },
  { x: -95, y: 88, delay: 0.03, size: 6 },
  { x: 96, y: 84, delay: 0.06, size: 5 },
  { x: 0, y: -135, delay: 0.01, size: 8 },
  { x: -45, y: 112, delay: 0.1, size: 6 },
  { x: 48, y: 112, delay: 0.08, size: 5 },
];

export function DayModal({
  dayItem,
  wasPreviouslyOpened,
  isFavorite,
  isPreviewMode,
  canGoPrev,
  canGoNext,
  onMarkOpened,
  onToggleFavorite,
  onNavigate,
  onClose,
}: DayModalProps) {
  const [stage, setStage] = useState<"sealed" | "opening" | "revealed">(
    "revealed"
  );

  // Reset stage whenever the selected day changes
  useEffect(() => {
    if (!dayItem) return;
    setStage(wasPreviouslyOpened ? "revealed" : "sealed");
  }, [dayItem, wasPreviouslyOpened]);

  // Close on Escape
  useEffect(() => {
    if (!dayItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [dayItem, onClose]);

  if (!dayItem) return null;

  const isSpecial =
    dayItem.day === CALENDAR_CONFIG.anniversaryDay ||
    dayItem.day === CALENDAR_CONFIG.finaleDay;

  const triggerUnseal = () => {
    if (stage !== "sealed") return;
    setStage("opening");
    window.setTimeout(() => {
      onMarkOpened(dayItem.day);
      setStage("revealed");
    }, 680);
  };

  return (
    <AnimatePresence>
      <motion.div
        key={`modal-backdrop-${dayItem.day}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2.5 backdrop-blur-md sm:p-4"
      >
        <motion.div
          key={`modal-panel-${dayItem.day}`}
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.97 }}
          transition={{ duration: 0.28 }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="day-modal-title"
          className="relative flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-gold/35 bg-gradient-to-b from-[#13231d] via-[#0d1613] to-[#170b10] shadow-2xl"
        >
          {/* Top modal bar */}
          <div className="flex items-center justify-between border-b border-gold/20 px-5 py-3 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-pine text-xs font-semibold tabular-nums text-gold-light">
                {String(dayItem.day).padStart(2, "0")}
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-gold-light/80">
                  {dayItem.dateLabel}
                </p>
                <h2
                  id="day-modal-title"
                  className="font-serif text-lg font-semibold leading-tight text-parchment sm:text-xl"
                >
                  {dayItem.title}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar sobre"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 bg-midnight/60 text-parchment/75 transition hover:border-gold/60 hover:text-gold-light"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Scrollable content body */}
          <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
            <AnimatePresence mode="wait">
              {stage !== "revealed" ? (
                <motion.div
                  key="unseal-stage"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.3 }}
                  className="relative flex min-h-[360px] flex-col items-center justify-center py-6 text-center"
                >
                  {/* Festive gold sparkle burst during opening */}
                  {stage === "opening" &&
                    (isSpecial
                      ? SPARKLE_OFFSETS
                      : SPARKLE_OFFSETS.slice(0, 7)
                    ).map((sp, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                        animate={{
                          opacity: 0,
                          x: sp.x,
                          y: sp.y,
                          scale: 1.25,
                        }}
                        transition={{
                          duration: 0.65,
                          delay: sp.delay,
                          ease: "easeOut",
                        }}
                        className="pointer-events-none absolute rounded-full bg-gold-light shadow-[0_0_12px_rgba(242,216,167,0.9)]"
                        style={{ width: sp.size, height: sp.size }}
                      />
                    ))}

                  <p className="mb-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-gold-light/85">
                    <Sparkles className="h-3.5 w-3.5 text-gold" />
                    Sobre para {CALENDAR_CONFIG.recipientName}
                  </p>

                  {/* Large tactile envelope to tap & break the seal */}
                  <motion.button
                    type="button"
                    onClick={triggerUnseal}
                    disabled={stage === "opening"}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`group relative flex w-full max-w-md flex-col items-center justify-center overflow-hidden rounded-2xl border px-8 py-12 shadow-candle transition ${
                      isSpecial
                        ? "border-gold/70 bg-gradient-to-br from-burgundy via-[#47111d] to-[#1a0a0f]"
                        : "border-gold/45 bg-gradient-to-br from-pine-light via-pine to-midnight"
                    }`}
                  >
                    {/* Animated envelope top flap */}
                    <motion.div
                      aria-hidden="true"
                      animate={
                        stage === "opening"
                          ? { rotateX: 160, opacity: 0.2 }
                          : { rotateX: 0, opacity: 1 }
                      }
                      transition={{ duration: 0.55 }}
                      className="envelope-flap-lines pointer-events-none absolute inset-x-0 top-0 h-28 origin-top"
                    />

                    <motion.div
                      animate={
                        stage === "opening"
                          ? { scale: 1.25, opacity: 0 }
                          : { scale: 1, opacity: 1 }
                      }
                      transition={{ duration: 0.35 }}
                      className="relative z-10"
                    >
                      <WaxSeal
                        variant={
                          dayItem.day === CALENDAR_CONFIG.anniversaryDay
                            ? "anniversary"
                            : dayItem.day === CALENDAR_CONFIG.finaleDay
                            ? "gold"
                            : "crimson"
                        }
                        icon={dayItem.sealIcon}
                        size="lg"
                        label={
                          dayItem.day === CALENDAR_CONFIG.anniversaryDay
                            ? "20"
                            : undefined
                        }
                      />
                    </motion.div>

                    <span className="mt-6 font-serif text-2xl font-semibold text-parchment">
                      {dayItem.dateLabel}
                    </span>
                    <span className="mt-1.5 text-xs uppercase tracking-[0.2em] text-gold-light/85 group-hover:text-gold-light">
                      {stage === "opening"
                        ? "Abriendo sobre..."
                        : "Toca el sello para abrir"}
                    </span>
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div
                  key="revealed-content"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38 }}
                  className="space-y-6"
                >
                  {dayItem.specialBadge && (
                    <div className="flex items-center justify-center">
                      <span className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-burgundy/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-gold-light">
                        <Sparkles className="h-3.5 w-3.5 text-gold" />
                        {dayItem.specialBadge}
                        <Sparkles className="h-3.5 w-3.5 text-gold" />
                      </span>
                    </div>
                  )}

                  {dayItem.letter && (
                    <LetterSection
                      letter={dayItem.letter}
                      dateLabel={dayItem.dateLabel}
                    />
                  )}

                  {dayItem.polaroid && (
                    <PolaroidSection
                      polaroid={dayItem.polaroid}
                      dayNumber={dayItem.day}
                      isPreviewMode={isPreviewMode}
                    />
                  )}

                  {dayItem.puzzle && (
                    <PuzzleSection
                      puzzle={dayItem.puzzle}
                      dayNumber={dayItem.day}
                      isPreviewMode={isPreviewMode}
                    />
                  )}

                  {dayItem.voucher && (
                    <ScratchVoucherSection
                      voucher={dayItem.voucher}
                      isPreviewMode={isPreviewMode}
                    />
                  )}

                  {dayItem.media && (
                    <MediaSection
                      media={dayItem.media}
                      dayNumber={dayItem.day}
                      isPreviewMode={isPreviewMode}
                    />
                  )}

                  {dayItem.song && <SongSection song={dayItem.song} />}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom modal footer controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gold/20 bg-midnight/75 px-5 py-2.5 sm:px-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleFavorite(dayItem.day)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  isFavorite
                    ? "border-gold bg-gold/20 text-gold-light"
                    : "border-gold/25 bg-pine/60 text-parchment/80 hover:border-gold/55 hover:text-gold-light"
                }`}
              >
                <Heart
                  className={`h-3.5 w-3.5 ${
                    isFavorite ? "fill-gold text-gold" : ""
                  }`}
                />
                <span>
                  {isFavorite ? "En favoritos" : "Guardar en favoritos"}
                </span>
              </button>

              {stage === "revealed" && (
                <button
                  type="button"
                  onClick={() => setStage("sealed")}
                  title="Volver a ver la animación del sobre"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/20 bg-pine/40 px-3 py-1.5 text-xs text-parchment/70 transition hover:border-gold/45 hover:text-gold-light"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Volver a abrir</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!canGoPrev}
                onClick={() => onNavigate("prev")}
                className="inline-flex items-center gap-1 rounded-full border border-gold/25 bg-pine/60 px-3 py-1.5 text-xs text-parchment/85 transition enabled:hover:border-gold/55 enabled:hover:text-gold-light disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Anterior</span>
              </button>

              <button
                type="button"
                disabled={!canGoNext}
                onClick={() => onNavigate("next")}
                className="inline-flex items-center gap-1 rounded-full border border-gold/25 bg-pine/60 px-3 py-1.5 text-xs text-parchment/85 transition enabled:hover:border-gold/55 enabled:hover:text-gold-light disabled:cursor-not-allowed disabled:opacity-35"
              >
                <span>Siguiente</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
