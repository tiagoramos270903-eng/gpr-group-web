"use client";
import { useEffect, useState } from "react";
import { PlayCircle, X, ArrowRight } from "lucide-react";
import { site } from "@/config/site";
import { useQuote } from "@/components/quote/QuoteProvider";

/**
 * "Ver presentación": si hay NEXT_PUBLIC_PRESENTATION_URL la muestra embebida
 * (PDF, YouTube/Vimeo embed o video). Si no, avisa que está en preparación
 * y ofrece pedirla por WhatsApp. No es un botón decorativo.
 */
export function PresentationButton({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const { open: openQuote } = useQuote();
  const url = site.presentationUrl;
  const isVideo = /\.(mp4|webm)(\?|$)/i.test(url);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className} aria-haspopup="dialog">
        <PlayCircle className="size-5" strokeWidth={1.75} /> Ver presentación
      </button>
      {open && (
        <div className="fixed inset-0 z-[80] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label="Presentación corporativa">
          <div className="fade-in absolute inset-0 bg-ink/80 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className={`sheet-in relative w-full overflow-hidden rounded-2xl bg-coal text-white shadow-2xl ${url ? "max-w-5xl" : "max-w-md"}`}>
            <button type="button" onClick={() => setOpen(false)} className="absolute right-2 top-2 z-10 grid size-11 place-items-center rounded-full bg-ink/60 text-white hover:bg-ink" aria-label="Cerrar presentación" autoFocus>
              <X className="size-5" />
            </button>
            {url ? (
              isVideo
                ? <video src={url} controls autoPlay className="aspect-video w-full bg-black" />
                : <iframe src={url} title="Presentación corporativa de GPR Group" className="aspect-[16/10] w-full bg-black" allow="autoplay; fullscreen" allowFullScreen />
            ) : (
              <div className="p-7 pt-10">
                <p className="eyebrow text-white/50">Presentación corporativa</p>
                <p className="mt-2 text-xl font-extrabold tracking-tight">Estamos terminando la presentación</p>
                <p className="mt-3 text-[15px] leading-relaxed text-white/70">
                  Si querés recibirla, pedila junto con tu presupuesto y te la enviamos por WhatsApp.
                </p>
                <button type="button" className="btn btn-light mt-6 w-full" onClick={() => { setOpen(false); openQuote("otra"); }}>
                  Pedir la presentación <ArrowRight className="arrow size-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
