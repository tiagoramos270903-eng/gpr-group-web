import Image from "next/image";
import { ArrowRight, ChevronDown, FileText, Layers, MapPin, Users } from "lucide-react";
import { facts } from "@/config/site";
import { QuoteButton } from "@/components/quote/QuoteProvider";

const factIcon = { empresas: Layers, clientes: Users, cobertura: MapPin };

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {/* Imagen conceptual: no es una sede real del grupo */}
      <div className="absolute inset-0 -z-10 md:bottom-[110px]">
        {/* Celular: encuadre propio con el logo arriba a la derecha */}
        <Image
          src="/images/hero-gpr-mobile.webp" alt="" fill priority sizes="100vw" quality={80}
          className="settle object-cover object-top md:hidden"
        />
        <Image
          src="/images/hero-gpr.webp" alt="" fill sizes="100vw" quality={80}
          className="settle hidden object-cover object-[60%_100%] md:block"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,17,19,0.85)_0%,rgba(16,17,19,0.45)_50%,rgba(16,17,19,0)_80%)] md:bg-[linear-gradient(90deg,rgba(16,17,19,0.95)_0%,rgba(16,17,19,0.75)_38%,rgba(16,17,19,0.1)_75%)]" />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
      </div>

      <div className="wrap pb-8 pt-[calc(var(--nav-h)+28px)] md:flex md:min-h-[min(720px,calc(100svh-150px))] md:flex-col md:justify-center md:pb-16 md:pt-[calc(var(--nav-h)+40px)]">
        <p className="kicker rise text-white/80 max-[359px]:text-[0.66rem] max-[359px]:tracking-[0.1em]">Holding empresarial · Paraguay</p>
        <h1 className="display rise mt-4 text-[clamp(2.3rem,10.5vw,3rem)] md:mt-6 md:text-[4.4rem] lg:text-[4.9rem]" style={{ animationDelay: "90ms" }}>
          Un grupo.
          <br />
          Múltiples <em className="silver-text font-bold">soluciones.</em>
        </h1>
        <p className="lead rise mt-4 max-w-[36ch] text-white/80 md:mt-6 md:max-w-[40ch]" style={{ animationDelay: "180ms" }}>
          Desarrollamos, gestionamos e impulsamos marcas y servicios que generan valor real en Paraguay.
        </p>
        <div className="rise mt-6 flex flex-col gap-3 min-[480px]:flex-row md:mt-9" style={{ animationDelay: "270ms" }}>
          <a href="#soluciones" className="btn btn-light rounded-[6px] min-[480px]:px-6">
            Conocé nuestras soluciones <ArrowRight className="arrow size-4" strokeWidth={1.75} />
          </a>
          <QuoteButton className="btn btn-ghost rounded-[6px] border-white/50 bg-black/25 backdrop-blur-[2px] min-[480px]:px-6">
            <FileText className="size-[18px]" strokeWidth={1.5} /> Solicitar presupuesto
          </QuoteButton>
        </div>
      </div>

      {/* Indicadores */}
      <div className="rise relative" style={{ animationDelay: "420ms" }}>
        <div className="wrap">
          <dl className="grid grid-cols-3 border-t border-white/10 bg-black/35 backdrop-blur-sm md:bg-black/40">
            {facts.map((f, i) => {
              const Icon = factIcon[f.icon];
              return (
                <div key={f.label} className={`flex flex-col items-center px-1 py-4 text-center md:py-7 ${i ? "border-l border-white/15" : ""}`}>
                  <Icon className="size-5 text-white/85 md:size-7" strokeWidth={1.4} aria-hidden="true" />
                  <dt className="order-last mt-1 text-[11.5px] leading-tight text-white/70 md:mt-1.5 md:text-[15px]">{f.label}</dt>
                  <dd className={`mt-1.5 font-bold leading-none tracking-[-0.02em] md:mt-2.5 ${f.value.length > 6 ? "whitespace-nowrap text-[0.84rem] max-[359px]:whitespace-normal min-[390px]:text-[0.95rem] min-[420px]:text-[1.05rem] md:text-[1.7rem]" : "text-[1.55rem] md:text-[2.4rem]"}`}>
                    {f.value}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
        <a href="#soluciones" aria-label="Ir a nuestras soluciones" className="mx-auto flex h-11 w-11 items-center justify-center text-white/70 hover:text-white md:my-2">
          <ChevronDown className="nudge size-6" strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
}
