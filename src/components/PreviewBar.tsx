"use client";

import { Eye, Sparkles, X } from "lucide-react";
import type { SimulatedDayMode } from "@/lib/chicagoTime";

interface PreviewBarProps {
  simulatedDay: SimulatedDayMode;
  onChangeSimulatedDay: (mode: SimulatedDayMode) => void;
  onExitPreview: () => void;
}

export function PreviewBar({
  simulatedDay,
  onChangeSimulatedDay,
  onExitPreview,
}: PreviewBarProps) {
  return (
    <aside
      aria-label="Modo vista previa del editor"
      className="fixed bottom-4 left-1/2 z-40 w-[94%] max-w-3xl -translate-x-1/2 rounded-2xl border border-gold/45 bg-midnight/90 px-4 py-3 text-xs text-parchment shadow-2xl backdrop-blur-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 text-gold-light">
          <Eye className="h-4 w-4 text-gold" />
          <span className="font-medium">Modo Preview</span>
          <span className="hidden text-parchment/60 sm:inline">
            · Prueba cualquier día antes de diciembre
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChangeSimulatedDay("all")}
            className={`rounded-full border px-2.5 py-1 transition ${
              simulatedDay === "all"
                ? "border-gold bg-gold text-ink font-medium"
                : "border-gold/30 bg-pine/60 text-parchment/80 hover:border-gold/60"
            }`}
          >
            Todos abiertos
          </button>

          <button
            type="button"
            onClick={() => onChangeSimulatedDay(null)}
            className={`rounded-full border px-2.5 py-1 transition ${
              simulatedDay === null
                ? "border-gold bg-gold text-ink font-medium"
                : "border-gold/30 bg-pine/60 text-parchment/80 hover:border-gold/60"
            }`}
          >
            Fecha real (Chicago)
          </button>

          <button
            type="button"
            onClick={() => onChangeSimulatedDay("before")}
            className={`rounded-full border px-2.5 py-1 transition ${
              simulatedDay === "before"
                ? "border-gold bg-gold text-ink font-medium"
                : "border-gold/30 bg-pine/60 text-parchment/80 hover:border-gold/60"
            }`}
          >
            Antes del 1 dic
          </button>

          <button
            type="button"
            onClick={() => onChangeSimulatedDay(20)}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 transition ${
              simulatedDay === 20
                ? "border-gold bg-burgundy text-gold-light font-medium"
                : "border-gold/30 bg-pine/60 text-parchment/80 hover:border-gold/60"
            }`}
          >
            <Sparkles className="h-3 w-3" />
            Día 20
          </button>

          <select
            aria-label="Simular día específico de diciembre"
            value={typeof simulatedDay === "number" ? String(simulatedDay) : ""}
            onChange={(e) => {
              const val = e.target.value;
              if (val) onChangeSimulatedDay(Number(val));
            }}
            className="rounded-full border border-gold/35 bg-pine px-2.5 py-1 text-parchment outline-none focus:border-gold"
          >
            <option value="">Elegir día...</option>
            {Array.from({ length: 24 }).map((_, idx) => {
              const d = idx + 1;
              return (
                <option key={d} value={d}>
                  Simular {d} de dic
                </option>
              );
            })}
          </select>

          <button
            type="button"
            onClick={onExitPreview}
            title="Salir del modo preview"
            className="inline-flex items-center gap-1 rounded-full border border-parchment/20 px-2.5 py-1 text-parchment/70 transition hover:border-gold/50 hover:text-parchment"
          >
            <X className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Salir</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
