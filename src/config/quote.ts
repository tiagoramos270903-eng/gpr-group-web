/**
 * Formulario de presupuesto: opciones y armado del mensaje de WhatsApp.
 * No calcula precios: ordena la información para que el equipo prepare la propuesta.
 * El teléfono no se pide: llega con el mensaje de WhatsApp.
 */

export type ServiceChoice = "servi-plus" | "webnex" | "ambos" | "otra";

export const serviceChoices: { id: ServiceChoice; title: string; text: string }[] = [
  { id: "servi-plus", title: "Servi Plus", text: "Limpieza, jardinería, piscinas y fumigación." },
  { id: "webnex", title: "Webnex", text: "Página web, tienda online o proyecto digital." },
  { id: "ambos", title: "Ambos servicios", text: "Mantenimiento y web en una misma propuesta." },
  { id: "otra", title: "Otra consulta", text: "Alianzas, proveedores u otro tema." },
];

export const serviServices = [
  "Limpieza integral",
  "Jardinería y áreas verdes",
  "Mantenimiento de piscinas",
  "Fumigación y control de plagas",
  "Servicios generales",
];
export const establishmentTypes = ["Oficina", "Comercio", "Industria o depósito", "Institución", "Condominio", "Hogar"];
export const frequencies = ["Una vez", "Semanal", "Quincenal", "Mensual", "A definir"];

export const webProjectTypes = ["Página web corporativa", "Tienda online", "Rediseño de mi web", "Solución personalizada"];

export type QuoteData = {
  service: ServiceChoice | "";
  servi: { services: string[]; establishment: string; frequency: string };
  web: { types: string[]; industry: string; currentSite: string };
  contact: { company: string; name: string; city: string };
  description: string;
};

export const emptyQuote: QuoteData = {
  service: "",
  servi: { services: [], establishment: "", frequency: "" },
  web: { types: [], industry: "", currentSite: "" },
  contact: { company: "", name: "", city: "" },
  description: "",
};

export const wantsServi = (d: QuoteData) => d.service === "servi-plus" || d.service === "ambos";
export const wantsWeb = (d: QuoteData) => d.service === "webnex" || d.service === "ambos";
export const needsSite = (d: QuoteData) => d.web.types.includes("Rediseño de mi web");
export const serviceLabel = (s: QuoteData["service"]) => serviceChoices.find((c) => c.id === s)?.title ?? "";

/** Texto de ayuda para la descripción, según lo elegido. */
export function descriptionHint(d: QuoteData) {
  if (d.service === "servi-plus") return "Ej.: limpieza de oficinas de lunes a viernes después de las 18:00, unos 400 m².";
  if (d.service === "webnex") return "Ej.: queremos mostrar nuestros servicios y recibir consultas por WhatsApp.";
  if (d.service === "ambos") return "Contanos qué necesitás en mantenimiento y qué esperás de la web.";
  return "Contanos brevemente tu consulta.";
}

const line = (label: string, value: string | string[]) => {
  const v = Array.isArray(value) ? value.join(", ") : value.trim();
  return v ? `${label}: ${v}` : null;
};

/** Mensaje ordenado que se precarga en WhatsApp. */
export function buildMessage(d: QuoteData): string {
  const c = d.contact;
  const out: (string | null)[] = [
    "Hola, equipo de GPR Group. Quiero solicitar un presupuesto.",
    "",
    line("Empresa", c.company),
    line("Contacto", c.name),
    line("Ciudad", c.city),
    line("Servicio", serviceLabel(d.service)),
  ];
  if (wantsServi(d)) {
    out.push("", "— SERVI PLUS —", line("Servicios", d.servi.services), line("Tipo de lugar", d.servi.establishment), line("Frecuencia", d.servi.frequency));
  }
  if (wantsWeb(d)) {
    out.push("", "— WEBNEX —", line("Proyecto", d.web.types), line("Rubro", d.web.industry), line("Web actual", d.web.currentSite));
  }
  out.push("", line(d.service === "otra" ? "Consulta" : "Necesidad", d.description), "", "Quedo atento a su propuesta.");
  return out.filter((l): l is string => l !== null).join("\n").replace(/\n{3,}/g, "\n\n");
}
