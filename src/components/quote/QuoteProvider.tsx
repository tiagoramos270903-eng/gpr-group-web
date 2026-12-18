"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { ServiceChoice } from "@/config/quote";
import { QuoteDialog } from "./QuoteDialog";

type Ctx = { open: (preset?: ServiceChoice) => void; isOpen: boolean };
const QuoteCtx = createContext<Ctx>({ open: () => {}, isOpen: false });

export const useQuote = () => useContext(QuoteCtx);

const PRESETS: ServiceChoice[] = ["servi-plus", "webnex", "ambos", "otra"];

/**
 * Abre el formulario desde cualquier botón. También se abre con un enlace directo:
 * /#presupuesto, /#presupuesto-servi-plus o /#presupuesto-webnex
 * (útil para mandar a empresas en propuestas comerciales).
 */
export function QuoteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [preset, setPreset] = useState<ServiceChoice | undefined>();
  const [nonce, setNonce] = useState(0);

  const open = useCallback((p?: ServiceChoice) => {
    setPreset(p);
    setNonce((n) => n + 1);
    setOpen(true);
  }, []);

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "");
      if (!h.startsWith("presupuesto")) return;
      const p = h.replace(/^presupuesto-?/, "") as ServiceChoice;
      open(PRESETS.includes(p) ? p : undefined);
      history.replaceState(null, "", window.location.pathname + window.location.search);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [open]);

  return (
    <QuoteCtx.Provider value={{ open, isOpen }}>
      {children}
      {isOpen && <QuoteDialog key={nonce} preset={preset} onClose={() => setOpen(false)} />}
    </QuoteCtx.Provider>
  );
}

export function QuoteButton({
  preset, className = "", children, label,
}: { preset?: ServiceChoice; className?: string; children: ReactNode; label?: string }) {
  const { open } = useQuote();
  return (
    <button type="button" className={className} onClick={() => open(preset)} aria-haspopup="dialog" aria-label={label}>
      {children}
    </button>
  );
}
