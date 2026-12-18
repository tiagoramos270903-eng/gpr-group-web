"use client";
import { useQuote } from "@/components/quote/QuoteProvider";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";

/** Botón fijo inferior en celulares. El body reserva su altura (--cta-h) para no tapar contenido. */
export function MobileCta() {
  const { open, isOpen } = useQuote();
  if (isOpen) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <button type="button" onClick={() => open()} className="btn btn-light w-full min-h-[50px] gap-2 whitespace-nowrap px-3 text-[0.9rem] min-[380px]:text-[0.95rem]" aria-haspopup="dialog">
        <WhatsappIcon className="size-5 shrink-0" /> Solicitar presupuesto por WhatsApp
      </button>
    </div>
  );
}
