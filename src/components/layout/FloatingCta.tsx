"use client";
import { useEffect, useState } from "react";
import { useQuote } from "@/components/quote/QuoteProvider";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";

/**
 * Botón flotante discreto. Aparece después de la portada y se oculta
 * cuando el formulario de contacto ya está en pantalla.
 */
export function FloatingCta() {
  const { open, isOpen } = useQuote();
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Se oculta mientras haya en pantalla un formulario o un botón importante.
    // Mientras se baja leyendo queda oculto; aparece al subir, que es cuando se busca contacto.
    const visible = new Set<Element>();
    let lastY = window.scrollY;
    let goingUp = false;
    const update = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 6) { goingUp = y < lastY; lastY = y; }
      setShow(goingUp && y > window.innerHeight * 0.55 && visible.size === 0);
    };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target);
      update();
    }, { threshold: 0.1 });
    document.querySelectorAll("#contacto, [data-hide-fab], footer").forEach((el) => io.observe(el));
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); io.disconnect(); };
  }, []);

  if (isOpen) return null;
  return (
    <button
      type="button" onClick={() => open()} aria-haspopup="dialog" aria-label="Solicitar presupuesto por WhatsApp"
      tabIndex={show ? 0 : -1} aria-hidden={!show}
      className={`group fixed bottom-[max(0.875rem,env(safe-area-inset-bottom))] right-3.5 z-40 flex h-12 items-center gap-2.5 rounded-full bg-[#1f8f4e] pl-3 pr-3 text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-all duration-500 ease-[var(--ease-soft)] hover:bg-[#187540] md:right-6 md:bottom-6 md:pr-5 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <WhatsappIcon className="size-6 shrink-0" />
      <span className="hidden text-sm font-semibold md:inline">Pedir presupuesto</span>
    </button>
  );
}
