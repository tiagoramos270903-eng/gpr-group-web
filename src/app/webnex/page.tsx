import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { webnex } from "@/config/site";
import { UnitHero } from "@/components/ui/UnitHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ClosingCta } from "@/components/home/ClosingCta";
import { QuoteButton } from "@/components/quote/QuoteProvider";

export const metadata: Metadata = {
  title: "Webnex · Desarrollo web y soluciones digitales",
  description: "Páginas web corporativas, tiendas online, rediseño de sitios y proyectos digitales a medida para empresas de Paraguay.",
  alternates: { canonical: "/webnex" },
  openGraph: { url: "/webnex", title: "Webnex · Desarrollo web y soluciones digitales | GPR Group" },
};

const VIOLET = "var(--color-webnex)";

const included = [
  "Diseño pensado primero para celular",
  "Textos claros y orientados a la consulta",
  "Botón de WhatsApp y formularios",
  "Configuración básica para buscadores (SEO)",
  "Carga rápida y optimización de imágenes",
  "Acompañamiento después de publicar",
];

export default function WebnexPage() {
  return (
    <>
      <UnitHero
        unit="webnex"
        title="Páginas web y soluciones digitales para empresas."
        text="Sitios corporativos, tiendas online y herramientas a medida. Cada proyecto se adapta al rubro y a lo que la empresa necesita lograr."
        image="/images/webnex.webp"
        imageAlt="Laptop con un panel de métricas sobre una mesa oscura"
        secondary={{ href: "#portafolio", label: "Ver proyectos" }}
        tint="radial-gradient(80% 70% at 85% 25%, rgba(123,108,246,0.16), transparent 60%), linear-gradient(160deg, #121219 0%, #0c0d0f 55%)"
      />

      {/* Servicios */}
      <section id="servicios" className="bg-paper py-16 md:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Servicios" accent={VIOLET} title="Qué desarrollamos" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {webnex.services.map((s, i) => (
              <Reveal as="article" key={s.id} delay={(i % 2) * 100} className="group grid overflow-hidden rounded-2xl bg-white shadow-[0_10px_36px_-22px_rgba(12,13,15,0.35)] lg:grid-cols-[0.9fr_1.1fr]">
                <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[230px]">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover grayscale-[35%] transition-all duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.04] group-hover:grayscale-0" />
                </div>
                <div className="flex flex-col justify-center p-5 md:p-7">
                  <h3 className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-ink">
                    <span className="h-4 w-1 rounded-full" style={{ background: VIOLET }} />{s.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-mute">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 rounded-2xl border border-black/[0.07] bg-white p-6 md:p-8">
            <p className="font-extrabold text-ink">En todos los proyectos</p>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {included.map((t) => (
                <li key={t} className="flex items-start gap-3 text-[0.95rem] text-[#3b3e44]">
                  <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} style={{ color: VIOLET }} /> {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Portafolio real */}
      <section id="portafolio" className="bg-white py-16 md:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Portafolio" accent={VIOLET} title="Proyectos realizados" text="Sitios hechos para marcas reales." />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {webnex.realProjects.map((p, i) => (
              <Reveal as="article" key={p.id} delay={i * 100} className="overflow-hidden rounded-2xl border border-black/[0.07] bg-paper">
                <div className="relative grid aspect-[16/10] place-items-center bg-gradient-to-br from-[#1b1d22] to-ink">
                  <span className="text-3xl font-black tracking-[-0.03em] text-white/90 md:text-4xl">{p.name}</span>
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/70">Captura pendiente</span>
                </div>
                <div className="flex items-center justify-between gap-4 p-5 md:p-6">
                  <div>
                    <p className="text-lg font-extrabold text-ink">{p.name}</p>
                    <p className="mt-0.5 text-sm text-mute">{p.category}</p>
                  </div>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline min-h-11 shrink-0 px-4 text-sm">
                      Visitar <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Demos */}
      <section className="bg-ink py-16 text-white md:py-24" aria-labelledby="demos">
        <div className="wrap">
          <Reveal className="max-w-2xl">
            <p className="eyebrow flex items-center gap-2 text-white/50"><span className="h-3 w-1 rounded-full" style={{ background: VIOLET }} />Demostraciones</p>
            <h2 id="demos" className="mt-3 text-[1.9rem] font-extrabold leading-tight tracking-[-0.03em] md:text-[2.4rem]">Mirá cómo podría verse la web de tu rubro</h2>
            <p className="mt-3 leading-relaxed text-white/65">
              Son demos de diseño con marcas ficticias, no clientes. Sirven para tomar ideas antes de pedir tu proyecto.
            </p>
          </Reveal>
          <ul className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {webnex.demos.map((d, i) => (
              <Reveal as="li" key={d.slug} delay={(i % 4) * 60}>
                <a
                  href={`${webnex.siteUrl}/proyectos/${d.slug}`} target="_blank" rel="noopener noreferrer"
                  className="group flex min-h-[64px] items-center justify-between gap-3 rounded-xl border border-white/10 bg-coal px-4 transition-colors hover:border-white/30"
                >
                  <span>
                    <span className="block font-bold">{d.label}</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/40">Demo</span>
                  </span>
                  <ArrowUpRight className="size-5 text-white/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </a>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`${webnex.siteUrl}/proyectos`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Ver todos los rubros <ArrowUpRight className="size-4" />
            </a>
            <QuoteButton preset="webnex" className="btn btn-light">Pedir un proyecto personalizado</QuoteButton>
          </Reveal>
        </div>
      </section>

      <HowItWorks top />
      <ClosingCta
        id="contacto-webnex"
        preset="webnex"
        title="Contanos qué web necesita tu empresa."
        text="Completá la solicitud y recibí una propuesta a medida por WhatsApp."
      />
    </>
  );
}
