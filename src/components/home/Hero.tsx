import Image from "next/image";
import { ArrowRight, ChevronDown, FileText, Layers, MapPin, Users } from "lucide-react";
import { facts } from "@/config/site";
import { QuoteButton } from "@/components/quote/QuoteProvider";

const factIcon = { empresas: Layers, clientes: Users, cobertura: MapPin };

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {/* Imagen conceptual: no es una sede real del grupo */}
      <div className="absolute inset-0 -z-10 overflow-hidden md:bottom-[300px]">
        {/* Celular: vista amplia del edificio, ocupa la parte superior y se funde con el fondo */}
        <Image
          src="/images/hero-gpr-m.webp" alt="" width={2172} height={2260} priority sizes="100vw" quality={80}
          className="settle absolute left-[7vw] top-[-46px] h-auto w-full max-w-none md:hidden"
        />
        <Image
          src="/images/hero-gpr.webp" alt="" fill sizes="100vw" quality={80}
          className="settle hidden object-cover object-[60%_100%] md:block"
        />
        {/* Degradado progresivo: oscurece solo donde va el texto */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,17,19,0.7)_0%,rgba(16,17,19,0.35)_45%,rgba(16,17,19,0)_70%)] md:bg-[linear-gradient(90deg,rgba(16,17,19,0.92)_0%,rgba(16,17,19,0.6)_35%,rgba(16,17,19,0)_70%)]" />
        <div className="absolute inset-x-0 bottom-0 hidden h-2/5 bg-gradient-to-t from-ink via-ink/60 to-transparent md:block" />
      </div>

      <div className="wrap pb-10 pt-[calc(var(--nav-h)+36px)] md:flex md:min-h-[min(720px,calc(100svh-150px))] md:flex-col md:justify-center md:pb-16 md:pt-[calc(var(--nav-h)+40px)]">
        <p className="kicker rise text-white/80 max-[359px]:text-[0.66rem] max-[359px]:tracking-[0.1em]">Holding empresarial · Paraguay</p>
        <h1
          className="rise mt-5 text-[clamp(2.5rem,11vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] md:mt-6 md:text-[4.25rem] lg:text-[4.75rem]"
          style={{ animationDelay: "90ms" }}
        >
          Un grupo.
          <br />
          Múltiples <span className="silver-text">soluciones.</span>
        </h1>
        <p className="rise mt-5 max-w-[30ch] text-base leading-[1.5] text-white/80 md:mt-6 md:max-w-[40ch] md:text-lg" style={{ animationDelay: "180ms" }}>
          Desarrollamos, gestionamos e impulsamos marcas y servicios que generan valor real en Paraguay.
        </p>
        <div className="rise mt-8 flex flex-col gap-3 min-[480px]:flex-row md:mt-9" style={{ animationDelay: "270ms" }}>
          <a href="#soluciones" className="btn btn-light h-12 min-h-12 rounded-[6px]! min-[480px]:px-6">
            Conocé nuestras soluciones <ArrowRight className="arrow size-4" strokeWidth={1.75} />
          </a>
          <QuoteButton className="btn btn-ghost h-12 min-h-12 rounded-[6px]! border-white/45 bg-black/20 min-[480px]:px-6">
            <FileText className="size-[18px]" strokeWidth={1.5} /> Solicitar presupuesto
          </QuoteButton>
        </div>
      </div>

      {/* Indicadores: directamente sobre el fondo, separados por líneas finas */}
      <div className="rise wrap" style={{ animationDelay: "420ms" }}>
        <dl className="grid grid-cols-3">
          {facts.map((f, i) => {
            const Icon = factIcon[f.icon];
            return (
              <div key={f.label} className="relative grid grid-rows-[24px_32px_auto] justify-items-center gap-y-2 px-1 text-center md:grid-rows-[28px_44px_auto] md:gap-y-3">
                {i > 0 && <span aria-hidden="true" className="absolute left-0 top-1 bottom-1 w-px bg-white/20" />}
                <Icon className="size-6 self-center text-white/85 md:size-7" strokeWidth={1.4} aria-hidden="true" />
                <dd className={`flex items-center self-center font-semibold leading-none tracking-[-0.02em] ${f.value.length > 6 ? "whitespace-nowrap text-[0.95rem] max-[359px]:whitespace-normal max-[389px]:text-[0.85rem] md:text-[1.6rem]" : "text-[1.75rem] md:text-[2.4rem]"}`}>
                  {f.value}
                </dd>
                <dt className="row-start-3 whitespace-nowrap text-[12px] leading-tight text-white/65 max-[374px]:whitespace-normal md:text-[15px]">{f.label}</dt>
              </div>
            );
          })}
        </dl>
      </div>

      <a href="#soluciones" aria-label="Ir a nuestras soluciones" className="relative mx-auto mt-5 flex size-11 items-center justify-center text-white/60 hover:text-white md:mt-6">
        <ChevronDown className="nudge size-6" strokeWidth={1.5} />
      </a>

      {/* Transición suave hacia la sección siguiente (fondo claro) */}
      <div aria-hidden="true" className="mt-2 h-28 bg-[linear-gradient(180deg,#101113_0%,#141517_18%,#222326_34%,#3d3f42_48%,#6b6d71_62%,#a4a6a9_76%,#dcdddf_89%,#ffffff_100%)] md:h-32" />
    </section>
  );
}
