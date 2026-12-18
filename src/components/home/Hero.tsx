import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PresentationButton } from "./PresentationButton";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-[var(--nav-h)] text-white">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero.webp" alt="" fill priority sizes="100vw"
          className="settle object-cover object-[70%_center] opacity-80"
        />
        {/* Oscurece la izquierda para que el texto se lea; la foto respira a la derecha */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,13,15,0.96)_0%,rgba(12,13,15,0.82)_38%,rgba(12,13,15,0.35)_75%,rgba(12,13,15,0.2)_100%)] max-md:bg-[linear-gradient(180deg,rgba(12,13,15,0.55)_0%,rgba(12,13,15,0.78)_55%,rgba(12,13,15,0.96)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/60 to-transparent" />
      </div>

      <div className="wrap flex min-h-[min(640px,calc(88svh-var(--nav-h)))] flex-col justify-center py-16 md:min-h-[min(620px,calc(80svh-var(--nav-h)))] md:py-20">
        <p className="eyebrow rise text-white/85">GPR Group <span className="mx-1.5 text-white/40">|</span> Paraguay</p>
        <h1 className="rise mt-4 max-w-[15ch] text-[2.5rem] font-extrabold leading-[1.04] tracking-[-0.035em] sm:text-5xl md:text-[3.7rem]" style={{ animationDelay: "80ms" }}>
          Construimos oportunidades. Impulsamos empresas.
        </h1>
        <p className="rise mt-5 max-w-[34ch] text-lg leading-relaxed text-white/80 md:text-xl" style={{ animationDelay: "160ms" }}>
          Soluciones empresariales que transforman ideas en resultados.
        </p>
        <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "240ms" }}>
          <a href="#soluciones" className="btn btn-light min-h-[52px] px-6">
            Conocé nuestras soluciones <ArrowRight className="arrow size-4" />
          </a>
          <PresentationButton className="btn btn-ghost min-h-[52px] px-6" />
        </div>
      </div>
      <p className="sr-only">Imagen de arquitectura corporativa con fines ilustrativos.</p>
    </section>
  );
}
