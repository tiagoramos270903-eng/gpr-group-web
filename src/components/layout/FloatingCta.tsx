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
    let contactVisible = false;
    const update = () => setShow(window.scrollY > window.innerHeight * 0.55 && !contactVisible);
    const contact = document.getElementById("contacto");
    const io = contact
      ? new IntersectionObserver(([e]) => { contactVisible = e.isIntersecting; update(); }, { threshold: 0.15 })
      : null;
    if (contact) io!.observe(contact);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); io?.disconnect(); };
  }, []);

  if (isOpen) return null;
  return (
    <button
      type="button" onClick={() => open()} aria-haspopup="dialog" aria-label="Solicitar presupuesto por WhatsApp"
      tabIndex={show ? 0 : -1} aria-hidden={!show}
      className={`group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 items-center gap-2.5 rounded-full bg-[#1f8f4e] pl-4 pr-4 text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-all duration-500 ease-[var(--ease-soft)] hover:bg-[#187540] md:right-6 md:bottom-6 md:pr-5 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <WhatsappIcon className="size-6 shrink-0" />
      <span className="hidden text-sm font-semibold md:inline">Pedir presupuesto</span>
    </button>
  );
}
