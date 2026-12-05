"use client";

import { Disc3, ExternalLink, Music2 } from "lucide-react";
import { getEmbedUrl } from "@/lib/embeds";
import type { SongContent } from "@/types/advent";

interface SongSectionProps {
  song: SongContent;
}

export function SongSection({ song }: SongSectionProps) {
  const embedUrl = getEmbedUrl(song.provider, song.url);
  const providerLabel = song.provider === "spotify" ? "Spotify" : "YouTube";

  return (
    <section className="overflow-hidden rounded-2xl border border-gold/30 bg-gradient-to-br from-[#192c25] via-[#131d19] to-[#231016] p-4 shadow-xl sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-midnight/80 text-gold shadow-inner">
            <Disc3 className="h-5 w-5 animate-[spin_10s_linear_infinite]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-gold-light/80">
              <Music2 className="h-3 w-3 text-gold" />
              <span>Canción dedicada · {providerLabel}</span>
            </div>
            <h3 className="font-serif text-xl font-semibold text-parchment sm:text-2xl">
              {song.title}
            </h3>
            <p className="text-xs text-parchment/65">{song.artist}</p>
          </div>
        </div>

        {song.url && (
          <a
            href={song.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-xs font-medium text-gold-light transition hover:bg-gold/20"
          >
            <span>Abrir en {providerLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>

      <p className="mt-3 rounded-xl border border-gold/15 bg-midnight/40 px-4 py-2.5 font-serif text-[15px] italic leading-relaxed text-parchment/85">
        &ldquo;{song.dedication}&rdquo;
      </p>

      {embedUrl ? (
        <>
          <div className="mx-auto mt-3.5 w-full max-w-[460px] overflow-hidden rounded-xl border border-gold/20 bg-midnight/80">
            {song.provider === "spotify" ? (
              <iframe
                title={`${song.title} en Spotify`}
                src={embedUrl}
                width="100%"
                height="152"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="border-0"
              />
            ) : (
              <div className="aspect-video w-full">
                <iframe
                  title={`${song.title} en YouTube`}
                  src={embedUrl}
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            )}
          </div>
          {song.provider === "youtube" && (
            <p className="mt-2 text-center text-[11px] text-parchment/55">
              Si el video aparece restringido aquí, usa{" "}
              <span className="text-gold-light/80">Abrir en YouTube</span> arriba.
            </p>
          )}
        </>
      ) : (
        <p className="mt-4 text-xs text-parchment/60">
          Usa el botón de arriba para escuchar la canción directamente en{" "}
          {providerLabel}.
        </p>
      )}
    </section>
  );
}
