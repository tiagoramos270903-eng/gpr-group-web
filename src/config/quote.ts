/**
 * Formulario de presupuesto: una sola pantalla.
 * Se elige qué se necesita, se deja un nombre y se abre WhatsApp con el mensaje armado.
 * Los detalles (tamaño del lugar, frecuencia, rubro, etc.) se conversan en el chat.
 */

/** Unidad con la que se abre el formulario desde un botón (la ordena primero). */
export type ServiceChoice = "servi-plus" | "webnex" | "ambos" | "otra";

export const serviceGroups = [
  {
    unit: "servi-plus" as const,
    name: "Servi Plus",
    options: ["Limpieza", "Jardinería", "Piscinas", "Fumigación", "Servicios generales"],
  },
  {
    unit: "webnex" as const,
    name: "Webnex",
    options: ["Página web", "Tienda online", "Rediseño de mi web", "Otra solución digital"],
  },
];

export type QuoteData = {
  services: string[]; // "Servi Plus: Limpieza"
  name: string;
  company: string;
  city: string;
  description: string;
};

export const emptyQuote: QuoteData = { services: [], name: "", company: "", city: "", description: "" };

export const serviceKey = (unit: string, option: string) => `${unit}: ${option}`;

/** Mensaje ordenado que se precarga en WhatsApp. */
export function buildMessage(d: QuoteData): string {
  const out: string[] = ["Hola, equipo de GPR Group. Quiero solicitar un presupuesto.", ""];
  if (d.name.trim()) out.push(`Nombre: ${d.name.trim()}`);
  if (d.company.trim()) out.push(`Empresa: ${d.company.trim()}`);
  if (d.city.trim()) out.push(`Ciudad: ${d.city.trim()}`);
  for (const g of serviceGroups) {
    const picked = g.options.filter((o) => d.services.includes(serviceKey(g.name, o)));
    if (picked.length) out.push(`${g.name}: ${picked.join(", ")}`);
  }
  if (d.description.trim()) out.push("", d.description.trim());
  return out.join("\n");
}
