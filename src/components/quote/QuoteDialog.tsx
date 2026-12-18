"use client";
import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import type { ServiceChoice } from "@/config/quote";
import { QuoteForm } from "./QuoteForm";

/** Ventana del formulario: hoja inferior en celular, panel centrado en computadora. */
export function QuoteDialog({ preset, onClose }: { preset?: ServiceChoice; onClose: () => void }) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  // Bloquea el scroll de fondo, cierra con Esc y mantiene el foco dentro.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const last = document.activeElement as HTMLElement | null;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") onClose();
      if (ev.key === "Tab" && panelRef.current) {
        const f = [...panelRef.current.querySelectorAll<HTMLElement>("button, a[href], input, textarea, select, summary")].filter((el) => el.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], end = f[f.length - 1];
        if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); end.focus(); }
        else if (!ev.shiftKey && document.activeElement === end) { ev.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true }));
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      last?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center md:items-center md:p-6" role="presentation">
      <div className="fade-in absolute inset-0 bg-black/60 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef} role="dialog" aria-modal="true" aria-labelledby={titleId}
        className="sheet-in relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[10px] bg-white md:max-h-[88vh] md:max-w-[680px] md:rounded-[6px]"
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-line pl-5 pr-2 md:pl-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink">Solicitar presupuesto</p>
          <button type="button" onClick={onClose} className="grid size-11 place-items-center text-ink hover:bg-paper" aria-label="Cerrar formulario">
            <X className="size-5" />
          </button>
        </div>
        <div data-scroll className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <QuoteForm preset={preset} variant="dialog" titleId={titleId} />
        </div>
      </div>
    </div>
  );
}
