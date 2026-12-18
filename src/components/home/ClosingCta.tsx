import { ArrowRight } from "lucide-react";
import { QuoteButton } from "@/components/quote/QuoteProvider";
import { Reveal } from "@/components/ui/Reveal";

/** Cierre de las páginas internas: una línea y un botón. */
export function ClosingCta({
  id = "contacto",
  title = "Hablemos de tu empresa.",
  text = "Completá la solicitud y recibí la propuesta por WhatsApp.",
  preset,
}: { id?: string; title?: string; text?: string; preset?: "servi-plus" | "webnex" }) {
  return (
    <section id={id} className="border-t border-white/10 bg-ink text-white">
      <Reveal className="wrap flex flex-col gap-7 py-16 md:flex-row md:items-end md:justify-between md:py-24">
        <div>
          <p className="kicker text-silver">Contacto</p>
          <h2 className="h2 mt-4 max-w-[20ch]">{title}</h2>
          <p className="lead mt-3 max-w-[46ch] text-white/65">{text}</p>
        </div>
        <QuoteButton preset={preset} className="btn btn-light shrink-0 self-start md:self-auto">
          Solicitar presupuesto <ArrowRight className="arrow size-4" />
        </QuoteButton>
      </Reveal>
    </section>
  );
}
