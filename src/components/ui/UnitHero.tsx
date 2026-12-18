import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { UnitLogo } from "@/components/ui/Logo";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";
import { QuoteButton } from "@/components/quote/QuoteProvider";

/** Portada de las páginas internas de cada unidad. */
export function UnitHero({
  unit, title, text, image, imageAlt, secondary, tint,
}: {
  unit: "servi-plus" | "webnex"; title: string; text: string; image: string; imageAlt: string;
  secondary: { href: string; label: string }; tint: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-[var(--nav-h)] text-white">
      <div className="absolute inset-0 -z-10" style={{ background: tint }} />
      <div className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-20">
        <div>
          <p className="eyebrow rise text-white/55">Una unidad de GPR Group</p>
          <UnitLogo unit={unit} tone="light" className="rise mt-4 text-[2rem] md:text-[2.4rem]" />
          <h1 className="rise mt-5 max-w-[18ch] text-[2.2rem] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-[2.6rem] md:text-[3.1rem]" style={{ animationDelay: "80ms" }}>
            {title}
          </h1>
          <p className="rise mt-5 max-w-[46ch] text-[1.05rem] leading-relaxed text-white/75 md:text-lg" style={{ animationDelay: "160ms" }}>{text}</p>
          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "240ms" }}>
            <QuoteButton preset={unit} className="btn btn-light min-h-[52px] px-6">
              <WhatsappIcon className="size-5" /> Pedir presupuesto <ArrowRight className="arrow size-4" />
            </QuoteButton>
            <a href={secondary.href} className="btn btn-ghost min-h-[52px] px-6">{secondary.label}</a>
          </div>
        </div>
        <div className="rise relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/10 lg:aspect-[5/4]" style={{ animationDelay: "200ms" }}>
          <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="settle object-cover" />
        </div>
      </div>
    </section>
  );
}
