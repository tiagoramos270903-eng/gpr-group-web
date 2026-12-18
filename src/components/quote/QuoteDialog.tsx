"use client";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, Pencil, X, Wrench, MonitorSmartphone, Layers, MessageSquare } from "lucide-react";
import {
  buildMessage, emptyQuote, establishmentTypes, frequencies, serviceChoices, serviceLabel, serviServices,
  spaceSizes, webBudgets, webFeatures, webProjectTypes, wantsServi, wantsWeb,
  type QuoteData, type ServiceChoice,
} from "@/config/quote";
import { hasWhatsapp, whatsappLink } from "@/config/site";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";

const STORAGE = "gpr-quote-draft";
const STEPS = ["Servicio", "Detalles", "Contacto", "Resumen"];
const choiceIcons: Record<ServiceChoice, typeof Wrench> = {
  "servi-plus": Wrench, webnex: MonitorSmartphone, ambos: Layers, otra: MessageSquare,
};

type Errors = Record<string, string>;

function validate(step: number, d: QuoteData): Errors {
  const e: Errors = {};
  if (step === 0 && !d.service) e.service = "Elegí una opción para continuar.";
  if (step === 1) {
    if (wantsServi(d)) {
      if (!d.servi.establishment) e["servi.establishment"] = "Elegí el tipo de lugar.";
      if (!d.servi.services.length) e["servi.services"] = "Elegí al menos un servicio.";
      if (!d.servi.location.trim()) e["servi.location"] = "Indicá la ubicación (barrio o ciudad).";
    }
    if (wantsWeb(d)) {
      if (!d.web.types.length) e["web.types"] = "Elegí qué necesitás.";
      if (!d.web.industry.trim()) e["web.industry"] = "Contanos el rubro de tu empresa.";
      if (d.web.types.includes("Rediseño de página existente") && !d.web.currentSite.trim())
        e["web.currentSite"] = "Para un rediseño necesitamos la dirección de tu web actual.";
    }
    if (d.service === "otra" && d.other.topic.trim().length < 10)
      e["other.topic"] = "Contanos un poco más sobre tu consulta.";
  }
  if (step === 2) {
    const c = d.contact;
    if (c.name.trim().length < 3) e["contact.name"] = "Escribí tu nombre y apellido.";
    if (c.phone.replace(/\D/g, "").length < 7) e["contact.phone"] = "Revisá el número de teléfono.";
    if (c.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim())) e["contact.email"] = "Revisá el correo.";
    if (!c.city.trim()) e["contact.city"] = "Indicá tu ciudad.";
  }
  return e;
}

export function QuoteDialog({ preset, onClose }: { preset?: ServiceChoice; onClose: () => void }) {
  const [data, setData] = useState<QuoteData>(() => {
    let base = emptyQuote;
    try {
      const raw = sessionStorage.getItem(STORAGE);
      if (raw) base = { ...emptyQuote, ...JSON.parse(raw) };
    } catch {}
    return preset ? { ...base, service: preset } : base;
  });
  const [step, setStep] = useState(preset ? 1 : 0);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const titleId = useId();
  const bodyRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Guarda el borrador para no perder datos si se cierra el formulario.
  useEffect(() => {
    try { sessionStorage.setItem(STORAGE, JSON.stringify(data)); } catch {}
  }, [data]);

  // Bloquea el scroll de fondo, cierra con Esc y mantiene el foco dentro.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const last = document.activeElement as HTMLElement | null;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") onClose();
      if (ev.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("button, a[href], input, textarea, select");
        if (!f.length) return;
        const first = f[0], end = f[f.length - 1];
        if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); end.focus(); }
        else if (!ev.shiftKey && document.activeElement === end) { ev.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      last?.focus?.();
    };
  }, [onClose]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [step, sent]);

  const message = useMemo(() => buildMessage(data), [data]);
  const link = whatsappLink(message);

  const set = <K extends keyof QuoteData>(k: K, v: QuoteData[K]) => setData((d) => ({ ...d, [k]: v }));
  const patch = <K extends "servi" | "web" | "other" | "contact">(k: K, v: Partial<QuoteData[K]>) =>
    setData((d) => ({ ...d, [k]: { ...d[k], ...v } }));
  const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const next = () => {
    const e = validate(step, data);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => {
        bodyRef.current?.querySelector<HTMLElement>("[data-error]")?.scrollIntoView({ block: "center", behavior: "smooth" });
      });
      return;
    }
    setStep((s) => Math.min(s + 1, 3));
  };
  const back = () => { setErrors({}); setStep((s) => Math.max(s - 1, 0)); };
  const goTo = (s: number) => { setErrors({}); setSent(false); setStep(s); };

  const copy = async () => {
    try { await navigator.clipboard.writeText(message); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch {}
  };

  const reset = () => {
    try { sessionStorage.removeItem(STORAGE); } catch {}
    setData(emptyQuote); setSent(false); setStep(0);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center md:items-center md:p-6" role="presentation">
      <div className="fade-in absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog" aria-modal="true" aria-labelledby={titleId}
        className="sheet-in relative flex h-[100dvh] w-full flex-col bg-paper md:h-auto md:max-h-[min(860px,92dvh)] md:max-w-[720px] md:rounded-2xl md:shadow-2xl"
      >
        {/* Encabezado */}
        <div className="shrink-0 border-b border-black/[0.07] bg-white px-5 pb-4 pt-[max(1rem,env(safe-area-inset-top))] md:rounded-t-2xl md:px-8 md:pt-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-mute">Solicitud de presupuesto</p>
              <p id={titleId} className="mt-1 text-lg font-extrabold tracking-tight text-ink md:text-xl">
                {sent ? "Solicitud lista" : STEPS[step]}
              </p>
            </div>
            <button type="button" onClick={onClose} className="-mr-2 grid size-11 place-items-center rounded-full text-ink hover:bg-paper" aria-label="Cerrar formulario">
              <X className="size-5" />
            </button>
          </div>
          {!sent && (
            <ol className="mt-4 grid grid-cols-4 gap-1.5" aria-label="Progreso">
              {STEPS.map((s, i) => (
                <li key={s} className="min-w-0">
                  <span className={`block h-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-ink" : "bg-black/10"}`} />
                  <span className={`mt-1.5 block truncate text-[11px] font-semibold ${i === step ? "text-ink" : "text-mute"}`} aria-current={i === step ? "step" : undefined}>
                    {i + 1}. {s}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>

        {/* Contenido */}
        <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 md:px-8">
          <h2 ref={headingRef} tabIndex={-1} className="text-[1.35rem] font-extrabold leading-tight tracking-tight text-ink outline-none md:text-2xl">
            {sent ? "Revisá el mensaje en WhatsApp y envialo"
              : step === 0 ? "¿Qué necesita tu empresa?"
              : step === 1 ? "Contanos los detalles"
              : step === 2 ? "¿Cómo te contactamos?"
              : "Revisá tu solicitud"}
          </h2>

          {sent ? (
            <SentView link={link} onCopy={copy} copied={copied} onEdit={() => goTo(3)} onReset={reset} />
          ) : (
            <div className="mt-5">
              {step === 0 && (
                <fieldset>
                  <legend className="sr-only">Servicio</legend>
                  <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Servicio">
                    {serviceChoices.map((c) => {
                      const Icon = choiceIcons[c.id];
                      const on = data.service === c.id;
                      return (
                        <button
                          key={c.id} type="button" role="radio" aria-checked={on}
                          onClick={() => { set("service", c.id); setErrors({}); }}
                          className={`group flex min-h-[92px] items-start gap-3.5 rounded-xl border-[1.5px] bg-white p-4 text-left transition-all duration-300 ${on ? "border-ink shadow-[0_0_0_1px_var(--color-ink)]" : "border-[#dcdee2] hover:border-[#9a9ea6]"}`}
                        >
                          <span className={`grid size-10 shrink-0 place-items-center rounded-lg transition-colors ${on ? "bg-ink text-white" : "bg-paper text-ink"}`}>
                            <Icon className="size-5" strokeWidth={1.75} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-bold text-ink">{c.title}</span>
                            <span className="mt-0.5 block text-sm leading-snug text-mute">{c.text}</span>
                          </span>
                          <span className={`mt-1 grid size-5 shrink-0 place-items-center rounded-full border-[1.5px] ${on ? "border-ink bg-ink text-white" : "border-[#c4c7cc]"}`}>
                            {on && <Check className="size-3" strokeWidth={3} />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <ErrorText msg={errors.service} />
                </fieldset>
              )}

              {step === 1 && (
                <div className="space-y-8">
                  {wantsServi(data) && (
                    <Group title="Servi Plus" accent="var(--color-servi)" show={data.service === "ambos"}>
                      <Field label="Tipo de lugar" error={errors["servi.establishment"]} as="fieldset">
                        <Chips options={establishmentTypes} value={[data.servi.establishment]} onPick={(v) => patch("servi", { establishment: v })} single />
                      </Field>
                      <Field label="Servicios que necesitás" hint="Podés elegir varios." error={errors["servi.services"]} as="fieldset">
                        <Chips options={serviServices} value={data.servi.services} onPick={(v) => patch("servi", { services: toggle(data.servi.services, v) })} />
                      </Field>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Ubicación" error={errors["servi.location"]}>
                          {(p) => <input {...p} className="field" value={data.servi.location} onChange={(e) => patch("servi", { location: e.target.value })} placeholder="Ej.: Villa Morra, Asunción" autoComplete="address-level2" />}
                        </Field>
                        <Field label="Tamaño aproximado" optional>
                          {(p) => (
                            <select {...p} className="field" value={data.servi.size} onChange={(e) => patch("servi", { size: e.target.value })}>
                              <option value="">Elegir</option>
                              {spaceSizes.map((s) => <option key={s}>{s}</option>)}
                            </select>
                          )}
                        </Field>
                      </div>
                      <Field label="Frecuencia del servicio" optional as="fieldset">
                        <Chips options={frequencies} value={[data.servi.frequency]} onPick={(v) => patch("servi", { frequency: data.servi.frequency === v ? "" : v })} single />
                      </Field>
                      <Field label="Contanos qué necesitás" optional>
                        {(p) => <textarea {...p} className="field" value={data.servi.needs} onChange={(e) => patch("servi", { needs: e.target.value })} placeholder="Ej.: limpieza de oficinas de lunes a viernes después de las 18:00." />}
                      </Field>
                    </Group>
                  )}

                  {wantsWeb(data) && (
                    <Group title="Webnex" accent="var(--color-webnex)" show={data.service === "ambos"}>
                      <Field label="¿Qué necesitás?" hint="Podés elegir varios." error={errors["web.types"]} as="fieldset">
                        <Chips options={webProjectTypes} value={data.web.types} onPick={(v) => patch("web", { types: toggle(data.web.types, v) })} />
                      </Field>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Rubro de la empresa" error={errors["web.industry"]}>
                          {(p) => <input {...p} className="field" value={data.web.industry} onChange={(e) => patch("web", { industry: e.target.value })} placeholder="Ej.: inmobiliaria, clínica, ferretería" />}
                        </Field>
                        <Field label="Página web actual" optional={!data.web.types.includes("Rediseño de página existente")} error={errors["web.currentSite"]}>
                          {(p) => <input {...p} className="field" type="url" inputMode="url" value={data.web.currentSite} onChange={(e) => patch("web", { currentSite: e.target.value })} placeholder="www.tuempresa.com.py" />}
                        </Field>
                      </div>
                      <Field label="Funcionalidades deseadas" optional as="fieldset">
                        <Chips options={webFeatures} value={data.web.features} onPick={(v) => patch("web", { features: toggle(data.web.features, v) })} />
                      </Field>
                      <Field label="Descripción del proyecto" optional>
                        {(p) => <textarea {...p} className="field" value={data.web.description} onChange={(e) => patch("web", { description: e.target.value })} placeholder="Qué querés lograr con la página, qué secciones imaginás, referencias que te gusten…" />}
                      </Field>
                      <Field label="Presupuesto estimado" optional>
                        {(p) => (
                          <select {...p} className="field" value={data.web.budget} onChange={(e) => patch("web", { budget: e.target.value })}>
                            <option value="">Elegir</option>
                            {webBudgets.map((s) => <option key={s}>{s}</option>)}
                          </select>
                        )}
                      </Field>
                    </Group>
                  )}

                  {data.service === "otra" && (
                    <Field label="¿Sobre qué querés consultar?" error={errors["other.topic"]}>
                      {(p) => <textarea {...p} className="field" value={data.other.topic} onChange={(e) => patch("other", { topic: e.target.value })} placeholder="Contanos brevemente tu consulta." />}
                    </Field>
                  )}
                </div>
              )}

              {step === 2 && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Nombre y apellido" error={errors["contact.name"]}>
                    {(p) => <input {...p} className="field" value={data.contact.name} onChange={(e) => patch("contact", { name: e.target.value })} autoComplete="name" />}
                  </Field>
                  <Field label="Empresa" optional>
                    {(p) => <input {...p} className="field" value={data.contact.company} onChange={(e) => patch("contact", { company: e.target.value })} autoComplete="organization" />}
                  </Field>
                  <Field label="Teléfono" error={errors["contact.phone"]}>
                    {(p) => <input {...p} className="field" type="tel" inputMode="tel" value={data.contact.phone} onChange={(e) => patch("contact", { phone: e.target.value })} autoComplete="tel" placeholder="09XX XXX XXX" />}
                  </Field>
                  <Field label="Correo" optional error={errors["contact.email"]}>
                    {(p) => <input {...p} className="field" type="email" inputMode="email" value={data.contact.email} onChange={(e) => patch("contact", { email: e.target.value })} autoComplete="email" />}
                  </Field>
                  <Field label="Ciudad" error={errors["contact.city"]}>
                    {(p) => <input {...p} className="field" value={data.contact.city} onChange={(e) => patch("contact", { city: e.target.value })} autoComplete="address-level2" placeholder="Ej.: Asunción" />}
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Observaciones" optional>
                      {(p) => <textarea {...p} className="field" value={data.contact.notes} onChange={(e) => patch("contact", { notes: e.target.value })} placeholder="Horario para llamarte, fechas, algo que debamos saber…" />}
                    </Field>
                  </div>
                </div>
              )}

              {step === 3 && <Summary data={data} onEdit={goTo} message={message} />}
            </div>
          )}
        </div>

        {/* Acciones */}
        {!sent && (
          <div className="shrink-0 border-t border-black/[0.07] bg-white px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 md:rounded-b-2xl md:px-8 md:py-4">
            {step === 3 && !hasWhatsapp && (
              <p className="mb-3 rounded-lg bg-amber-50 px-3 py-2 text-[13px] leading-snug text-amber-900">
                El WhatsApp de GPR Group todavía no está configurado. Podés copiar el mensaje y enviarlo por el canal que prefieras.
              </p>
            )}
            <div className="flex items-center gap-3">
              {step > 0 && (
                <button type="button" onClick={back} className="btn btn-outline size-12 shrink-0 px-0 sm:size-auto sm:px-4" aria-label="Paso anterior">
                  <ArrowLeft className="size-4 shrink-0" /> <span className="hidden sm:inline">Atrás</span>
                </button>
              )}
              {step < 3 ? (
                <button type="button" onClick={next} className="btn btn-dark flex-1 sm:ml-auto sm:flex-none sm:px-8">
                  Continuar <ArrowRight className="arrow size-4" />
                </button>
              ) : link ? (
                <a href={link} target="_blank" rel="noopener noreferrer" onClick={() => setSent(true)} className="btn min-w-0 flex-1 gap-2 whitespace-nowrap bg-[#1f9d55] px-3 text-[0.86rem] text-white hover:bg-[#188247] min-[400px]:text-[0.92rem] sm:ml-auto sm:flex-none sm:px-6">
                  <WhatsappIcon className="size-5 shrink-0" />
                  <span className="min-[390px]:hidden">Enviar por WhatsApp</span>
                  <span className="hidden min-[390px]:inline">Enviar mi solicitud por WhatsApp</span>
                </a>
              ) : (
                <button type="button" onClick={copy} className="btn btn-dark flex-1 sm:ml-auto sm:flex-none sm:px-6">
                  {copied ? <Check className="size-4" /> : <Copy className="size-4" />} {copied ? "Mensaje copiado" : "Copiar mensaje"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ───────────────────────── Piezas ───────────────────────── */

type FieldProps = { id: string; "aria-invalid"?: boolean; "aria-describedby"?: string };

function Field({
  label, hint, optional, error, as = "label", children,
}: {
  label: string; hint?: string; optional?: boolean; error?: string; as?: "label" | "fieldset";
  children: ReactNode | ((p: FieldProps) => ReactNode);
}) {
  const id = useId();
  const errId = `${id}-err`;
  const head = (
    <span className="mb-2 flex items-baseline justify-between gap-3 text-sm font-bold text-ink">
      <span>{label}</span>
      {optional && <span className="text-xs font-medium text-mute">Opcional</span>}
    </span>
  );
  if (as === "fieldset") {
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
      {typeof children === "function"
        ? children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": error ? errId : undefined })
        : children}
      <ErrorText id={errId} msg={error} />
    </div>
  );
}

function ErrorText({ msg, id }: { msg?: string; id?: string }) {
  if (!msg) return null;
  return <p id={id} data-error className="mt-2 text-[13px] font-semibold text-[#c0392b]" role="alert">{msg}</p>;
}

function Chips({ options, value, onPick, single }: { options: string[]; value: string[]; onPick: (v: string) => void; single?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2" role={single ? "radiogroup" : "group"}>
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button
            key={o} type="button" onClick={() => onPick(o)} className="chip"
            {...(single ? { role: "radio", "aria-checked": on } : { "aria-pressed": on })}
          >
            {on && <Check className="size-3.5" strokeWidth={3} />}
            {o}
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
        <p className="flex items-center gap-2 border-b border-black/[0.08] pb-2.5 text-sm font-extrabold uppercase tracking-[0.08em] text-ink">
          <span className="h-3.5 w-1 rounded-full" style={{ background: accent }} /> {title}
        </p>
      )}
      {children}
    </section>
  );
}

function Summary({ data, onEdit, message }: { data: QuoteData; onEdit: (s: number) => void; message: string }) {
  const c = data.contact;
  const blocks: { title: string; step: number; rows: [string, string][] }[] = [
    { title: "Servicio", step: 0, rows: [["Servicio solicitado", serviceLabel(data.service)]] },
  ];
  if (wantsServi(data)) {
    const s = data.servi;
    blocks.push({
      title: "Servi Plus", step: 1,
      rows: [["Tipo de lugar", s.establishment], ["Servicios", s.services.join(", ")], ["Ubicación", s.location], ["Tamaño", s.size], ["Frecuencia", s.frequency], ["Necesidades", s.needs]],
    });
  }
  if (wantsWeb(data)) {
    const w = data.web;
    blocks.push({
      title: "Webnex", step: 1,
      rows: [["Proyecto", w.types.join(", ")], ["Rubro", w.industry], ["Web actual", w.currentSite], ["Funcionalidades", w.features.join(", ")], ["Descripción", w.description], ["Presupuesto estimado", w.budget]],
    });
  }
  if (data.service === "otra") blocks.push({ title: "Consulta", step: 1, rows: [["Consulta", data.other.topic]] });
  blocks.push({
    title: "Contacto", step: 2,
    rows: [["Nombre", c.name], ["Empresa", c.company], ["Teléfono", c.phone], ["Correo", c.email], ["Ciudad", c.city], ["Observaciones", c.notes]],
  });

  return (
    <div className="space-y-3">
      <p className="text-sm text-mute">Si algo no está bien, tocá «Editar». Después se abre WhatsApp con este mensaje listo para enviar.</p>
      {blocks.map((b) => (
        <div key={b.title} className="rounded-xl border border-black/[0.07] bg-white p-4 md:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="font-extrabold text-ink">{b.title}</p>
            <button type="button" onClick={() => onEdit(b.step)} className="-mr-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-bold text-ink hover:bg-paper" aria-label={`Editar ${b.title}`}>
              <Pencil className="size-3.5" /> Editar
            </button>
          </div>
          <dl className="mt-2 divide-y divide-black/[0.06]">
            {b.rows.filter(([, v]) => v.trim()).map(([k, v]) => (
              <div key={k} className="grid gap-0.5 py-2 text-sm sm:grid-cols-[150px_1fr] sm:gap-4">
                <dt className="text-mute">{k}</dt>
                <dd className="whitespace-pre-line break-words font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
      <details className="group rounded-xl border border-black/[0.07] bg-white p-4 md:p-5">
        <summary className="flex min-h-6 cursor-pointer list-none items-center justify-between text-sm font-bold text-ink">
          Ver el mensaje que se enviará
          <ArrowRight className="size-4 transition-transform group-open:rotate-90" />
        </summary>
        <pre className="mt-3 whitespace-pre-wrap break-words rounded-lg bg-paper p-3 font-sans text-[13px] leading-relaxed text-ink">{message}</pre>
      </details>
    </div>
  );
}

function SentView({ link, onCopy, copied, onEdit, onReset }: { link: string | null; onCopy: () => void; copied: boolean; onEdit: () => void; onReset: () => void }) {
  return (
    <div className="mt-4 space-y-5">
      <p className="text-[15px] leading-relaxed text-mute">
        Abrimos WhatsApp con tu solicitud ya escrita. Solo falta que toques <strong className="text-ink">Enviar</strong> en la conversación.
        Te respondemos por ese mismo chat con la propuesta.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="btn bg-[#1f9d55] text-white hover:bg-[#188247]">
            <WhatsappIcon className="size-5" /> Abrir WhatsApp de nuevo
          </a>
        )}
        <button type="button" onClick={onCopy} className="btn btn-outline">
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />} {copied ? "Copiado" : "Copiar mensaje"}
        </button>
      </div>
      <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-black/[0.07] pt-4 text-sm font-bold">
        <button type="button" onClick={onEdit} className="min-h-11 text-ink underline-offset-4 hover:underline">Volver al resumen</button>
        <button type="button" onClick={onReset} className="min-h-11 text-mute underline-offset-4 hover:underline">Empezar una solicitud nueva</button>
      </div>
    </div>
  );
}
