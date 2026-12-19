/**
 * Formulario de presupuesto: una sola pantalla.
 * Se elige la empresa (una o las dos), opcionalmente el servicio, se deja un nombre
 * y se abre WhatsApp con el mensaje armado. Los detalles se conversan en el chat.
 */

/** Con qué se abre el formulario desde un botón. */
export type ServiceChoice = "servi-plus" | "webnex" | "ambos" | "otra";
export type UnitId = "servi-plus" | "webnex";

export const serviceGroups: { unit: UnitId; name: string; text: string; options: string[] }[] = [
  {
    unit: "servi-plus",
    name: "Servi Plus",
    text: "Limpieza, jardinería, piscinas y fumigación",
    options: ["Limpieza", "Jardinería", "Piscinas", "Fumigación", "Servicios generales"],
  },
  {
    unit: "webnex",
    name: "Webnex",
    text: "Páginas web, tiendas online y soluciones digitales",
    options: ["Página web", "Tienda online", "Medios de pago", "Rediseño de mi web", "Otra solución digital"],
  },
];

export const unitsForPreset = (p?: ServiceChoice): UnitId[] =>
  p === "ambos" ? ["servi-plus", "webnex"] : p === "servi-plus" || p === "webnex" ? [p] : [];

export type QuoteData = {
  units: UnitId[];
  services: string[]; // "Servi Plus: Limpieza"
  name: string;
  company: string;
  city: string;
  description: string;
};

export const emptyQuote: QuoteData = { units: [], services: [], name: "", company: "", city: "", description: "" };

export const serviceKey = (unit: string, option: string) => `${unit}: ${option}`;

/** Mensaje ordenado que se precarga en WhatsApp. */
export function buildMessage(d: QuoteData): string {
  const groups = serviceGroups.filter((g) => d.units.includes(g.unit));
  const out: string[] = ["Hola, equipo de GPR Group. Quiero solicitar un presupuesto.", ""];
  if (d.name.trim()) out.push(`Nombre: ${d.name.trim()}`);
  if (d.company.trim()) out.push(`Empresa: ${d.company.trim()}`);
  if (d.city.trim()) out.push(`Ciudad: ${d.city.trim()}`);
  if (groups.length) out.push(`Servicio: ${groups.map((g) => g.name).join(" y ")}`);
  for (const g of groups) {
    const picked = g.options.filter((o) => d.services.includes(serviceKey(g.name, o)));
    if (picked.length) out.push(`${g.name}: ${picked.join(", ")}`);
  }
  if (d.description.trim()) out.push("", d.description.trim());
  return out.join("\n");
}
