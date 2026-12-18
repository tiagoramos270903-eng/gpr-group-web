import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { UnitLogo } from "@/components/ui/Logo";
import { QuoteButton } from "@/components/quote/QuoteProvider";

/** Portada de las páginas internas de cada unidad. `visual` reemplaza la foto (p. ej. dispositivos). */
export function UnitHero({
  unit, title, text, image, imageAlt, secondary, tint, visual,
}: {
  unit: "servi-plus" | "webnex"; title: string; text: string; image?: string; imageAlt?: string;
  secondary: { href: string; label: string }; tint: string; visual?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-[var(--nav-h)] text-white">
      <div className="absolute inset-0 -z-10" style={{ background: tint }} />
      <div className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-24">
        <div className="lg:col-span-6">
          <p className="kicker rise text-white/50">Una unidad de GPR Group</p>
          <div className="rise mt-5"><UnitLogo unit={unit} tone="light" className="text-[1.6rem] md:text-[2rem]" /></div>
          <h1 className="display rise mt-5 max-w-[18ch] text-[2rem] sm:text-[2.5rem] lg:text-[3rem]" style={{ animationDelay: "80ms" }}>
            {title}
          </h1>
          <p className="lead rise mt-5 max-w-[46ch] text-white/70" style={{ animationDelay: "160ms" }}>{text}</p>
          <div className="rise mt-8 flex flex-col gap-3 min-[460px]:flex-row" style={{ animationDelay: "240ms" }}>
            <QuoteButton preset={unit} className="btn btn-light">
              Solicitar presupuesto <ArrowRight className="arrow size-4" />
            </QuoteButton>
            <a href={secondary.href} className="btn btn-ghost">{secondary.label}</a>
          </div>
        </div>
        <div className="rise lg:col-span-6" style={{ animationDelay: "200ms" }}>
          {visual ?? (
            <div className="relative aspect-[16/11] overflow-hidden lg:aspect-[5/4]">
              <Image src={image!} alt={imageAlt ?? ""} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="settle object-cover" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
