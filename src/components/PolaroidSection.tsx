"use client";

import { useState } from "react";
import { MapPin, Sparkles } from "lucide-react";
import type { PolaroidContent, PolaroidPhoto } from "@/types/advent";

interface PolaroidSectionProps {
  polaroid: PolaroidContent;
  dayNumber: number;
  isPreviewMode: boolean;
}

function MoodIllustration({
  mood = "candle",
}: {
  mood?: PolaroidPhoto["fallbackMood"];
}) {
  const gradients: Record<NonNullable<PolaroidPhoto["fallbackMood"]>, string> = {
    candle: "from-[#2d131a] via-[#1c231f] to-[#0f1614]",
    stars: "from-[#0e1a24] via-[#162724] to-[#1a131c]",
    moon: "from-[#111c26] via-[#182924] to-[#0d1514]",
    snow: "from-[#162925] via-[#1c2d29] to-[#26161d]",
    heart: "from-[#431320] via-[#28131a] to-[#121c18]",
  };

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${gradients[mood]} p-4 text-center`}
    >
      {/* Twinkling star dots */}
      <svg
        viewBox="0 0 240 200"
        className="h-28 w-36 text-gold-light/85"
        aria-hidden="true"
      >
        <circle cx="38" cy="40" r="1.5" fill="currentColor" opacity="0.6" />
        <circle cx="195" cy="35" r="2" fill="currentColor" opacity="0.7" />
        <circle cx="70" cy="24" r="1" fill="currentColor" opacity="0.5" />
        <circle cx="165" cy="70" r="1.4" fill="currentColor" opacity="0.6" />
        <circle cx="48" cy="145" r="1.3" fill="currentColor" opacity="0.5" />
        <circle cx="205" cy="150" r="1.8" fill="currentColor" opacity="0.6" />

        {/* Central romantic night emblem */}
        <path
          d="M120 52 C125 68, 132 75, 148 80 C132 85, 125 92, 120 108 C115 92, 108 85, 92 80 C108 75, 115 68, 120 52 Z"
          fill="currentColor"
          opacity="0.9"
        />
        <circle
          cx="120"
          cy="80"
          r="46"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <path
          d="M95 142 Q120 156 145 142"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
      </svg>

      <span className="mt-1 font-serif text-xs italic text-gold-light/85">
        Un detalle guardado para ti
      </span>
    </div>
  );
}

function PolaroidCard({
  photo,
  index,
  dayNumber,
  isMulti,
  isPreviewMode,
}: {
  photo: PolaroidPhoto;
  index: number;
  dayNumber: number;
  isMulti: boolean;
  isPreviewMode: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = photo.imageSrc?.trim();
  const hasValidImage = Boolean(src) && !imgFailed;
  const tiltClass =
    index % 2 === 0
      ? "-rotate-1 hover:rotate-0"
      : "rotate-1 hover:rotate-0";
  const paddedDay = String(dayNumber).padStart(2, "0");
  const expectedFile = isMulti
    ? `dia-${paddedDay}-${index + 1}.jpg`
    : `dia-${paddedDay}.jpg`;

  return (
    <figure
      className={`mx-auto w-full max-w-[250px] rounded-sm bg-[#fcf8f0] p-2.5 pb-3.5 text-ink shadow-[0_18px_38px_rgba(0,0,0,0.45)] transition-transform duration-300 ${tiltClass}`}
    >
      <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-[2px] bg-midnight">
        {hasValidImage ? (
          <img
            src={src}
            alt={photo.caption}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <MoodIllustration mood={photo.fallbackMood} />
        )}
      </div>

      <figcaption className="mt-2.5 text-center">
        <p className="font-hand text-xl leading-tight text-ink">
          {photo.caption}
        </p>
        <div className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-[11px] text-ink/55">
          <span>{photo.dateLabel}</span>
          {photo.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 text-burgundy/75" />
              {photo.location}
            </span>
          )}
        </div>
        {!hasValidImage && isPreviewMode && (
          <p className="mt-1.5 rounded bg-burgundy/10 px-2 py-0.5 text-[10px] leading-snug text-burgundy">
            Tip: guarda tu foto en <code>public/memories/{expectedFile}</code> y agrégala en <code>src/data/days.ts</code>
          </p>
        )}
      </figcaption>
    </figure>
  );
}

export function PolaroidSection({
  polaroid,
  dayNumber,
  isPreviewMode,
}: PolaroidSectionProps) {
  const isMulti = polaroid.photos.length > 1;

  return (
    <section className="rounded-2xl border border-gold/25 bg-pine/65 p-4 backdrop-blur-md sm:p-5">
      {polaroid.heading && (
        <div className="mb-3 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-light/85">
          <Sparkles className="h-3.5 w-3.5 text-gold" />
          <span>{polaroid.heading}</span>
        </div>
      )}

      <div
        className={
          isMulti
            ? "grid grid-cols-1 gap-5 sm:grid-cols-2"
            : "flex justify-center"
        }
      >
        {polaroid.photos.map((photo, idx) => (
          <PolaroidCard
            key={idx}
            photo={photo}
            index={idx}
            dayNumber={dayNumber}
            isMulti={isMulti}
            isPreviewMode={isPreviewMode}
          />
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-gold/20 bg-midnight/45 px-4 py-3 text-center">
        <p className="font-serif text-[15.5px] leading-relaxed text-parchment/90 italic sm:text-base">
          &ldquo;{polaroid.story}&rdquo;
        </p>
      </div>
    </section>
  );
}
