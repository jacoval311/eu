"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Languages } from "lucide-react";
import type { LetterContent } from "@/types/advent";

interface LetterSectionProps {
  letter: LetterContent;
  dateLabel: string;
}

export function LetterSection({ letter, dateLabel }: LetterSectionProps) {
  const hasTranslation =
    letter.language !== "es" &&
    Array.isArray(letter.translationParagraphs) &&
    letter.translationParagraphs.length > 0;

  const [showTranslation, setShowTranslation] = useState(false);

  const activeSalutation =
    showTranslation && letter.translationSalutation
      ? letter.translationSalutation
      : letter.salutation;

  const activeParagraphs =
    showTranslation && letter.translationParagraphs
      ? letter.translationParagraphs
      : letter.paragraphs;

  const activeHighlight = letter.highlightedPhrase
    ? hasTranslation && showTranslation
      ? letter.highlightedPhrase.meaning
      : letter.highlightedPhrase.original
    : null;

  const activeSignature =
    showTranslation && letter.translationSignature
      ? letter.translationSignature
      : letter.signature;

  const activePostscript =
    showTranslation && letter.translationPostscript
      ? letter.translationPostscript
      : letter.postscript;

  return (
    <article className="parchment-surface relative overflow-hidden rounded-2xl border border-gold-deep/35 p-5 text-ink shadow-xl sm:px-7 sm:py-5">
      {/* Subtle decorative corner flourishes */}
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

      {/* Top row: language badge + date + optional translation toggle */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5 border-b border-gold-deep/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-burgundy/10 px-3 py-1 text-xs font-medium text-burgundy">
            <Languages className="h-3.5 w-3.5" />
            {letter.languageLabel}
          </span>
          <span className="text-xs font-medium text-ink/75">{dateLabel}</span>
        </div>

        {hasTranslation && (
          <button
            type="button"
            onClick={() => setShowTranslation((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full border border-burgundy/25 bg-white/70 px-3 py-1 text-xs font-medium text-burgundy transition hover:bg-burgundy hover:text-parchment"
          >
            <Languages className="h-3.5 w-3.5" />
            {showTranslation
              ? `Ver original (${letter.languageLabel})`
              : "Ver traducción al español"}
          </button>
        )}
      </div>

      {/* Letter body + highlighted quote + signature with smooth toggle */}
      <AnimatePresence mode="wait">
        <motion.div
          key={showTranslation ? "translated" : "original"}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.22 }}
        >
          <p className="font-serif text-xl font-semibold italic text-burgundy sm:text-[23px]">
            {activeSalutation}
          </p>

          <div className="mt-3 space-y-2.5 font-serif text-[16px] font-medium leading-[1.62] text-[#1b100d] sm:text-[17.5px]">
            {activeParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {activeHighlight && (
            <div className="mt-4 rounded-xl border border-gold-deep/45 bg-[#efe0c4]/85 px-4 py-2.5 text-center">
              <p className="font-serif text-base font-medium italic text-[#4a101d] sm:text-[17px]">
                &ldquo;{activeHighlight}&rdquo;
              </p>
            </div>
          )}

          <footer className="mt-4 border-t border-gold-deep/25 pt-3">
            <p className="font-hand text-2xl text-burgundy">
              {activeSignature}
            </p>
            {activePostscript && (
              <p className="mt-1 text-xs font-medium italic text-[#3b2620]">
                {activePostscript}
              </p>
            )}
          </footer>
        </motion.div>
      </AnimatePresence>
    </article>
  );
}
