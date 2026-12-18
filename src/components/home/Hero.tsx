import Image from "next/image";
import { ArrowRight, BriefcaseBusiness, MapPin, Users } from "lucide-react";
import { facts } from "@/config/site";
import { QuoteButton } from "@/components/quote/QuoteProvider";

const factIcon = { empresas: BriefcaseBusiness, clientes: Users, cobertura: MapPin };

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero.webp" alt="" fill priority sizes="100vw" quality={80}
          className="settle object-cover object-[60%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,17,19,0.55)_0%,rgba(16,17,19,0.35)_35%,rgba(16,17,19,0.92)_100%)] md:bg-[linear-gradient(90deg,rgba(16,17,19,0.94)_0%,rgba(16,17,19,0.7)_42%,rgba(16,17,19,0.2)_100%)]" />
      </div>

      <div className="wrap flex min-h-[min(580px,76svh)] flex-col justify-end pb-10 pt-[calc(var(--nav-h)+48px)] md:min-h-[min(760px,92svh)] md:justify-center md:pb-24">
        <p className="kicker rise text-silver">Grupo empresarial · Paraguay</p>
        <h1 className="display rise mt-5 max-w-[13ch] text-[2.4rem] sm:text-[3.2rem] lg:text-[4.4rem]" style={{ animationDelay: "80ms" }}>
          Un grupo. Múltiples soluciones.
        </h1>
        <p className="lead rise mt-5 max-w-[40ch] text-white/75" style={{ animationDelay: "160ms" }}>
          Soluciones integrales para el crecimiento y funcionamiento de tu empresa.
        </p>
        <div className="rise mt-8 flex flex-col gap-3 min-[460px]:flex-row" style={{ animationDelay: "240ms" }}>
          <a href="#soluciones" className="btn btn-light">
            Conocé nuestras soluciones <ArrowRight className="arrow size-4" />
          </a>
          <QuoteButton className="btn btn-ghost">Solicitar presupuesto</QuoteButton>
        </div>
      </div>

      {/* Cifras del grupo */}
      <div className="relative border-t border-white/10 bg-ink/75 backdrop-blur-sm">
        <dl className="wrap grid divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {facts.map((f) => {
            const Icon = factIcon[f.icon];
            return (
              <div key={f.label} className="flex items-center gap-3.5 py-3.5 sm:flex-col sm:gap-0 sm:py-7 sm:text-center">
                <Icon className="size-5 shrink-0 text-white/70 sm:size-7 sm:text-white/80" strokeWidth={1.5} aria-hidden="true" />
                <dt className="flex-1 text-[15px] text-white/70 sm:order-last sm:mt-1.5 sm:flex-none sm:text-sm">
                  <span className="sm:hidden">{"rowLabel" in f ? f.rowLabel : f.label}</span>
                  <span className="hidden sm:inline">{f.label}</span>
                </dt>
                <dd className="text-[1.3rem] font-bold leading-none tracking-[-0.02em] sm:mt-2 sm:text-[2.1rem] sm:tracking-[-0.03em]">
                  <span className="sm:hidden">{"rowValue" in f ? f.rowValue : f.value}</span>
                  <span className="hidden sm:inline">{f.value}</span>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
