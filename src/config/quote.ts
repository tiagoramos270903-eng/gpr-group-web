/**
 * Opciones del formulario de presupuesto y armado del mensaje de WhatsApp.
 * No calcula precios: solo ordena la información para que el equipo prepare la propuesta.
 */

export type ServiceChoice = "servi-plus" | "webnex" | "ambos" | "otra";

export const serviceChoices: { id: ServiceChoice; title: string; text: string }[] = [
  { id: "servi-plus", title: "Servi Plus", text: "Limpieza, jardinería, piscinas, fumigación y mantenimiento." },
  { id: "webnex", title: "Webnex", text: "Página web, tienda online, rediseño o proyecto digital." },
  { id: "ambos", title: "Ambos servicios", text: "Mantenimiento y desarrollo web en una misma propuesta." },
  { id: "otra", title: "Otra consulta empresarial", text: "Alianzas, proveedores u otro tema con el grupo." },
];

export const establishmentTypes = ["Empresa", "Oficina", "Comercio", "Condominio", "Hogar", "Otro"];

export const serviServices = [
  "Limpieza integral",
  "Jardinería y áreas verdes",
  "Mantenimiento de piscinas",
  "Fumigación y control sanitario",
  "Servicios generales",
];

export const spaceSizes = ["Hasta 100 m²", "100 a 300 m²", "300 a 1.000 m²", "Más de 1.000 m²", "No sé"];

export const frequencies = ["Puntual", "Semanal", "Quincenal", "Mensual", "Por definir"];

export const webProjectTypes = [
  "Página web corporativa",
  "Tienda online",
  "Rediseño de página existente",
  "Proyecto personalizado",
];

export const webFeatures = [
  "Botón de WhatsApp",
  "Catálogo de productos",
  "Pagos online",
  "Reservas o turnos",
  "Formulario de presupuesto",
  "Blog o noticias",
  "Varios idiomas",
  "Panel para cargar contenido",
];

export const webBudgets = ["Prefiero no decir", "Hasta Gs. 3.000.000", "Gs. 3 a 7 millones", "Gs. 7 a 15 millones", "Más de Gs. 15 millones"];

export type QuoteData = {
  service: ServiceChoice | "";
  servi: {
    establishment: string;
    services: string[];
    location: string;
    size: string;
    frequency: string;
    needs: string;
  };
  web: {
    types: string[];
    industry: string;
    currentSite: string;
    features: string[];
    description: string;
    budget: string;
  };
  other: { topic: string };
  contact: {
    name: string;
    company: string;
    phone: string;
    email: string;
    city: string;
    notes: string;
  };
};

export const emptyQuote: QuoteData = {
  service: "",
  servi: { establishment: "", services: [], location: "", size: "", frequency: "", needs: "" },
  web: { types: [], industry: "", currentSite: "", features: [], description: "", budget: "" },
  other: { topic: "" },
  contact: { name: "", company: "", phone: "", email: "", city: "", notes: "" },
};

export const wantsServi = (d: QuoteData) => d.service === "servi-plus" || d.service === "ambos";
export const wantsWeb = (d: QuoteData) => d.service === "webnex" || d.service === "ambos";

export const serviceLabel = (s: QuoteData["service"]) =>
  serviceChoices.find((c) => c.id === s)?.title ?? "";

const line = (label: string, value: string | string[]) => {
  const v = Array.isArray(value) ? value.join(", ") : value.trim();
  return v ? `${label}: ${v}` : null;
};

/** Mensaje estructurado que se precarga en WhatsApp. */
export function buildMessage(d: QuoteData): string {
  const c = d.contact;
  const out: (string | null)[] = [
    "Hola, equipo de GPR Group. Me gustaría solicitar un presupuesto personalizado.",
    "",
    line("Empresa", c.company),
    line("Contacto", c.name),
    line("Teléfono", c.phone),
    line("Correo", c.email),
    line("Ciudad", c.city),
    line("Servicio solicitado", serviceLabel(d.service)),
  ];

  if (wantsServi(d)) {
    const s = d.servi;
    out.push(
      "",
      "— SERVI PLUS —",
      line("Tipo de lugar", s.establishment),
      line("Servicios", s.services),
      line("Ubicación", s.location),
      line("Tamaño aproximado", s.size),
      line("Frecuencia", s.frequency),
      line("Necesidades", s.needs),
    );
  }

  if (wantsWeb(d)) {
    const w = d.web;
    out.push(
      "",
      "— WEBNEX —",
      line("Proyecto", w.types),
      line("Rubro", w.industry),
      line("Web actual", w.currentSite),
      line("Funcionalidades", w.features),
      line("Descripción", w.description),
      w.budget && w.budget !== "Prefiero no decir" ? line("Presupuesto estimado", w.budget) : null,
    );
  }

  if (d.service === "otra") {
    out.push("", line("Consulta", d.other.topic));
  }

  if (c.notes.trim()) out.push("", line("Información adicional", c.notes));

  out.push("", "Quedo atento a su propuesta comercial.");
  return out.filter((l): l is string => l !== null).join("\n").replace(/\n{3,}/g, "\n\n");
}
