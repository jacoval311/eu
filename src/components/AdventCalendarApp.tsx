"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, X } from "lucide-react";
import { CALENDAR_CONFIG } from "@/config/calendar";
import { ADVENT_DAYS } from "@/data/days";
import {
  getCalendarUnlockState,
  type SimulatedDayMode,
} from "@/lib/chicagoTime";
import type { AdventDay } from "@/types/advent";
import { DayModal } from "./DayModal";
import { EnvelopeCard } from "./EnvelopeCard";
import { HeaderHero } from "./HeaderHero";
import { PreviewBar } from "./PreviewBar";
import { SnowfallCanvas } from "./SnowfallCanvas";
import { WaxSeal } from "./WaxSeal";

const REAL_OPENED_STORAGE_KEY = "eukarys-advent-2026-opened";
const REAL_FAVORITES_STORAGE_KEY = "eukarys-advent-2026-favorites";
const PREVIEW_OPENED_STORAGE_KEY = "eukarys-advent-2026-preview-opened";
const PREVIEW_FAVORITES_STORAGE_KEY = "eukarys-advent-2026-preview-favorites";

function parseStoredDayList(key: string): number[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (n): n is number => typeof n === "number" && n >= 1 && n <= 24
    );
  } catch {
    return [];
  }
}

export function AdventCalendarApp() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [previewDismissed, setPreviewDismissed] = useState(false);

  const previewParam = searchParams.get("preview");
  const isPreviewMode =
    !previewDismissed &&
    (CALENDAR_CONFIG.defaultPreviewMode ||
      previewParam?.toLowerCase() === CALENDAR_CONFIG.previewKey.toLowerCase());

  const openedStorageKey = isPreviewMode
    ? PREVIEW_OPENED_STORAGE_KEY
    : REAL_OPENED_STORAGE_KEY;
  const favoritesStorageKey = isPreviewMode
    ? PREVIEW_FAVORITES_STORAGE_KEY
    : REAL_FAVORITES_STORAGE_KEY;

  const [mounted, setMounted] = useState(false);
  const [serverOffsetMs, setServerOffsetMs] = useState(0);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [simulatedDay, setSimulatedDay] = useState<SimulatedDayMode>(null);

  const [openedDays, setOpenedDays] = useState<number[]>([]);
  const [favoriteDays, setFavoriteDays] = useState<number[]>([]);
  const [selectedDay, setSelectedDay] = useState<AdventDay | null>(null);
  const [shakingDay, setShakingDay] = useState<number | null>(null);
  const [lockedNoticeDay, setLockedNoticeDay] = useState<AdventDay | null>(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Default to "all" unlocked when entering preview mode
  useEffect(() => {
    if (isPreviewMode) {
      setSimulatedDay("all");
    } else {
      setSimulatedDay(null);
    }
  }, [isPreviewMode]);

  // Hydrate separate localStorage progress for preview vs. real mode
  useEffect(() => {
    setOpenedDays(parseStoredDayList(openedStorageKey));
    setFavoriteDays(parseStoredDayList(favoritesStorageKey));
  }, [openedStorageKey, favoritesStorageKey]);

  // Initial mount: synchronize clock with /api/time
  useEffect(() => {
    setMounted(true);

    let active = true;
    fetch("/api/time", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { serverNowMs?: number } | null) => {
        if (!active || !data?.serverNowMs) return;
        const offset = data.serverNowMs - Date.now();
        setServerOffsetMs(offset);
        setNowMs(Date.now() + offset);
      })
      .catch(() => {
        // Fallback smoothly to local Date.now() if offline
      });

    return () => {
      active = false;
    };
  }, []);

  // Tick every second using server-synchronized timestamp
  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now() + serverOffsetMs);
    }, 1000);
    return () => window.clearInterval(id);
  }, [serverOffsetMs]);

  const unlockState = useMemo(
    () =>
      getCalendarUnlockState(nowMs, isPreviewMode ? simulatedDay : null),
    [nowMs, isPreviewMode, simulatedDay]
  );

  // Close locked notice pop-up on Escape
  useEffect(() => {
    if (!lockedNoticeDay) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLockedNoticeDay(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lockedNoticeDay]);

  const handleMarkOpened = useCallback(
    (day: number) => {
      setOpenedDays((prev) => {
        if (prev.includes(day)) return prev;
        const next = [...prev, day].sort((a, b) => a - b);
        try {
          window.localStorage.setItem(openedStorageKey, JSON.stringify(next));
        } catch {
          // Ignore storage quota errors
        }
        return next;
      });
    },
    [openedStorageKey]
  );

  const handleToggleFavorite = useCallback(
    (day: number) => {
      setFavoriteDays((prev) => {
        const next = prev.includes(day)
          ? prev.filter((d) => d !== day)
          : [...prev, day].sort((a, b) => a - b);
        try {
          window.localStorage.setItem(
            favoritesStorageKey,
            JSON.stringify(next)
          );
        } catch {
          // Ignore storage quota errors
        }
        return next;
      });
    },
    [favoritesStorageKey]
  );

  const handleSelectEnvelope = (dayItem: AdventDay) => {
    const isUnlocked = dayItem.day <= unlockState.maxUnlockedDay;
    if (!isUnlocked) {
      setShakingDay(dayItem.day);
      window.setTimeout(() => setShakingDay(null), 480);
      setLockedNoticeDay(dayItem);
      return;
    }
    setSelectedDay(dayItem);
  };

  const unlockedDaysList = useMemo(
    () => ADVENT_DAYS.filter((d) => d.day <= unlockState.maxUnlockedDay),
    [unlockState.maxUnlockedDay]
  );

  const selectedUnlockedIdx = selectedDay
    ? unlockedDaysList.findIndex((d) => d.day === selectedDay.day)
    : -1;

  const canGoPrev = selectedUnlockedIdx > 0;
  const canGoNext =
    selectedUnlockedIdx !== -1 &&
    selectedUnlockedIdx < unlockedDaysList.length - 1;

  const handleNavigateModal = (direction: "prev" | "next") => {
    if (selectedUnlockedIdx === -1) return;
    const nextIndex =
      direction === "prev"
        ? selectedUnlockedIdx - 1
        : selectedUnlockedIdx + 1;
    const nextItem = unlockedDaysList[nextIndex];
    if (nextItem) {
      setSelectedDay(nextItem);
    }
  };

  const handleExitPreview = () => {
    setPreviewDismissed(true);
    setSimulatedDay(null);
    if (previewParam) {
      router.replace(pathname);
    }
  };

  const visibleOpenedCount = useMemo(
    () => openedDays.filter((d) => d <= unlockState.maxUnlockedDay).length,
    [openedDays, unlockState.maxUnlockedDay]
  );

  const visibleFavoritesCount = useMemo(
    () => favoriteDays.filter((d) => d <= unlockState.maxUnlockedDay).length,
    [favoriteDays, unlockState.maxUnlockedDay]
  );

  useEffect(() => {
    if (visibleFavoritesCount === 0 && showFavoritesOnly) {
      setShowFavoritesOnly(false);
    }
  }, [visibleFavoritesCount, showFavoritesOnly]);

  const displayedDays = useMemo(() => {
    if (!showFavoritesOnly) return ADVENT_DAYS;
    return ADVENT_DAYS.filter(
      (d) =>
        d.day <= unlockState.maxUnlockedDay && favoriteDays.includes(d.day)
    );
  }, [showFavoritesOnly, unlockState.maxUnlockedDay, favoriteDays]);

  return (
    <div className="relative min-h-screen pb-24">
      <SnowfallCanvas enabled />

      <HeaderHero
        unlockState={unlockState}
        openedCount={visibleOpenedCount}
        favoritesCount={visibleFavoritesCount}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavoritesFilter={() => setShowFavoritesOnly((v) => !v)}
        mounted={mounted}
      />

      {/* Centered pop-up when clicking a sealed future day */}
      <AnimatePresence>
        {lockedNoticeDay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLockedNoticeDay(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="locked-popup-title"
              className="relative w-full max-w-sm rounded-3xl border border-gold/40 bg-gradient-to-b from-[#172822] via-[#101a17] to-[#1e0d13] p-6 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLockedNoticeDay(null)}
                aria-label="Cerrar aviso"
                className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-gold/25 bg-midnight/50 text-parchment/70 transition hover:border-gold/60 hover:text-gold-light"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-3 flex justify-center">
                <WaxSeal variant="crimson" locked size="md" />
              </div>

              <p className="text-[11px] uppercase tracking-[0.2em] text-gold-light/75">
                {lockedNoticeDay.dateLabel}
              </p>

              <h2
                id="locked-popup-title"
                className="mt-1.5 font-serif text-2xl font-semibold text-parchment"
              >
                Tranquila, cada día con su afán
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-parchment/80">
                Disfruta del hoy, que lo bonito también sabe esperar. Este sobre
                se abrirá el{" "}
                <span className="text-gold-light">
                  {lockedNoticeDay.dateLabel}
                </span>{" "}
                a la medianoche de {CALENDAR_CONFIG.cityLabel}.
              </p>

              <button
                type="button"
                onClick={() => setLockedNoticeDay(null)}
                className="mt-5 inline-flex items-center justify-center rounded-full border border-gold/50 bg-gold/15 px-6 py-2 text-xs font-medium uppercase tracking-[0.16em] text-gold-light transition hover:bg-gold/25"
              >
                Entendido
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main 24-day calendar grid */}
      <main className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {displayedDays.map((dayItem) => {
            const isUnlocked = mounted && dayItem.day <= unlockState.maxUnlockedDay;
            const isToday = mounted && unlockState.todayDay === dayItem.day;
            const isOpened = mounted && openedDays.includes(dayItem.day);
            const isFavorite = mounted && favoriteDays.includes(dayItem.day);

            return (
              <EnvelopeCard
                key={dayItem.day}
                dayItem={dayItem}
                isUnlocked={isUnlocked}
                isToday={isToday}
                isOpened={isOpened}
                isFavorite={isFavorite}
                isShaking={shakingDay === dayItem.day}
                onSelect={handleSelectEnvelope}
              />
            );
          })}
        </div>
      </main>

      {/* Romantic footer */}
      <footer className="relative z-20 mx-auto mt-14 max-w-3xl px-4 text-center text-xs text-parchment/55">
        <div className="inline-flex items-center gap-1.5 text-gold-light/80">
          <Heart className="h-3.5 w-3.5 fill-gold/80 text-gold" />
          <span className="font-serif text-base italic">
            Hecho con cariño para {CALENDAR_CONFIG.recipientName}
          </span>
        </div>
        <p className="mt-1.5">
          Sincronizado con la hora de {CALENDAR_CONFIG.cityLabel} · Diciembre{" "}
          {CALENDAR_CONFIG.targetYear}
        </p>
      </footer>

      {/* Opened envelope keepsake modal */}
      <DayModal
        dayItem={selectedDay}
        wasPreviouslyOpened={
          selectedDay ? openedDays.includes(selectedDay.day) : false
        }
        isFavorite={
          selectedDay ? favoriteDays.includes(selectedDay.day) : false
        }
        isPreviewMode={isPreviewMode}
        canGoPrev={canGoPrev}
        canGoNext={canGoNext}
        onMarkOpened={handleMarkOpened}
        onToggleFavorite={handleToggleFavorite}
        onNavigate={handleNavigateModal}
        onClose={() => setSelectedDay(null)}
      />

      {/* Editor preview toolbar (?preview=eukarys) */}
      {isPreviewMode && (
        <PreviewBar
          simulatedDay={simulatedDay}
          onChangeSimulatedDay={setSimulatedDay}
          onExitPreview={handleExitPreview}
        />
      )}
    </div>
  );
}
