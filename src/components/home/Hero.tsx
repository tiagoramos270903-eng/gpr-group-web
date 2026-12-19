import Image from "next/image";
import { ArrowRight, FileText, Layers, MapPin, Users } from "lucide-react";
import { facts } from "@/config/site";
import { QuoteButton } from "@/components/quote/QuoteProvider";

const factIcon = { empresas: Layers, clientes: Users, cobertura: MapPin };

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
      {/* Imagen conceptual: no es una sede real del grupo */}
      <div className="absolute inset-0 -z-10 hidden overflow-hidden md:block md:bottom-[200px]">
        <Image
          src="/images/hero-gpr.webp" alt="" fill sizes="100vw" quality={80}
          className="settle hidden object-cover object-[60%_100%] md:block"
        />
        {/* Degradado progresivo: oscurece solo donde va el texto */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,17,19,0.7)_0%,rgba(16,17,19,0.35)_45%,rgba(16,17,19,0)_70%)] md:bg-[linear-gradient(90deg,rgba(16,17,19,0.92)_0%,rgba(16,17,19,0.6)_35%,rgba(16,17,19,0)_70%)]" />
        <div className="absolute inset-x-0 bottom-0 hidden h-2/5 bg-gradient-to-t from-ink via-ink/60 to-transparent md:block" />
      </div>

      <div className="wrap my-auto pb-[clamp(1.75rem,5svh,4.5rem)] pt-[calc(var(--nav-h)+clamp(1.5rem,5svh,4rem))] md:pb-16 md:pt-[calc(var(--nav-h)+110px)]">
        <div className="relative max-md:pb-[24vw]">
          {/* Celular: el edificio ocupa el medio y termina justo arriba de los botones */}
          <div aria-hidden="true" className="pointer-events-none absolute bottom-[-5vw] right-[calc(-1*var(--gutter)-12vw)] -z-10 w-[108vw] md:hidden">
            <Image
              src="/images/hero-gpr-m.webp" alt="" width={2172} height={2260} priority sizes="100vw" quality={80}
              className="settle h-auto w-full [mask-image:linear-gradient(to_bottom,transparent_0%,#000_22%)]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,17,19,0.9)_0%,rgba(16,17,19,0.6)_38%,rgba(16,17,19,0)_62%)]" />
          </div>
        <p className="kicker rise max-md:hidden! text-white/80 max-[359px]:text-[0.66rem] max-[359px]:tracking-[0.1em]">Holding empresarial · Paraguay</p>
        <h1
          className="rise md:mt-[clamp(1rem,2.6svh,1.75rem)] text-[clamp(2.5rem,11vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] md:mt-6 md:text-[4.25rem] lg:text-[4.75rem]"
          style={{ animationDelay: "90ms" }}
        >
          Un grupo.
          <br />
          Múltiples <span className="silver-text">soluciones.</span>
        </h1>
        <p className="rise mt-[clamp(1rem,2.6svh,1.75rem)] max-w-[30ch] text-base leading-[1.5] text-white/80 md:mt-6 md:max-w-[40ch] md:text-lg" style={{ animationDelay: "180ms" }}>
          Desarrollamos, gestionamos e impulsamos marcas y servicios que generan valor real en Paraguay.
        </p>
        </div>
        <div className="rise mt-[clamp(1rem,3svh,2.5rem)] flex flex-col gap-3 min-[480px]:flex-row md:mt-9" style={{ animationDelay: "270ms" }}>
          <a href="#soluciones" className="btn btn-light h-12 min-h-12 rounded-[6px]! min-[480px]:px-6">
            Conocé nuestras soluciones <ArrowRight className="arrow size-4" strokeWidth={1.75} />
          </a>
          <QuoteButton className="btn btn-ghost h-12 min-h-12 rounded-[6px]! border-white/45 bg-black/20 min-[480px]:px-6">
            <FileText className="size-[18px]" strokeWidth={1.5} /> Solicitar presupuesto
          </QuoteButton>
        </div>
      </div>

      {/* Indicadores: directamente sobre el fondo, separados por líneas finas */}
      <div className="rise wrap pb-[clamp(2rem,5svh,4.5rem)] md:pb-16" style={{ animationDelay: "420ms" }}>
        <dl className="mx-auto grid max-w-[880px] grid-cols-3">
          {facts.map((f, i) => {
            const Icon = factIcon[f.icon];
            return (
              <div key={f.label} className="relative flex flex-col items-center gap-2 px-1 text-center sm:flex-row sm:justify-center sm:gap-3.5 sm:text-left">
                {i > 0 && <span aria-hidden="true" className="absolute left-0 top-1 bottom-1 w-px bg-white/25" />}
                <Icon className="size-6 shrink-0 text-white/90 md:size-8" strokeWidth={1.4} aria-hidden="true" />
                <div className="flex flex-col items-center sm:items-start">
                  <dt className="order-last mt-1 whitespace-nowrap text-[12px] leading-tight text-white/70 max-[374px]:whitespace-normal md:text-[15px]">{f.label}</dt>
                  <dd className={`font-semibold leading-none tracking-[-0.02em] ${f.value.length > 6 ? "whitespace-nowrap text-[0.95rem] max-[359px]:whitespace-normal max-[389px]:text-[0.85rem] md:text-[1.45rem]" : "text-[1.75rem] md:text-[2rem]"}`}>
                    {f.value}
                  </dd>
                </div>
              </div>
            );
          })}
        </dl>
      </div>

    </section>
  );
}
