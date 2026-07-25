"use client";

import { Check } from "lucide-react";
import { useToast } from "@/context/ToastContext";

export function Toast() {
  const { message, clearToast } = useToast();
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-[120] w-[min(92vw,24rem)] -translate-x-1/2 animate-fade-up"
    >
      <button
        type="button"
        onClick={clearToast}
        className="flex w-full items-start gap-3 rounded-md border border-yanga-gold/40 bg-yanga-black px-4 py-3 text-left text-sm text-white shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
      >
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yanga-gold text-yanga-black">
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
        <span className="leading-snug text-white/90">{message}</span>
      </button>
    </div>
  );
}
