"use client";

import { useEffect, useRef, useState } from "react";
import { Film, Mic, Pause, Play, Volume2 } from "lucide-react";
import type { MediaContent } from "@/types/advent";

interface MediaSectionProps {
  media: MediaContent;
  dayNumber: number;
  isPreviewMode: boolean;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function AudioVoicePlayer({
  media,
  dayNumber,
  isPreviewMode,
}: MediaSectionProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [mediaError, setMediaError] = useState(false);

  const src = media.src?.trim();
  const hasSource = Boolean(src) && !mediaError;

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || !hasSource) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setMediaError(true);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    const next = Number(e.target.value);
    if (audio) {
      audio.currentTime = next;
    }
    setCurrentTime(next);
  };

  return (
    <section className="rounded-2xl border border-gold/30 bg-gradient-to-br from-pine/85 via-[#13221c] to-[#1f1016] p-4 shadow-xl sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-gold-light/80">
            <Mic className="h-3.5 w-3.5 text-gold" />
            {media.subtitle}
          </span>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-parchment">
            {media.title}
          </h3>
        </div>
        {media.durationHint && (
          <span className="rounded-full border border-gold/25 bg-midnight/50 px-2.5 py-1 text-[11px] tabular-nums text-gold-light/80">
            {media.durationHint}
          </span>
        )}
      </div>

      {hasSource ? (
        <div className="mt-5 rounded-xl border border-gold/25 bg-midnight/60 p-4">
          <audio
            ref={audioRef}
            src={src}
            preload="metadata"
            onLoadedMetadata={(e) =>
              setDuration(e.currentTarget.duration || 0)
            }
            onTimeUpdate={(e) =>
              setCurrentTime(e.currentTarget.currentTime || 0)
            }
            onEnded={() => setIsPlaying(false)}
            onError={() => setMediaError(true)}
          />

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pausar nota de voz" : "Reproducir nota de voz"}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-light to-gold-deep text-ink shadow-md transition hover:scale-105"
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 fill-current" />
              ) : (
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              )}
            </button>

            <div className="flex-1">
              {/* Decorative subtle bars */}
              <div className="mb-2 flex h-5 items-end gap-1">
                {Array.from({ length: 24 }).map((_, i) => {
                  const baseHeight = 28 + ((i * 19) % 70);
                  return (
                    <span
                      key={i}
                      className={`w-1 flex-1 rounded-full transition-all duration-300 ${
                        isPlaying ? "bg-gold animate-pulse" : "bg-gold/35"
                      }`}
                      style={{
                        height: `${isPlaying ? baseHeight : Math.max(22, baseHeight * 0.6)}%`,
                        animationDelay: `${i * 55}ms`,
                      }}
                    />
                  );
                })}
              </div>

              <input
                type="range"
                min={0}
                max={duration || 1}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                aria-label="Progreso del audio"
                className="h-1.5 w-full cursor-pointer accent-gold"
              />

              <div className="mt-1 flex justify-between text-[11px] tabular-nums text-parchment/60">
                <span>{formatSeconds(currentTime)}</span>
                <span>{formatSeconds(duration)}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-gold/35 bg-midnight/45 p-4 text-center">
          <Volume2 className="mx-auto h-6 w-6 text-gold/80" />
          <p className="mt-2 font-serif text-base italic text-parchment/85">
            Nota de voz reservada para este día
          </p>
          {isPreviewMode && (
            <p className="mt-1.5 text-[11px] text-gold-light/80">
              Para activarla, guarda tu archivo en{" "}
              <code>public/media/dia-{String(dayNumber).padStart(2, "0")}.mp3</code>{" "}
              y pon esa ruta en <code>src/data/days.ts</code>.
            </p>
          )}
        </div>
      )}

      {media.transcriptOrNote && (
        <p className="mt-4 rounded-xl border border-gold/15 bg-midnight/40 px-4 py-3 font-serif text-base italic leading-relaxed text-parchment/85">
          {media.transcriptOrNote}
        </p>
      )}
    </section>
  );
}

function VideoMessagePlayer({
  media,
  dayNumber,
  isPreviewMode,
}: MediaSectionProps) {
  const [videoError, setVideoError] = useState(false);
  const src = media.src?.trim();
  const hasSource = Boolean(src) && !videoError;

  return (
    <section className="rounded-2xl border border-gold/30 bg-gradient-to-br from-pine/85 via-[#13221c] to-[#1f1016] p-4 shadow-xl sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-gold-light/80">
            <Film className="h-3.5 w-3.5 text-gold" />
            {media.subtitle}
          </span>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-parchment">
            {media.title}
          </h3>
        </div>
        {media.durationHint && (
          <span className="rounded-full border border-gold/25 bg-midnight/50 px-2.5 py-1 text-[11px] tabular-nums text-gold-light/80">
            {media.durationHint}
          </span>
        )}
      </div>

      {hasSource ? (
        <div className="mt-5 overflow-hidden rounded-xl border border-gold/30 bg-black">
          <video
            src={src}
            controls
            playsInline
            preload="metadata"
            onError={() => setVideoError(true)}
            className="max-h-[420px] w-full object-contain"
          />
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-gold/35 bg-midnight/45 p-6 text-center">
          <Film className="mx-auto h-7 w-7 text-gold/80" />
          <p className="mt-2 font-serif text-base italic text-parchment/85">
            Video mensaje especial preparado para este sobre
          </p>
          {isPreviewMode && (
            <p className="mt-1.5 text-[11px] text-gold-light/80">
              Para activarlo, guarda tu video en{" "}
              <code>public/media/dia-{String(dayNumber).padStart(2, "0")}.mp4</code>{" "}
              y pon esa ruta en <code>src/data/days.ts</code>.
            </p>
          )}
        </div>
      )}

      {media.transcriptOrNote && (
        <p className="mt-4 rounded-xl border border-gold/15 bg-midnight/40 px-4 py-3 font-serif text-base italic leading-relaxed text-parchment/85">
          {media.transcriptOrNote}
        </p>
      )}
    </section>
  );
}

export function MediaSection({
  media,
  dayNumber,
  isPreviewMode,
}: MediaSectionProps) {
  if (media.kind === "video") {
    return (
      <VideoMessagePlayer
        media={media}
        dayNumber={dayNumber}
        isPreviewMode={isPreviewMode}
      />
    );
  }
  return (
    <AudioVoicePlayer
      media={media}
      dayNumber={dayNumber}
      isPreviewMode={isPreviewMode}
    />
  );
}
