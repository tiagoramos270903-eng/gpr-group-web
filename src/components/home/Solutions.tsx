"use client";
import Image from "next/image";
import type { CSSProperties } from "react";
import {
  ArrowRight, BrushCleaning, ChartColumnIncreasing, CreditCard, Laptop, Layers, Leaf, ShoppingCart, Bug, WavesLadder, type LucideIcon,
} from "lucide-react";
import { Slashes } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { useQuote } from "@/components/quote/QuoteProvider";

type Card = {
  unit: "servi-plus" | "webnex";
  name: string;
  tag: string;
  text: string;
  image: string;
  imageAlt: string;
  focus: string;
  accent: string;
  accentLight: string;
  tint: string;
  services: { label: string; Icon: LucideIcon }[];
};

const cards: Card[] = [
  {
    unit: "servi-plus",
    name: "SERVI PLUS",
    tag: "Servicios integrales",
    text: "Mantenimiento, limpieza y cuidado de espacios para hogares, empresas y comercios.",
    image: "/images/card-servi.webp",
    imageAlt: "Operario con uniforme de Servi Plus junto a una piscina y áreas verdes (imagen ilustrativa)",
    focus: "38% 40%",
    accent: "#2f8a4c",
    accentLight: "#5fd17f",
    tint: "#0b1f12",
    services: [
      { label: "Limpieza integral", Icon: BrushCleaning },
      { label: "Jardinería y áreas verdes", Icon: Leaf },
      { label: "Mantenimiento de piscinas", Icon: WavesLadder },
      { label: "Fumigación y control de plagas", Icon: Bug },
    ],
  },
  {
    unit: "webnex",
    name: "WEBNEX",
    tag: "Páginas web y e\u2011commerce",
    text: "Diseño y desarrollo de páginas web profesionales, tiendas online y soluciones digitales para tu negocio.",
    image: "/images/card-web.webp",
    imageAlt: "Laptop con una tienda online en pantalla (imagen ilustrativa)",
    focus: "70% 50%",
    accent: "#7b6cf6",
    accentLight: "#a99ffb",
    tint: "#170f2e",
    services: [
      { label: "Páginas web corporativas", Icon: Laptop },
      { label: "Tiendas online", Icon: ShoppingCart },
      { label: "Integración de medios de pago", Icon: CreditCard },
      { label: "Soluciones digitales", Icon: ChartColumnIncreasing },
    ],
  },
];

export function Solutions() {
  const { open } = useQuote();
  return (
    <section id="soluciones" className="bg-[linear-gradient(180deg,#ececed_0%,#f6f6f7_160px,#ffffff_100%)] pb-16 pt-6 md:pb-24 md:pt-10">
      <div className="mx-auto w-full max-w-[1120px] px-4 min-[400px]:px-5 md:px-8">
        <Reveal className="text-center">
          <h2 className="flex items-center justify-center gap-3 text-[0.95rem] font-bold uppercase tracking-[0.32em] text-ink md:gap-4 md:text-[1.35rem]">
            <Slashes color="#101113" className="h-[1.05em] w-auto" />
            Nuestras soluciones
          </h2>
          <p className="mt-2.5 text-[0.95rem] text-[#3b3e44] md:mt-3 md:text-lg">Dos áreas clave para tu hogar, empresa o negocio.</p>
        </Reveal>

        <div className="mt-7 grid grid-cols-2 gap-2.5 min-[400px]:gap-3 md:mt-12 md:gap-6">
          {cards.map((c, i) => (
            <Reveal key={c.unit} delay={i * 110} className="h-full">
              <button
                type="button"
                onClick={() => open(c.unit)}
                aria-haspopup="dialog"
                aria-label={`Solicitar presupuesto de ${c.name === "WEBNEX" ? "Webnex" : "Servi Plus"}`}
                className="solution-card group relative flex h-full w-full flex-col overflow-hidden rounded-[14px] text-left text-white md:rounded-[18px]"
                style={{ "--accent": c.accent, "--accent-light": c.accentLight, background: `linear-gradient(180deg, #0c0d0f 0%, ${c.tint} 100%)` } as CSSProperties}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[16/8]">
                  <Image src={c.image} alt={c.imageAlt} fill sizes="(min-width: 768px) 540px, 50vw" className="object-cover transition-transform duration-500 ease-[var(--ease-soft)] group-hover:scale-[1.03]" style={{ objectPosition: c.focus }} />
                  <div className="absolute inset-x-0 bottom-0 h-3/5" style={{ background: `linear-gradient(180deg, transparent 0%, #0c0d0fcc 55%, #0c0d0f 100%)` }} />
                </div>

                <div className="relative -mt-7 flex flex-1 flex-col px-3 pb-3.5 min-[400px]:px-3.5 md:-mt-10 md:px-7 md:pb-7">
                  <p className="flex items-center gap-1.5 text-[1.05rem] font-extrabold leading-none tracking-[-0.02em] min-[400px]:text-[1.15rem] md:gap-2.5 md:text-[2rem]">
                    <Slashes color={c.accentLight} className="h-[0.9em] w-auto shrink-0" />
                    {c.name}
                  </p>
                  <span className="mt-2.5 self-start rounded-full border px-2.5 py-1 text-[11px] font-semibold leading-tight min-[400px]:text-[12px] md:mt-4 md:px-3.5 md:py-1.5 md:text-[15px]" style={{ borderColor: c.accentLight, background: `color-mix(in srgb, ${c.accent} 22%, transparent)` }}>
                    {c.tag}
                  </span>
                  <p className="mt-2.5 text-[12.5px] leading-[1.45] text-white/80 min-[400px]:text-[13px] md:mt-4 md:text-[1.05rem]">{c.text}</p>

                  <ul className="mt-auto grid grid-cols-2 gap-px border-t border-white/12 pt-3 md:grid-cols-4 md:pt-5" aria-label={`Servicios de ${c.name}`}>
                    {c.services.map(({ label, Icon }, k) => (
                      <li key={label} className={`flex flex-col items-center gap-1.5 px-1 py-2 text-center md:py-1 ${k % 2 ? "border-l border-white/12" : ""} ${k > 1 ? "border-t border-white/12 md:border-t-0" : ""} ${k === 2 ? "md:border-l" : ""}`}>
                        <Icon className="size-[22px] md:size-7" strokeWidth={1.4} style={{ color: "#fff" }} aria-hidden="true" />
                        <span className="text-[11px] leading-tight text-white/85 min-[400px]:text-[11.5px] md:text-[13px]">{label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-9 text-center md:mt-14">
          <p className="text-[1.25rem] font-bold tracking-[-0.02em] text-ink md:text-[2rem]">¿Necesitás las dos soluciones?</p>
          <button type="button" onClick={() => open("ambos")} aria-haspopup="dialog" className="both-btn mt-4 md:mt-6">
            <span className="flex h-[52px] items-center justify-center gap-3 rounded-[11px] bg-[#0c0d0f] px-6 text-[1rem] font-semibold text-white md:h-[60px] md:px-9 md:text-[1.15rem]">
              <Layers className="size-5 shrink-0" strokeWidth={1.5} /> Solicitar ambos servicios <ArrowRight className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} />
            </span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}
