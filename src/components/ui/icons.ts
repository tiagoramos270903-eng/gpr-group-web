import { Sparkles, Sprout, Waves, ShieldCheck, Wrench, Monitor, ShoppingCart, RefreshCcw, SlidersHorizontal, type LucideIcon } from "lucide-react";

/** Íconos por servicio (mismo texto que en src/config/site.ts). */
export const serviceIcon: Record<string, LucideIcon> = {
  "Limpieza integral": Sparkles,
  "Jardinería y áreas verdes": Sprout,
  "Mantenimiento de piscinas": Waves,
  "Fumigación y control sanitario": ShieldCheck,
  "Fumigación y control de plagas": ShieldCheck,
  "Servicios generales": Wrench,
  "Páginas web corporativas": Monitor,
  "Tiendas online": ShoppingCart,
  "Rediseño y mantenimiento web": RefreshCcw,
  "Soluciones digitales personalizadas": SlidersHorizontal,
};
