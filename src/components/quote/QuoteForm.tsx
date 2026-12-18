"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { buildMessage, emptyQuote, serviceGroups, serviceKey, type QuoteData, type ServiceChoice } from "@/config/quote";
import { hasWhatsapp, whatsappLink } from "@/config/site";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";

const STORAGE = "gpr-quote-v3";
const SYNC = "gpr-quote-sync";
const ACCENT = { "servi-plus": "var(--color-servi)", webnex: "var(--color-webnex)" };

type Errors = { services?: string; name?: string };

function validate(d: QuoteData): Errors {
  const e: Errors = {};
  if (!d.services.length && d.description.trim().length < 5) e.services = "Elegí al menos una opción o contanos qué necesitás.";
  if (d.name.trim().length < 2) e.name = "Escribí tu nombre.";
  return e;
}

/** Formulario corto: qué necesitás + tu nombre → WhatsApp. */
export function QuoteForm({ preset, variant = "inline", titleId }: { preset?: ServiceChoice; variant?: "inline" | "dialog"; titleId?: string }) {
  const [data, setData] = useState<QuoteData>(emptyQuote);
  const [ready, setReady] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [more, setMore] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Recupera el borrador si se cerró a mitad de camino.
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE);
      if (raw) {
        const d = { ...emptyQuote, ...JSON.parse(raw) } as QuoteData;
        setData(d);
        if (d.company || d.city) setMore(true);
      }
    } catch {}
    setReady(true);
  }, []);

  // Guarda y comparte el borrador con el otro formulario (ventana o sección Contacto).
  const instance = useId();
  const fromPeer = useRef(false);
  useEffect(() => {
    if (!ready) return;
    try { sessionStorage.setItem(STORAGE, JSON.stringify(data)); } catch {}
    if (fromPeer.current) { fromPeer.current = false; return; }
    window.dispatchEvent(new CustomEvent(SYNC, { detail: { from: instance, data } }));
  }, [data, ready, instance]);
  useEffect(() => {
    const onSync = (e: Event) => {
      const { from, data: d } = (e as CustomEvent<{ from: string; data: QuoteData }>).detail;
      if (from === instance) return;
      fromPeer.current = true;
      setData(d);
    };
    window.addEventListener(SYNC, onSync);
    return () => window.removeEventListener(SYNC, onSync);
  }, [instance]);

  const groups = preset === "webnex" ? [...serviceGroups].reverse() : serviceGroups;
  const message = useMemo(() => buildMessage(data), [data]);
  const link = whatsappLink(message);
  const set = (v: Partial<QuoteData>) => { setData((d) => ({ ...d, ...v })); setErrors({}); };
  const toggle = (k: string) => set({ services: data.services.includes(k) ? data.services.filter((x) => x !== k) : [...data.services, k] });

  const check = () => {
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => rootRef.current?.querySelector<HTMLElement>("[data-error]")?.scrollIntoView({ block: "center", behavior: "smooth" }));
      return false;
    }
    return true;
  };
  const copy = async () => {
    if (!check()) return;
    try { await navigator.clipboard.writeText(message); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch {}
  };
  const reset = () => {
    try { sessionStorage.removeItem(STORAGE); } catch {}
    setData(emptyQuote); setSent(false); setMore(false);
  };

  if (sent) {
    return (
      <div ref={rootRef} className="px-5 py-7 md:px-8 md:py-9">
        <h3 id={titleId} tabIndex={-1} className="text-[1.35rem] font-bold leading-tight tracking-[-0.02em] text-ink outline-none md:text-[1.6rem]">
          Listo, solo falta tocar Enviar en WhatsApp
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-mute">Tu mensaje ya está escrito. Te respondemos por ese mismo chat.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {link && (
            <a href={link} target="_blank" rel="noopener noreferrer" className="btn bg-[#1f8f4e] text-white hover:bg-[#187540]">
              <WhatsappIcon className="size-5" /> Abrir WhatsApp de nuevo
            </a>
          )}
          <button type="button" onClick={reset} className="btn btn-outline">Nueva solicitud</button>
        </div>
      </div>
    );
  }

  return (
    <div ref={rootRef}>
      <div className="px-5 pt-6 md:px-8 md:pt-8">
        <h3 id={titleId} tabIndex={-1} className="text-[1.35rem] font-bold leading-tight tracking-[-0.02em] text-ink outline-none md:text-[1.6rem]">
          ¿Qué necesitás?
        </h3>
        <p className="mt-1.5 text-sm text-mute">Tocá una o varias opciones. Los detalles los vemos por WhatsApp.</p>

        <div className="mt-5 space-y-5">
          {groups.map((g) => (
            <fieldset key={g.unit}>
              <legend className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ink">
                <span className="h-3 w-[3px]" style={{ background: ACCENT[g.unit] }} /> {g.name}
              </legend>
              <div className="flex flex-wrap gap-2">
                {g.options.map((o) => {
                  const k = serviceKey(g.name, o);
                  const on = data.services.includes(k);
                  return (
                    <button key={k} type="button" className="chip" aria-pressed={on} onClick={() => toggle(k)}>
                      {on && <Check className="size-3.5" strokeWidth={3} />}{o}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
        {errors.services && <p data-error role="alert" className="mt-3 text-[13px] font-semibold text-[#b3261e]">{errors.services}</p>}

        <div className="mt-6 grid gap-4 border-t border-line pt-6">
          <Text label="Tu nombre" value={data.name} onChange={(v) => set({ name: v })} error={errors.name} autoComplete="name" />
          {more ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <Text label="Empresa" optional value={data.company} onChange={(v) => set({ company: v })} autoComplete="organization" />
              <Text label="Ciudad" optional value={data.city} onChange={(v) => set({ city: v })} autoComplete="address-level2" placeholder="Ej.: Asunción" />
            </div>
          ) : (
            <button type="button" onClick={() => setMore(true)} className="min-h-11 self-start text-left text-sm font-semibold text-ink underline underline-offset-4">
              + Agregar empresa y ciudad
            </button>
          )}
          <Text label="Algo más que quieras contarnos" optional area value={data.description} onChange={(v) => set({ description: v })} placeholder="Ej.: limpieza de oficina 2 veces por semana" />
        </div>
      </div>

      <div className={`${variant === "dialog" ? "sticky bottom-0 pb-[max(1rem,env(safe-area-inset-bottom))]" : "pb-6 md:pb-8"} mt-6 border-t border-line bg-white px-5 pt-4 md:px-8`}>
        {link ? (
          <a
            href={link} target="_blank" rel="noopener noreferrer"
            onClick={(e) => { if (!check()) e.preventDefault(); else setSent(true); }}
            className="btn min-h-[52px] w-full gap-2 whitespace-normal bg-[#1f8f4e] px-3 text-center text-white hover:bg-[#187540]"
          >
            <WhatsappIcon className="size-5 shrink-0" /> Pedir presupuesto por WhatsApp
          </a>
        ) : (
          <button type="button" onClick={copy} className="btn btn-dark w-full">
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />} {copied ? "Mensaje copiado" : "Copiar mensaje"}
          </button>
        )}
        <p className="mt-2 text-center text-xs text-mute">Se abre WhatsApp con tu mensaje listo.</p>
      </div>
    </div>
  );
}

function Text({ label, value, onChange, error, optional, area, placeholder, autoComplete }: {
  label: string; value: string; onChange: (v: string) => void; error?: string; optional?: boolean; area?: boolean; placeholder?: string; autoComplete?: string;
}) {
  const id = useId();
  const props = {
    id, value, placeholder, autoComplete, className: "field",
    "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${id}-e` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
  };
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-sm font-semibold text-ink">
        {label} {optional && <span className="text-xs font-normal text-mute">Opcional</span>}
      </label>
      {area ? <textarea {...props} rows={3} style={{ minHeight: 88 }} /> : <input {...props} />}
      {error && <p id={`${id}-e`} data-error role="alert" className="mt-2 text-[13px] font-semibold text-[#b3261e]">{error}</p>}
    </div>
  );
}
