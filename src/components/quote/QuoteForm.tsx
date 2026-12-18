"use client";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, Pencil } from "lucide-react";
import {
  buildMessage, descriptionHint, emptyQuote, establishmentTypes, frequencies, needsSite, serviceChoices,
  serviceLabel, serviServices, webProjectTypes, wantsServi, wantsWeb, type QuoteData, type ServiceChoice,
} from "@/config/quote";
import { hasWhatsapp, whatsappLink } from "@/config/site";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";

const STORAGE = "gpr-quote-v2";
const SYNC = "gpr-quote-sync";
type StepId = "service" | "details" | "contact" | "review";
const LABELS: Record<StepId, string> = { service: "Servicio", details: "Detalles", contact: "Tus datos", review: "Revisar" };
const TITLES: Record<StepId, string> = {
  service: "¿Qué necesita tu empresa?",
  details: "Contanos un poco más",
  contact: "¿A quién le preparamos la propuesta?",
  review: "Revisá tu solicitud",
};
type Errors = Record<string, string>;

function validate(step: StepId, d: QuoteData): Errors {
  const e: Errors = {};
  if (step === "service" && !d.service) e.service = "Elegí una opción para continuar.";
  if (step === "details") {
    if (wantsServi(d)) {
      if (!d.servi.services.length) e["servi.services"] = "Elegí al menos un servicio.";
      if (!d.servi.establishment) e["servi.establishment"] = "Elegí el tipo de lugar.";
    }
    if (wantsWeb(d)) {
      if (!d.web.types.length) e["web.types"] = "Elegí qué necesitás.";
      if (!d.web.industry.trim()) e["web.industry"] = "Contanos el rubro de tu empresa.";
      if (needsSite(d) && !d.web.currentSite.trim()) e["web.currentSite"] = "Para un rediseño necesitamos la dirección de tu web.";
    }
  }
  if (step === "contact") {
    if (d.contact.name.trim().length < 3) e["contact.name"] = "Escribí tu nombre.";
    if (!d.contact.city.trim()) e["contact.city"] = "Indicá la ciudad.";
    if (d.description.trim().length < 10) e.description = "Contanos brevemente qué necesitás.";
  }
  return e;
}

export function QuoteForm({
  preset, variant = "inline", titleId, onStepTitle,
}: { preset?: ServiceChoice; variant?: "inline" | "dialog"; titleId?: string; onStepTitle?: (t: string) => void }) {
  const [data, setData] = useState<QuoteData>(emptyQuote);
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState<StepId>(preset ? "details" : "service");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Recupera el borrador (si se cerró el formulario a mitad de camino).
  useEffect(() => {
    let base = emptyQuote;
    try {
      const raw = sessionStorage.getItem(STORAGE);
      if (raw) {
        const p = JSON.parse(raw);
        base = { ...emptyQuote, ...p, servi: { ...emptyQuote.servi, ...p.servi }, web: { ...emptyQuote.web, ...p.web }, contact: { ...emptyQuote.contact, ...p.contact } };
      }
    } catch {}
    if (preset) base = { ...base, service: preset };
    setData(base);
    if (preset === "otra") setStep("contact");
    setReady(true);
  }, [preset]);

  // Guarda el borrador y lo comparte con el otro formulario abierto (ventana o sección Contacto).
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

  const steps: StepId[] = data.service === "otra" ? ["service", "contact", "review"] : ["service", "details", "contact", "review"];
  const index = Math.max(0, steps.indexOf(step));

  useEffect(() => {
    onStepTitle?.(sent ? "Solicitud lista" : LABELS[step]);
    if (firstRender.current) { firstRender.current = false; return; }
    headingRef.current?.focus({ preventScroll: true });
    if (variant === "dialog") rootRef.current?.closest("[data-scroll]")?.scrollTo({ top: 0 });
    else rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step, sent, variant, onStepTitle]);

  const message = useMemo(() => buildMessage(data), [data]);
  const link = whatsappLink(message);

  const patch = <K extends "servi" | "web" | "contact">(k: K, v: Partial<QuoteData[K]>) =>
    setData((d) => ({ ...d, [k]: { ...d[k], ...v } }));
  const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const next = () => {
    const e = validate(step, data);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => rootRef.current?.querySelector<HTMLElement>("[data-error]")?.scrollIntoView({ block: "center", behavior: "smooth" }));
      return;
    }
    setStep(steps[Math.min(index + 1, steps.length - 1)]);
  };
  const back = () => { setErrors({}); setStep(steps[Math.max(index - 1, 0)]); };
  const goTo = (s: StepId) => { setErrors({}); setSent(false); setStep(s); };
  const copy = async () => {
    try { await navigator.clipboard.writeText(message); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch {}
  };
  const reset = () => {
    try { sessionStorage.removeItem(STORAGE); } catch {}
    setData(emptyQuote); setSent(false); setStep("service");
  };

  const pad = variant === "dialog" ? "px-5 md:px-8" : "px-5 md:px-8";

  return (
    <div ref={rootRef} className="scroll-mt-3">
      {/* Progreso */}
      {!sent && (
        <ol className={`grid gap-2 ${pad} pt-5 md:pt-7`} style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0,1fr))` }} aria-label="Progreso">
          {steps.map((s, i) => (
            <li key={s} className="min-w-0">
              <span className={`block h-[2px] transition-colors duration-500 ${i <= index ? "bg-ink" : "bg-black/10"}`} />
              <span className={`mt-2 block truncate text-[11px] font-semibold uppercase tracking-[0.08em] ${i === index ? "text-ink" : "text-mute"}`} aria-current={i === index ? "step" : undefined}>
                {LABELS[s]}
              </span>
            </li>
          ))}
        </ol>
      )}

      <div className={`${pad} py-6 md:py-8`}>
        <h3 id={titleId} ref={headingRef} tabIndex={-1} className="text-[1.35rem] font-bold leading-tight tracking-[-0.02em] text-ink outline-none md:text-[1.6rem]">
          {sent ? "Revisá el mensaje en WhatsApp y envialo" : TITLES[step]}
        </h3>

        {sent ? (
          <Sent link={link} copied={copied} onCopy={copy} onEdit={() => goTo("review")} onReset={reset} />
        ) : (
          <div className="mt-6">
            {step === "service" && (
              <div>
                <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2" role="radiogroup" aria-label="Servicio">
                  {serviceChoices.map((c) => {
                    const on = data.service === c.id;
                    const accent = c.id === "servi-plus" ? "var(--color-servi)" : c.id === "webnex" ? "var(--color-webnex)" : "var(--color-ink)";
                    return (
                      <button
                        key={c.id} type="button" role="radio" aria-checked={on}
                        onClick={() => { setData((d) => ({ ...d, service: c.id })); setErrors({}); }}
                        className={`relative flex min-h-[84px] items-start gap-3 p-4 text-left transition-colors duration-300 md:p-5 ${on ? "bg-ink text-white" : "bg-white hover:bg-paper"}`}
                      >
                        <span className="mt-1 h-4 w-[3px] shrink-0" style={{ background: on ? "#fff" : accent }} />
                        <span className="min-w-0 flex-1">
                          <span className="block font-bold">{c.title}</span>
                          <span className={`mt-0.5 block text-sm leading-snug ${on ? "text-white/70" : "text-mute"}`}>{c.text}</span>
                        </span>
                        <span className={`mt-1 grid size-5 shrink-0 place-items-center rounded-full border ${on ? "border-white bg-white text-ink" : "border-[#bdbdbd]"}`}>
                          {on && <Check className="size-3" strokeWidth={3} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <ErrorText msg={errors.service} />
              </div>
            )}

            {step === "details" && (
              <div className="space-y-8">
                {wantsServi(data) && (
                  <Group title="Servi Plus" accent="var(--color-servi)" show={data.service === "ambos"}>
                    <Field label="Servicio requerido" hint="Podés elegir varios." error={errors["servi.services"]} fieldset>
                      <Chips options={serviServices} value={data.servi.services} onPick={(v) => patch("servi", { services: toggle(data.servi.services, v) })} />
                    </Field>
                    <Field label="Tipo de lugar" error={errors["servi.establishment"]} fieldset>
                      <Chips single options={establishmentTypes} value={[data.servi.establishment]} onPick={(v) => patch("servi", { establishment: v })} />
                    </Field>
                    <Field label="Frecuencia" optional fieldset>
                      <Chips single options={frequencies} value={[data.servi.frequency]} onPick={(v) => patch("servi", { frequency: data.servi.frequency === v ? "" : v })} />
                    </Field>
                  </Group>
                )}
                {wantsWeb(data) && (
                  <Group title="Webnex" accent="var(--color-webnex)" show={data.service === "ambos"}>
                    <Field label="Servicio requerido" hint="Podés elegir varios." error={errors["web.types"]} fieldset>
                      <Chips options={webProjectTypes} value={data.web.types} onPick={(v) => patch("web", { types: toggle(data.web.types, v) })} />
                    </Field>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Rubro de la empresa" error={errors["web.industry"]}>
                        {(p) => <input {...p} className="field" value={data.web.industry} onChange={(e) => patch("web", { industry: e.target.value })} placeholder="Ej.: inmobiliaria, clínica, distribuidora" />}
                      </Field>
                      <Field label="Web actual" optional={!needsSite(data)} error={errors["web.currentSite"]}>
                        {(p) => <input {...p} className="field" inputMode="url" value={data.web.currentSite} onChange={(e) => patch("web", { currentSite: e.target.value })} placeholder="www.tuempresa.com.py" />}
                      </Field>
                    </div>
                  </Group>
                )}
              </div>
            )}

            {step === "contact" && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nombre de la empresa" optional>
                  {(p) => <input {...p} className="field" value={data.contact.company} onChange={(e) => patch("contact", { company: e.target.value })} autoComplete="organization" />}
                </Field>
                <Field label="Ciudad" error={errors["contact.city"]}>
                  {(p) => <input {...p} className="field" value={data.contact.city} onChange={(e) => patch("contact", { city: e.target.value })} autoComplete="address-level2" placeholder="Ej.: Asunción" />}
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Nombre del contacto" error={errors["contact.name"]}>
                    {(p) => <input {...p} className="field" value={data.contact.name} onChange={(e) => patch("contact", { name: e.target.value })} autoComplete="name" />}
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label={data.service === "otra" ? "Tu consulta" : "Descripción de la necesidad"} error={errors.description}>
                    {(p) => <textarea {...p} className="field" value={data.description} onChange={(e) => setData((d) => ({ ...d, description: e.target.value }))} placeholder={descriptionHint(data)} />}
                  </Field>
                </div>
              </div>
            )}

            {step === "review" && <Review data={data} message={message} onEdit={goTo} />}
          </div>
        )}
      </div>

      {/* Acciones */}
      {!sent && (
        <div className={`${variant === "dialog" ? "sticky bottom-0 pb-[max(1rem,env(safe-area-inset-bottom))]" : "pb-6 md:pb-8"} border-t border-line bg-white ${pad} pt-4`}>
          {step === "review" && !hasWhatsapp && (
            <p className="mb-3 bg-amber-50 px-3 py-2 text-[13px] text-amber-900">El WhatsApp todavía no está configurado. Copiá el mensaje y envialo por el canal que prefieras.</p>
          )}
          <div className="flex items-center gap-3">
            {index > 0 && (
              <button type="button" onClick={back} className="btn btn-outline size-12 shrink-0 px-0 sm:w-auto sm:px-5" aria-label="Paso anterior">
                <ArrowLeft className="size-4 shrink-0" /><span className="hidden sm:inline">Atrás</span>
              </button>
            )}
            {step !== "review" ? (
              <button type="button" onClick={next} className="btn btn-dark flex-1 sm:ml-auto sm:flex-none sm:px-9">
                Continuar <ArrowRight className="arrow size-4" />
              </button>
            ) : link ? (
              <a href={link} target="_blank" rel="noopener noreferrer" onClick={() => setSent(true)} className="btn min-w-0 flex-1 gap-2 bg-[#1f8f4e] px-3 text-white hover:bg-[#187540] sm:ml-auto sm:flex-none sm:px-6">
                <WhatsappIcon className="size-5 shrink-0" />
                <span className="min-[390px]:hidden">Enviar por WhatsApp</span>
                <span className="hidden min-[390px]:inline">Enviar solicitud por WhatsApp</span>
              </a>
            ) : (
              <button type="button" onClick={copy} className="btn btn-dark flex-1 sm:ml-auto sm:flex-none">
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />} {copied ? "Mensaje copiado" : "Copiar mensaje"}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ───────── Piezas ───────── */

type FieldProps = { id: string; "aria-invalid"?: boolean; "aria-describedby"?: string };

function Field({ label, hint, optional, error, fieldset, children }: {
  label: string; hint?: string; optional?: boolean; error?: string; fieldset?: boolean;
  children: ReactNode | ((p: FieldProps) => ReactNode);
}) {
  const id = useId();
  const errId = `${id}-err`;
  const head = (
    <span className="mb-2 flex items-baseline justify-between gap-3 text-sm font-semibold text-ink">
      <span>{label}</span>
      {optional && <span className="text-xs font-normal text-mute">Opcional</span>}
    </span>
  );
  if (fieldset) {
    return (
      <fieldset aria-describedby={error ? errId : undefined}>
        <legend className="w-full">{head}</legend>
        {hint && <p className="-mt-1 mb-2.5 text-xs text-mute">{hint}</p>}
        {typeof children === "function" ? children({ id }) : children}
        <ErrorText id={errId} msg={error} />
      </fieldset>
    );
  }
  return (
    <div>
      <label htmlFor={id} className="block">{head}</label>
      {typeof children === "function" ? children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": error ? errId : undefined }) : children}
      <ErrorText id={errId} msg={error} />
    </div>
  );
}

function ErrorText({ msg, id }: { msg?: string; id?: string }) {
  if (!msg) return null;
  return <p id={id} data-error role="alert" className="mt-2 text-[13px] font-semibold text-[#b3261e]">{msg}</p>;
}

function Chips({ options, value, onPick, single }: { options: string[]; value: string[]; onPick: (v: string) => void; single?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2" role={single ? "radiogroup" : "group"}>
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button key={o} type="button" onClick={() => onPick(o)} className="chip" {...(single ? { role: "radio", "aria-checked": on } : { "aria-pressed": on })}>
            {on && <Check className="size-3.5" strokeWidth={3} />}{o}
          </button>
        );
      })}
    </div>
  );
}

function Group({ title, accent, show, children }: { title: string; accent: string; show: boolean; children: ReactNode }) {
  return (
    <section className="space-y-6">
      {show && (
        <p className="flex items-center gap-2.5 border-b border-line pb-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ink">
          <span className="h-3 w-[3px]" style={{ background: accent }} /> {title}
        </p>
      )}
      {children}
    </section>
  );
}

function Review({ data, message, onEdit }: { data: QuoteData; message: string; onEdit: (s: StepId) => void }) {
  const c = data.contact;
  const blocks: { title: string; step: StepId; rows: [string, string][] }[] = [
    { title: "Servicio", step: "service", rows: [["Servicio", serviceLabel(data.service)]] },
  ];
  if (wantsServi(data)) blocks.push({ title: "Servi Plus", step: "details", rows: [["Servicios", data.servi.services.join(", ")], ["Tipo de lugar", data.servi.establishment], ["Frecuencia", data.servi.frequency]] });
  if (wantsWeb(data)) blocks.push({ title: "Webnex", step: "details", rows: [["Proyecto", data.web.types.join(", ")], ["Rubro", data.web.industry], ["Web actual", data.web.currentSite]] });
  blocks.push({ title: "Datos", step: "contact", rows: [["Empresa", c.company], ["Ciudad", c.city], ["Contacto", c.name], [data.service === "otra" ? "Consulta" : "Necesidad", data.description]] });

  return (
    <div>
      <p className="text-sm text-mute">Si algo no está bien, tocá «Editar». Al enviar se abre WhatsApp con este mensaje listo.</p>
      <div className="mt-4 divide-y divide-line border-y border-line">
        {blocks.map((b) => (
          <div key={b.title} className="py-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink">{b.title}</p>
              <button type="button" onClick={() => onEdit(b.step)} className="-mr-2 inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-ink hover:underline" aria-label={`Editar ${b.title}`}>
                <Pencil className="size-3.5" /> Editar
              </button>
            </div>
            <dl className="mt-1 space-y-1.5">
              {b.rows.filter(([, v]) => v.trim()).map(([k, v]) => (
                <div key={k} className="grid gap-0.5 text-sm sm:grid-cols-[140px_1fr] sm:gap-4">
                  <dt className="text-mute">{k}</dt>
                  <dd className="whitespace-pre-line break-words font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <details className="group mt-4">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-semibold text-ink">
          <ArrowRight className="size-4 transition-transform group-open:rotate-90" /> Ver el mensaje que se enviará
        </summary>
        <pre className="mt-2 whitespace-pre-wrap break-words bg-paper p-4 font-sans text-[13px] leading-relaxed text-ink">{message}</pre>
      </details>
    </div>
  );
}

function Sent({ link, copied, onCopy, onEdit, onReset }: { link: string | null; copied: boolean; onCopy: () => void; onEdit: () => void; onReset: () => void }) {
  return (
    <div className="mt-4 space-y-5">
      <p className="text-[15px] leading-relaxed text-mute">
        Abrimos WhatsApp con tu solicitud escrita. Solo falta que toques <strong className="text-ink">Enviar</strong>. Te respondemos por ese mismo chat.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="btn bg-[#1f8f4e] text-white hover:bg-[#187540]">
            <WhatsappIcon className="size-5" /> Abrir WhatsApp de nuevo
          </a>
        )}
        <button type="button" onClick={onCopy} className="btn btn-outline">
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />} {copied ? "Copiado" : "Copiar mensaje"}
        </button>
      </div>
      <div className="flex flex-wrap gap-x-6 border-t border-line pt-3 text-sm font-semibold">
        <button type="button" onClick={onEdit} className="min-h-11 text-ink hover:underline">Volver al resumen</button>
        <button type="button" onClick={onReset} className="min-h-11 text-mute hover:underline">Nueva solicitud</button>
      </div>
    </div>
  );
}
