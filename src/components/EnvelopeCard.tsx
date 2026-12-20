"use client";

import { motion } from "framer-motion";
import { Check, Heart, Sparkles } from "lucide-react";
import { CALENDAR_CONFIG } from "@/config/calendar";
import type { AdventDay } from "@/types/advent";
import { WaxSeal } from "./WaxSeal";

interface EnvelopeCardProps {
  dayItem: AdventDay;
  isUnlocked: boolean;
  isToday: boolean;
  isOpened: boolean;
  isFavorite: boolean;
  isShaking: boolean;
  onSelect: (dayItem: AdventDay) => void;
}

export function EnvelopeCard({
  dayItem,
  isUnlocked,
  isToday,
  isOpened,
  isFavorite,
  isShaking,
  onSelect,
}: EnvelopeCardProps) {
  const isAnniversary = dayItem.day === CALENDAR_CONFIG.anniversaryDay;
  const isFinale = dayItem.day === CALENDAR_CONFIG.finaleDay;
  const paddedDay = String(dayItem.day).padStart(2, "0");

  const sealVariant = isAnniversary
    ? "anniversary"
    : isFinale
    ? "gold"
    : isOpened
    ? "opened"
    : "crimson";

  // Visual card container themes (rich warm palette both sealed and unlocked)
  let surfaceClass =
    "border-gold/30 bg-gradient-to-br from-pine/90 via-[#152822] to-[#111917] text-parchment/90 hover:border-gold/55";

  if (isAnniversary) {
    surfaceClass = isUnlocked
      ? "border-gold/65 bg-gradient-to-br from-burgundy/95 via-[#43111c] to-[#1e0a10] text-parchment shadow-candle"
      : "border-gold/50 bg-gradient-to-br from-burgundy/85 via-[#3c1019] to-[#1a090e] text-parchment/90 hover:border-gold/70";
  } else if (isFinale) {
    surfaceClass = isUnlocked
      ? "border-gold/70 bg-gradient-to-br from-[#19332a] via-[#13241e] to-[#2e1019] text-parchment shadow-candle"
      : "border-gold/55 bg-gradient-to-br from-[#183028] via-[#12221c] to-[#280f17] text-parchment/90 hover:border-gold/75";
  } else if (!isUnlocked) {
    surfaceClass =
      "border-gold/25 bg-gradient-to-br from-pine/85 via-[#13241f] to-[#121618] text-parchment/85 hover:border-gold/45";
  } else if (isToday && !isOpened) {
    surfaceClass =
      "border-gold/70 bg-gradient-to-br from-pine-light/95 via-pine/95 to-[#1c1417] text-parchment shadow-envelope-glow";
  } else if (isUnlocked) {
    surfaceClass =
      "border-gold/35 bg-gradient-to-br from-pine/90 via-[#152822] to-[#111917] text-parchment hover:border-gold/60";
  }

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(dayItem)}
      aria-label={
        isUnlocked
          ? `Abrir sobre del día ${dayItem.day}: ${dayItem.title}`
          : `Sobre del día ${dayItem.day}, disponible el ${dayItem.dateLabel}`
      }
      animate={
        isShaking
          ? { x: [0, -7, 7, -5, 5, -2, 2, 0] }
          : { x: 0 }
      }
      transition={
        isShaking
          ? { duration: 0.45 }
          : { type: "spring", stiffness: 280, damping: 24 }
      }
      whileHover={isUnlocked ? { y: -4 } : { y: -1 }}
      whileTap={{ scale: 0.985 }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-colors duration-300 ${surfaceClass} ${
        isFinale ? "sm:col-span-2" : ""
      } min-h-[196px]`}
    >
      {/* Subtle V-shaped envelope flap crease at top */}
      <div
        aria-hidden="true"
        className="envelope-flap-lines pointer-events-none absolute inset-x-0 top-0 h-20 opacity-75 transition-opacity group-hover:opacity-100"
      />

      {/* Breathing aura on today's unopened envelope */}
      {isToday && !isOpened && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold/45 animate-pulse"
        />
      )}

      {/* Top metadata row */}
      <div className="relative z-10 flex items-start justify-between gap-2">
        <div className="shrink-0">
          <span className="block font-serif text-3xl font-semibold leading-none tracking-tight text-gold-light sm:text-4xl">
            {paddedDay}
          </span>
          <span className="mt-1 block whitespace-nowrap text-[11px] uppercase tracking-[0.16em] text-parchment/55">
            {dayItem.day} dic
          </span>
        </div>

        <div className="flex min-w-0 flex-col items-end gap-1.5">
          {dayItem.specialBadge && (
            <span className="inline-flex items-center gap-1 rounded-full border border-gold/50 bg-gold/15 px-2.5 py-0.5 text-right text-[9.5px] font-medium uppercase leading-tight tracking-[0.1em] text-gold-light">
              <Sparkles className="h-2.5 w-2.5 shrink-0" />
              <span>{dayItem.specialBadge}</span>
            </span>
          )}

          {!isUnlocked && (
            <span className="rounded-full border border-parchment/15 bg-midnight/60 px-2.5 py-0.5 text-[10px] tracking-wide text-parchment/50">
              Sellado
            </span>
          )}

          {isUnlocked && isToday && !isOpened && (
            <span className="rounded-full border border-gold/60 bg-gold/20 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-gold-light">
              Abrir hoy
            </span>
          )}

          {isUnlocked && !isToday && !isOpened && (
            <span className="rounded-full border border-gold/30 bg-pine-light/70 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-gold-light/90">
              Disponible
            </span>
          )}

          {isUnlocked && isOpened && (
            <span className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-midnight/45 px-2 py-0.5 text-[10px] text-parchment/75">
              <Check className="h-2.5 w-2.5 text-gold" />
              Abierto
              {isFavorite && (
                <Heart className="ml-0.5 h-2.5 w-2.5 fill-gold text-gold" />
              )}
            </span>
          )}
        </div>
      </div>

      {/* Centered Wax Seal */}
      <div className="relative z-10 my-3 flex items-center justify-center">
        <div className="transition-transform duration-300 group-hover:scale-105">
          <WaxSeal
            variant={sealVariant}
            icon={dayItem.sealIcon}
            locked={!isUnlocked}
            size={isAnniversary || isFinale ? "md" : "md"}
            label={isAnniversary && isUnlocked ? "20" : undefined}
          />
        </div>
      </div>

      {/* Bottom envelope title / hint */}
      <div className="relative z-10 mt-auto">
        {isUnlocked ? (
          <>
            <h2 className="line-clamp-1 font-serif text-lg font-semibold leading-snug text-parchment group-hover:text-gold-light">
              {dayItem.title}
            </h2>
            <p className="mt-0.5 line-clamp-1 text-xs text-parchment/65">
              {dayItem.teaser}
            </p>
          </>
        ) : (
          <p className="text-center text-xs italic text-parchment/65">
            Se desbloquea el {dayItem.dateLabel}
          </p>
        )}
      </div>
    </motion.button>
  );
}
