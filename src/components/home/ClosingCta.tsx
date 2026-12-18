import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { site } from "@/config/site";
import { Slashes } from "@/components/ui/Logo";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";
import { QuoteButton } from "@/components/quote/QuoteProvider";
import { Reveal } from "@/components/ui/Reveal";

export function ClosingCta({
  id = "contacto",
  title = "Hablemos de tu empresa.",
  text = "Solicitá tu propuesta comercial y recibila directamente por WhatsApp.",
  preset,
}: { id?: string; title?: string; text?: string; preset?: "servi-plus" | "webnex" }) {
  return (
    <section id={id} className="relative isolate overflow-hidden bg-ink text-white">
      <Image src="/images/cierre.webp" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25 grayscale" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/60" />
      <div className="wrap py-16 md:py-20">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-5">
            <Slashes gradient className="mt-1 hidden h-12 w-auto shrink-0 sm:block" />
            <div>
              <h2 className="text-[2rem] font-extrabold leading-tight tracking-[-0.03em] md:text-[2.4rem]">{title}</h2>
              <p className="mt-2 max-w-[48ch] text-[1.02rem] leading-relaxed text-white/70">{text}</p>
              {site.email && (
                <p className="mt-3 text-sm text-white/60">
                  También podés escribirnos a <a className="font-semibold text-white underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a>
                </p>
              )}
            </div>
          </div>
          <QuoteButton preset={preset} className="btn btn-light min-h-[54px] w-full shrink-0 gap-2 whitespace-nowrap px-4 text-[0.92rem] sm:w-auto sm:px-6 sm:text-[0.98rem]">
            <WhatsappIcon className="size-5" /> Solicitar presupuesto por WhatsApp <ArrowRight className="arrow size-4" />
          </QuoteButton>
        </Reveal>
      </div>
    </section>
  );
}
