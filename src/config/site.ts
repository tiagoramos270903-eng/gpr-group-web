/**
 * Configuración central de GPR Group.
 *
 * Todo dato de contacto, marca o servicio se edita acá (o en variables de
 * entorno, ver .env.example). Los componentes nunca tienen números ni enlaces
 * escritos a mano.
 */
const clean = (v?: string) => (v ?? "").trim();

export const site = {
  name: "GPR Group",
  country: "Paraguay",
  tagline: "Un grupo. Múltiples soluciones.",
  description:
    "Grupo empresarial paraguayo. Servi Plus: limpieza, jardinería, piscinas y fumigación para empresas. Webnex: páginas web, tiendas online y soluciones digitales. Pedí tu presupuesto por WhatsApp.",
  url: clean(process.env.NEXT_PUBLIC_SITE_URL) || "https://www.gprgrupo.com",
  /** WhatsApp comercial confirmado por Tiago (0987 122 917). La variable de entorno, si existe, lo reemplaza. */
  whatsapp: (clean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) || "595987122917").replace(/\D/g, ""),
  email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  /** PDF, video o enlace embebible. Vacío = el botón avisa que está en preparación. */
  presentationUrl: clean(process.env.NEXT_PUBLIC_PRESENTATION_URL),
  social: [
    { id: "instagram", label: "Instagram", url: clean(process.env.NEXT_PUBLIC_INSTAGRAM_URL) },
    { id: "linkedin", label: "LinkedIn", url: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL) },
    { id: "facebook", label: "Facebook", url: clean(process.env.NEXT_PUBLIC_FACEBOOK_URL) },
  ].filter((s) => s.url),
};

export const hasWhatsapp = site.whatsapp.length >= 8;

/** Enlace oficial wa.me con el mensaje codificado, o null si falta el número. */
export function whatsappLink(message: string): string | null {
  if (!hasWhatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/* ───────────────────────── Unidades de negocio ───────────────────────── */

export type Unit = {
  id: "servi-plus" | "webnex";
  name: string;
  href: string;
  summary: string;
  short: string;
  accent: string;
  image: string;
  imageAlt: string;
  services: string[];
};

export const units: Unit[] = [
  {
    id: "servi-plus",
    name: "Servi Plus",
    href: "/servi-plus",
    summary: "Mantenimiento de instalaciones para empresas, instituciones y hogares. Un solo proveedor para que tu espacio funcione todos los días.",
    short: "Mantenimiento y servicios integrales.",
    accent: "#2f8a4c",
    image: "/images/empresas.webp",
    imageAlt: "Oficina corporativa amplia, ordenada y con luz natural",
    services: [
      "Limpieza integral",
      "Jardinería y áreas verdes",
      "Mantenimiento de piscinas",
      "Fumigación y control de plagas",
    ],
  },
  {
    id: "webnex",
    name: "Webnex",
    href: "/webnex",
    summary: "Páginas web y herramientas digitales pensadas para el rubro de cada empresa, rápidas y cómodas de usar desde el celular.",
    short: "Desarrollo web y soluciones digitales.",
    accent: "#7b6cf6",
    image: "/images/webnex-laptop.webp",
    imageAlt: "Sitio web de Webnex en una laptop",
    services: [
      "Páginas web corporativas",
      "Tiendas online",
      "Rediseño y mantenimiento web",
      "Soluciones digitales personalizadas",
    ],
  },
];

/* ───────────────────────── Servi Plus ───────────────────────── */

export const serviPlus = {
  /** Ciudades con cobertura confirmada. */
  coverage: ["Asunción", "Ciudad del Este"],
  services: [
    {
      id: "limpieza",
      title: "Limpieza integral",
      text: "Oficinas, comercios, condominios y casas. Limpieza de rutina o profunda, con el personal y los insumos que cada lugar necesita.",
      image: "/images/serviplus.webp",
      alt: "Limpieza de ventanas con guantes y rociador",
    },
    {
      id: "jardineria",
      title: "Jardinería y áreas verdes",
      text: "Corte de césped, poda y cuidado de jardines y espacios verdes de empresas y hogares.",
      image: "/images/jardineria.webp",
      alt: "Césped recién cortado frente a un edificio corporativo",
    },
    {
      id: "piscinas",
      title: "Mantenimiento de piscinas",
      text: "Limpieza, control del agua y revisión de equipos para que la piscina esté lista para usar.",
      image: "/images/piscinas.webp",
      alt: "Piscina con agua limpia rodeada de jardín",
    },
    {
      id: "fumigacion",
      title: "Fumigación y control de plagas",
      text: "Control de plagas y desinfección de ambientes, coordinado según el tipo de lugar y su uso.",
      image: "/images/fumigacion.webp",
      alt: "Mano con guante aplicando un producto con rociador",
    },
    {
      id: "generales",
      title: "Servicios generales",
      text: "Arreglos y tareas de mantenimiento del día a día para que el lugar funcione sin interrupciones.",
      image: "/images/servicios-generales.webp",
      alt: "Técnico con casco revisando un tablero",
    },
  ],
  audiences: [
    {
      id: "empresas",
      title: "Para empresas e instituciones",
      text: "Oficinas, comercios, depósitos, colegios y condominios. Armamos un plan según el espacio, los horarios y la frecuencia que necesitás.",
      points: ["Visita para relevar el lugar", "Plan con frecuencia fija", "Un contacto para coordinar todo"],
      image: "/images/empresas.webp",
      alt: "Oficina amplia con escritorios y luz natural",
    },
    {
      id: "hogares",
      title: "Para hogares",
      text: "Limpieza, jardín, piscina o fumigación en tu casa, con servicios puntuales o programados.",
      points: ["Servicios puntuales o periódicos", "Horarios a coordinar", "Presupuesto antes de empezar"],
      image: "/images/hogares.webp",
      alt: "Living moderno y ordenado",
    },
  ],
};

/* ───────────────────────── Webnex ───────────────────────── */

export const webnex = {
  /**
   * Sitio de Webnex con el catálogo de demos (/proyectos/<slug>).
   * PENDIENTE: confirmar el dominio publicado (¿https://www.webnexpy.com?).
   * Vacío = no se muestran enlaces a las demos, para no publicar enlaces rotos.
   */
  siteUrl: "",
  services: [
    {
      id: "corporativa",
      title: "Páginas web corporativas",
      text: "Una página clara que explica qué hace tu empresa, muestra tus servicios y facilita el contacto.",
      image: "/images/web-corporativa.webp",
      alt: "Laptop con código sobre un escritorio blanco",
    },
    {
      id: "tienda",
      title: "Tiendas online",
      text: "Tienda online con catálogo, carrito y pedidos, pensada para comprar cómodo desde el celular.",
      image: "/images/tienda-online.webp",
      alt: "Persona pagando con tarjeta desde una laptop",
    },
    {
      id: "rediseno",
      title: "Rediseño y mantenimiento web",
      text: "Si tu página quedó vieja o no funciona bien en celular, la ordenamos, la actualizamos y la mantenemos al día.",
      image: "/images/rediseno.webp",
      alt: "Persona usando celular y laptop al mismo tiempo",
    },
    {
      id: "personalizado",
      title: "Soluciones digitales personalizadas",
      text: "Reservas, turnos, presupuestos, paneles internos u otra función que tu negocio necesite.",
      image: "/images/personalizado.webp",
      alt: "Equipo trabajando con varias laptops sobre una mesa",
    },
  ],
  /**
   * Proyectos reales. PENDIENTE: completar `url` y agregar captura en
   * public/images/proyectos/<id>.webp. Sin URL no se muestra el botón.
   */
  realProjects: [
    { id: "shavingclub", name: "ShavingClub", category: "Tienda online · Cuidado personal", url: "" },
    { id: "ingenieria-verde", name: "Ingeniería Verde", category: "Sitio corporativo · Ingeniería ambiental", url: "" },
  ],
  /** Demos por rubro publicadas en el sitio de Webnex (/proyectos/<slug>). */
  demos: [
    { slug: "ecommerce", label: "Tienda online" },
    { slug: "limpieza", label: "Servicios de limpieza" },
    { slug: "restaurante", label: "Restaurante" },
    { slug: "inmobiliaria", label: "Inmobiliaria" },
    { slug: "clinica-medica", label: "Clínica médica" },
    { slug: "constructora", label: "Constructora" },
    { slug: "estudio-juridico", label: "Estudio jurídico" },
    { slug: "gimnasio", label: "Gimnasio" },
  ],
};

/* ───────────────────────── Ecosistema ───────────────────────── */

/**
 * Marcas del grupo. `status`:
 *  - "operativa": muestra la etiqueta "Operativa".
 *  - "en-desarrollo": muestra la etiqueta "En desarrollo".
 *  - "por-confirmar": sin etiqueta (valor inicial hasta que Tiago confirme).
 * PENDIENTE: confirmar el estado de cada marca y cargar logotipos oficiales
 * (public/images/marcas/<id>.svg). Mientras no haya logo se muestra el nombre.
 */
export type EcoBrand = { id: string; name: string; status: "operativa" | "en-desarrollo" | "por-confirmar"; style: "spaced" | "bold" | "stack" | "italic" };

export const ecosystem: EcoBrand[] = [
  { id: "shaving-club", name: "Shaving Club", status: "en-desarrollo", style: "spaced" },
  { id: "mova", name: "MOVA", status: "por-confirmar", style: "bold" },
  { id: "arapy-burger", name: "Arapy Burger", status: "por-confirmar", style: "stack" },
  { id: "vitalia", name: "Vitalia", status: "por-confirmar", style: "bold" },
  { id: "llevo-mas", name: "Llevo Más", status: "por-confirmar", style: "stack" },
  { id: "auto-plus", name: "Auto Plus", status: "por-confirmar", style: "italic" },
  { id: "vitan-life", name: "Vitan Life", status: "por-confirmar", style: "spaced" },
];

export const values = [
  { title: "Innovación", text: "Buscamos formas más simples y mejores de resolver lo de siempre." },
  { title: "Profesionalismo", text: "Cumplimos lo que acordamos, con orden y comunicación clara." },
  { title: "Compromiso", text: "Damos seguimiento a cada pedido hasta cerrarlo." },
  { title: "Visión empresarial", text: "Pensamos cada servicio en función de cómo ayuda a tu negocio." },
  { title: "Calidad", text: "Revisamos el trabajo antes de darlo por terminado." },
  { title: "Crecimiento sostenible", text: "Preferimos relaciones largas a ventas de una sola vez." },
];

export const nav = [
  { label: "Inicio", href: "/" },
  { label: "Nuestras soluciones", href: "/#soluciones" },
  { label: "Sobre GPR Group", href: "/#nosotros" },
  { label: "Contacto", href: "/#contacto" },
];

/**
 * Cifras de la portada, confirmadas por Tiago.
 * Si cambian, se editan acá (icon: "empresas" | "clientes" | "cobertura").
 */
export const facts = [
  { icon: "empresas", value: "+7", label: "Empresas" },
  { icon: "clientes", value: "+100", label: "Clientes" },
  { icon: "cobertura", value: "Todo", label: "Paraguay", rowLabel: "Cobertura", rowValue: "Todo Paraguay" },
] as const;
