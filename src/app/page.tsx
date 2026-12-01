import { Suspense } from "react";
import { AdventCalendarApp } from "@/components/AdventCalendarApp";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-midnight text-parchment/70">
          <p className="font-serif text-xl italic text-gold-light">
            Preparando los 24 sobres para Eukarys...
          </p>
        </div>
      }
    >
      <AdventCalendarApp />
    </Suspense>
  );
}
