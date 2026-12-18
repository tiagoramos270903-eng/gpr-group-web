import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { facts } from "@/config/site";
import { QuoteButton } from "@/components/quote/QuoteProvider";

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

      {/* Datos verificables, sin cifras inventadas */}
      <div className="relative border-t border-white/10 bg-ink/70 backdrop-blur-sm">
        <dl className="wrap grid divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {facts.map((f, i) => (
            <div key={f.label} className={`flex items-baseline justify-between gap-4 py-3.5 sm:block sm:py-6 ${i ? "sm:pl-8" : ""}`}>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">{f.label}</dt>
              <dd className="text-right text-[0.92rem] font-semibold text-white sm:mt-1.5 sm:text-left sm:text-base">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
