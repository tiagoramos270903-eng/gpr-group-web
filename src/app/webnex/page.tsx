import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { webnex } from "@/config/site";
import { UnitHero } from "@/components/ui/UnitHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { Laptop, Phone } from "@/components/ui/Devices";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ClosingCta } from "@/components/home/ClosingCta";
import { QuoteButton } from "@/components/quote/QuoteProvider";

export const metadata: Metadata = {
  title: "Webnex · Desarrollo web y soluciones digitales",
  description: "Páginas web corporativas, tiendas online, rediseño y mantenimiento web y soluciones digitales a medida para empresas de Paraguay.",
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
  const hasDemos = Boolean(webnex.siteUrl);
  return (
    <>
      <UnitHero
        unit="webnex"
        title="Páginas web y soluciones digitales para empresas."
        text="Sitios corporativos, tiendas online y herramientas a medida. Cada proyecto se adapta al rubro y a lo que la empresa necesita lograr."
        secondary={{ href: "#servicios", label: "Ver servicios" }}
        tint="radial-gradient(70% 60% at 85% 30%, rgba(123,108,246,0.2), transparent 65%), #101113"
        visual={
          <figure>
            <div className="relative pb-[9%] pr-[12%]">
              <Laptop src="/images/webnex-laptop.webp" alt="Sitio web de Webnex abierto en una laptop" sizes="(min-width: 1024px) 45vw, 90vw" priority />
              <div className="absolute bottom-0 right-0 w-[26%] min-w-[92px] max-w-[180px]">
                <Phone src="/images/webnex-phone.webp" alt="Demo de página web para una empresa de limpieza, vista en celular" sizes="180px" />
              </div>
            </div>
            <figcaption className="mt-4 text-xs text-white/45">Laptop: sitio de Webnex. Celular: demo para el rubro limpieza (marca ficticia).</figcaption>
          </figure>
        }
      />

      {/* Servicios */}
      <section id="servicios" className="bg-white py-16 md:py-28">
        <div className="wrap">
          <SectionHead eyebrow="Servicios" accent={VIOLET} title="Qué desarrollamos" />
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {webnex.services.map((s, i) => (
              <Reveal as="article" key={s.id} delay={(i % 4) * 70}>
                <div className="relative aspect-[4/3] overflow-hidden bg-paper">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <h3 className="mt-5 flex items-center gap-3 text-[1.05rem] font-bold tracking-[-0.015em] text-ink">
                  <span className="h-4 w-[3px]" style={{ background: VIOLET }} />{s.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-mute">{s.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 grid gap-6 border-t border-line pt-8 lg:grid-cols-[260px_1fr] lg:gap-10">
            <p className="font-bold text-ink">En todos los proyectos</p>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {included.map((t) => (
                <li key={t} className="flex items-start gap-3 text-[0.95rem] text-[#3b3e44]">
                  <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2.2} style={{ color: VIOLET }} /> {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Proyectos reales */}
      <section id="portafolio" className="bg-paper py-16 md:py-24">
        <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHead eyebrow="Proyectos" accent={VIOLET} title="Proyectos realizados" text="Sitios hechos para marcas reales." />
          </div>
          <ul className="border-t border-black/10 lg:col-span-7">
            {webnex.realProjects.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 80} className="flex min-h-[84px] items-center justify-between gap-4 border-b border-black/10 py-4">
                <div>
                  <p className="text-lg font-bold text-ink">{p.name}</p>
                  <p className="mt-0.5 text-sm text-mute">{p.category}</p>
                </div>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-link shrink-0 text-sm text-ink">
                    Visitar <ArrowUpRight className="size-4" />
                  </a>
                )}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Demos: solo cuando está confirmado el dominio de Webnex */}
      {hasDemos && (
        <section className="bg-ink py-16 text-white md:py-24" aria-labelledby="demos">
          <div className="wrap">
            <SectionHead dark eyebrow="Demostraciones" accent={VIOLET} title="Mirá cómo podría verse la web de tu rubro" text="Son demos de diseño con marcas ficticias, no clientes. Sirven para tomar ideas antes de pedir tu proyecto." />
            <ul className="mt-10 grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {webnex.demos.map((d) => (
                <li key={d.slug} className="border-b border-white/10">
                  <a href={`${webnex.siteUrl}/proyectos/${d.slug}`} target="_blank" rel="noopener noreferrer" className="group flex min-h-[64px] items-center justify-between gap-3 pr-4">
                    <span className="font-semibold">{d.label}</span>
                    <ArrowUpRight className="size-4 text-white/45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 min-[460px]:flex-row">
              <a href={`${webnex.siteUrl}/proyectos`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Ver todos los rubros <ArrowUpRight className="size-4" />
              </a>
              <QuoteButton preset="webnex" className="btn btn-light">Pedir un proyecto <ArrowRight className="arrow size-4" /></QuoteButton>
            </div>
          </div>
        </section>
      )}

      <HowItWorks />
      <ClosingCta
        id="contacto-webnex"
        preset="webnex"
        title="Contanos qué web necesita tu empresa."
        text="Completá la solicitud y recibí una propuesta a medida por WhatsApp."
      />
    </>
  );
}
