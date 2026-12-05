"use client";

import { Clock, Heart, Sparkles } from "lucide-react";
import { CALENDAR_CONFIG } from "@/config/calendar";
import type { CalendarUnlockState } from "@/lib/chicagoTime";

interface HeaderHeroProps {
  unlockState: CalendarUnlockState;
  openedCount: number;
  favoritesCount: number;
  showFavoritesOnly: boolean;
  onToggleFavoritesFilter: () => void;
  mounted: boolean;
}

function CountdownDigit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-gold/25 bg-pine/70 px-3 py-2 backdrop-blur-sm sm:min-w-[68px] sm:px-4">
      <span className="font-serif text-2xl font-semibold tabular-nums tracking-wide text-gold-light sm:text-3xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="text-[10px] uppercase tracking-[0.2em] text-parchment/60">
        {label}
      </span>
    </div>
  );
}

export function HeaderHero({
  unlockState,
  openedCount,
  favoritesCount,
  showFavoritesOnly,
  onToggleFavoritesFilter,
  mounted,
}: HeaderHeroProps) {
  const progressPercent = Math.round(
    (openedCount / CALENDAR_CONFIG.totalDays) * 100
  );

  return (
    <header className="relative z-20 mx-auto max-w-5xl px-4 pb-8 pt-10 text-center sm:px-6 sm:pt-14">
      {/* Top utility row */}
      <div
        className={`mb-8 flex flex-wrap items-center gap-3 ${
          favoritesCount > 0 ? "justify-center sm:justify-between" : "justify-center"
        }`}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-pine/60 px-3.5 py-1.5 text-xs text-parchment/85 backdrop-blur-md">
          <Clock className="h-3.5 w-3.5 text-gold" />
          <span>
            Hora en {CALENDAR_CONFIG.cityLabel}:{" "}
            <strong className="font-medium tabular-nums text-gold-light">
              {mounted ? unlockState.chicagoClock : "--:--:--"}
            </strong>
          </span>
        </div>

        {favoritesCount > 0 && (
          <button
            type="button"
            onClick={onToggleFavoritesFilter}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs transition ${
              showFavoritesOnly
                ? "border-gold bg-gold/25 font-medium text-gold-light"
                : "border-burgundy-bright/45 bg-burgundy/45 text-parchment/90 hover:border-gold/60 hover:text-gold-light"
            }`}
          >
            <Heart className="h-3.5 w-3.5 fill-gold text-gold" />
            <span>
              {showFavoritesOnly
                ? "Mostrando favoritos · Ver todos"
                : `Favoritos (${favoritesCount})`}
            </span>
          </button>
        )}
      </div>

      {/* Ornamental divider */}
      <div className="mb-4 flex items-center justify-center gap-3 text-gold/80">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/60 sm:w-16" />
        <Sparkles className="h-4 w-4 text-gold" />
        <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold-light/90">
          Adviento · 1 al 24 de diciembre
        </span>
        <Sparkles className="h-4 w-4 text-gold" />
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/60 sm:w-16" />
      </div>

      {/* Main romantic heading */}
      <h1 className="font-serif text-4xl font-semibold tracking-tight text-parchment sm:text-6xl">
        24 Días para{" "}
        <span className="italic text-gold-light">{CALENDAR_CONFIG.recipientName}</span>
      </h1>

      <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-parchment/75 sm:text-base">
        Veinticuatro sobres sellados con cartas, recuerdos, música y pedacitos de
        mí. Cada medianoche de{" "}
        <span className="text-gold-light">{CALENDAR_CONFIG.cityLabel}</span> se
        desbloquea uno nuevo para ti.
      </p>

      {/* Countdown card */}
      <div className="mx-auto mt-7 max-w-xl rounded-2xl border border-gold/25 bg-midnight/60 p-4 shadow-candle backdrop-blur-md sm:p-5">
        {!mounted ? (
          <p className="py-3 text-xs uppercase tracking-[0.2em] text-parchment/60">
            Sincronizando con el reloj de Chicago...
          </p>
        ) : unlockState.phase === "before" && unlockState.countdown ? (
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-gold-light/85">
              Falta muy poco para abrir el Sobre 01
            </p>
            <div className="flex items-center justify-center gap-2.5 sm:gap-3.5">
              <CountdownDigit value={unlockState.countdown.days} label="Días" />
              <CountdownDigit value={unlockState.countdown.hours} label="Horas" />
              <CountdownDigit value={unlockState.countdown.minutes} label="Min" />
              <CountdownDigit value={unlockState.countdown.seconds} label="Seg" />
            </div>
          </div>
        ) : unlockState.phase === "active" && unlockState.countdown ? (
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-gold-light/90">
              Hoy puedes abrir hasta el{" "}
              <strong className="text-parchment">
                Día {unlockState.maxUnlockedDay}
              </strong>{" "}
              · Próximo sobre (Día {unlockState.nextUnlockDay}) en:
            </p>
            <div className="flex items-center justify-center gap-2.5 sm:gap-3.5">
              <CountdownDigit value={unlockState.countdown.hours} label="Horas" />
              <CountdownDigit value={unlockState.countdown.minutes} label="Min" />
              <CountdownDigit value={unlockState.countdown.seconds} label="Seg" />
            </div>
          </div>
        ) : (
          <div className="py-1">
            <p className="font-serif text-xl italic text-gold-light">
              Todos los 24 sobres están disponibles para ti
            </p>
            <p className="mt-1 text-xs text-parchment/70">
              Puedes abrir y volver a leer cada recuerdo cuando quieras.
            </p>
          </div>
        )}

        {/* Progress indicator */}
        <div className="mt-4 border-t border-gold/15 pt-3.5">
          <div className="mb-1.5 flex items-center justify-between text-[11px] text-parchment/70">
            <span>Progreso de sobres abiertos</span>
            <span className="tabular-nums text-gold-light">
              {openedCount} de {CALENDAR_CONFIG.totalDays} abiertos
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-pine-light/70">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
