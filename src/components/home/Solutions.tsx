"use client";
import Image from "next/image";
import Link from "@/components/ui/AppLink";
import {
  ArrowRight, BrushCleaning, ChartColumnIncreasing, CreditCard, Laptop, Layers, Leaf, ShoppingCart, Bug, WavesLadder, type LucideIcon,
} from "lucide-react";
import { Slashes } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { useQuote } from "@/components/quote/QuoteProvider";

type Card = {
  unit: "servi-plus" | "webnex";
  name: string;
  href: string;
  cta: string;
  tag: string;
  image: string;
  imageAlt: string;
  focus: string;
  slash: string;
  border: string;
  services: { label: string; Icon: LucideIcon }[];
};

const cards: Card[] = [
  {
    unit: "servi-plus",
    name: "SERVI PLUS",
    href: "/servi-plus",
    cta: "Conocer Servi Plus",
    tag: "Servicios integrales",
    image: "/images/card-servi.webp",
    imageAlt: "Operario con uniforme de Servi Plus junto a una piscina y áreas verdes (imagen ilustrativa)",
    focus: "38% 40%",
    slash: "#3fbf63",
    border: "rgba(63,191,99,0.75)",
    services: [
      { label: "Limpieza", Icon: BrushCleaning },
      { label: "Jardinería", Icon: Leaf },
      { label: "Piscinas", Icon: WavesLadder },
      { label: "Fumigación", Icon: Bug },
    ],
  },
  {
    unit: "webnex",
    name: "WEBNEX",
    href: "/webnex",
    cta: "Conocer Webnex",
    tag: "Páginas web y e\u2011commerce",
    image: "/images/card-web.webp",
    imageAlt: "Laptop con una tienda online en pantalla (imagen ilustrativa)",
    focus: "70% 50%",
    slash: "#ffffff",
    border: "rgba(255,255,255,0.7)",
    services: [
      { label: "Páginas web", Icon: Laptop },
      { label: "Tiendas online", Icon: ShoppingCart },
      { label: "Medios de pago", Icon: CreditCard },
      { label: "Soluciones digitales", Icon: ChartColumnIncreasing },
    ],
  },
];

export function Solutions() {
  const { open } = useQuote();
  return (
    <section id="soluciones" className="bg-white pb-14 pt-10 md:pb-24 md:pt-20">
      <div className="mx-auto w-full max-w-[1080px] px-4 min-[400px]:px-5 md:px-8">
        <Reveal className="text-center">
          <h2 className="flex items-center justify-center gap-2.5 text-[0.92rem] font-bold uppercase tracking-[0.28em] text-ink min-[400px]:text-[1rem] md:gap-4 md:text-[1.35rem] md:tracking-[0.32em]">
            <Slashes color="#101113" className="h-[1.05em] w-auto shrink-0" />
            Nuestras soluciones
          </h2>
          <p className="mx-auto mt-2.5 max-w-[34ch] text-[0.95rem] leading-snug text-[#45484e] md:mt-3 md:max-w-none md:text-lg">
            Dos áreas especializadas para tu hogar, empresa o negocio.
          </p>
        </Reveal>

        <div className="mt-7 grid grid-cols-2 gap-2.5 min-[400px]:gap-3 md:mt-12 md:gap-6">
          {cards.map((c, i) => (
            <Reveal key={c.unit} delay={i * 100} as="article" className="solution-card flex h-full flex-col overflow-hidden rounded-[14px] bg-[#0c0d0f] text-white md:rounded-[16px]" >
              <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[16/8]">
                <Image src={c.image} alt={c.imageAlt} fill sizes="(min-width: 768px) 520px, 50vw" className="object-cover" style={{ objectPosition: c.focus }} />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-[#0c0d0f]" />
              </div>

              <div className="relative -mt-6 flex flex-1 flex-col px-3 pb-3.5 min-[400px]:px-3.5 md:-mt-8 md:px-7 md:pb-7">
                <h3 className="flex items-center gap-1.5 text-[1.05rem] font-extrabold leading-none tracking-[-0.02em] min-[400px]:text-[1.15rem] md:gap-2.5 md:text-[1.9rem]">
                  <Slashes color={c.slash} className="h-[0.9em] w-auto shrink-0" />
                  {c.name}
                </h3>
                <p className="mt-2 min-h-[2.5em] text-[12.5px] leading-[1.25] text-white/75 min-[400px]:text-[13px] md:mt-3 md:min-h-0 md:text-base">{c.tag}</p>

                <ul className="mb-4 mt-3 grid grid-cols-2 gap-y-4 border-t border-white/15 pt-4 md:mb-6 md:mt-5 md:grid-cols-4 md:pt-6" aria-label={`Servicios de ${c.name}`}>
                  {c.services.map(({ label, Icon }) => (
                    <li key={label} className="flex flex-col items-center gap-1.5 px-0.5 text-center">
                      <Icon className="size-[22px] text-white md:size-7" strokeWidth={1.4} aria-hidden="true" />
                      <span className="text-[11.5px] leading-tight text-white/85 min-[400px]:text-[12px] md:text-[13.5px]">{label}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={c.href}
                  className="mt-auto flex h-11 items-center justify-center gap-1 whitespace-nowrap rounded-[8px] border px-1.5 text-[12px] font-semibold text-white transition-colors duration-200 hover:bg-white/[0.06] min-[400px]:text-[13px] md:h-12 md:gap-2 md:text-[0.95rem]"
                  style={{ borderColor: c.border }}
                >
                  {c.cta} <ArrowRight className="size-3.5 shrink-0 md:size-4" strokeWidth={1.75} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-6 max-w-[760px] rounded-[16px] bg-[#f3f3f4] px-5 py-7 text-center md:mt-10 md:px-10 md:py-10">
          <div data-hide-fab>
            <p className="flex flex-col items-center justify-center gap-2 text-[1.15rem] md:flex-row font-bold tracking-[-0.02em] text-ink min-[400px]:text-[1.25rem] md:gap-3.5 md:text-[1.75rem]">
              <Layers className="size-6 shrink-0 md:size-8" strokeWidth={1.4} aria-hidden="true" />
              ¿Necesitás las dos soluciones?
            </p>
            <p className="mt-2 text-[0.92rem] text-[#55585e] md:text-base">Te ofrecemos una propuesta integral y personalizada.</p>
            <button
              type="button" onClick={() => open("ambos")} aria-haspopup="dialog"
              className="group mt-5 inline-flex h-[52px] w-full max-w-[360px] items-center justify-center gap-2.5 rounded-[8px] bg-ink px-6 text-[1rem] font-semibold text-white transition-colors duration-200 hover:bg-[#25272b] md:mt-6 md:h-14 md:text-[1.05rem]"
            >
              Solicitar ambos servicios <ArrowRight className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
