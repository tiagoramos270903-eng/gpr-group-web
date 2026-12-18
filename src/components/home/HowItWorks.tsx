import { Reveal } from "@/components/ui/Reveal";
import { QuoteButton } from "@/components/quote/QuoteProvider";
import { ArrowRight } from "lucide-react";

const steps = [
  { title: "Contanos qué necesitás", text: "Completá el formulario con el servicio, tu empresa y lo que buscás. Lleva un par de minutos." },
  { title: "Preparamos tu propuesta", text: "Revisamos el pedido y, si hace falta, coordinamos una visita o una llamada para ajustar detalles." },
  { title: "Recibí tu presupuesto por WhatsApp", text: "Te enviamos el detalle por el mismo chat para que lo evalúes y decidas con tranquilidad." },
];

export function HowItWorks({ dark = false }: { dark?: boolean }) {
  const muted = dark ? "text-white/60" : "text-mute";
  return (
    <section className={`${dark ? "bg-ink text-white" : "bg-paper text-ink"} py-16 md:py-28`} aria-labelledby="como-trabajamos">
      <div className="wrap">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`kicker ${muted}`}>Cómo trabajamos</p>
            <h2 id="como-trabajamos" className="h2 mt-4 max-w-[20ch]">Tres pasos, sin vueltas.</h2>
          </div>
          <QuoteButton className={`text-link self-start text-sm md:self-auto ${dark ? "text-white" : "text-ink"}`}>
            Empezar mi solicitud <ArrowRight className="size-4" />
          </QuoteButton>
        </Reveal>

        <Reveal as="ol" className="relative mt-10 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-10">
          {/* Línea que une los pasos: vertical en celular, horizontal en computadora */}
          <span aria-hidden="true" className={`absolute bottom-6 left-[11px] top-3 w-px md:hidden ${dark ? "bg-white/15" : "bg-black/15"}`} />
          <span aria-hidden="true" className={`grow-line absolute left-0 right-0 top-[11px] hidden h-px md:block ${dark ? "bg-white/20" : "bg-black/15"}`} />
          {steps.map((s, i) => (
            <li key={s.title} className="relative pl-10 md:pl-0">
              <span className={`absolute left-0 top-0 grid size-[23px] place-items-center rounded-full border text-[11px] font-bold tabular-nums md:relative ${dark ? "border-white/40 bg-ink text-white" : "border-ink bg-paper text-ink"}`}>
                {i + 1}
              </span>
              <h3 className="text-[1.1rem] font-bold tracking-[-0.015em] md:mt-7 md:text-[1.2rem]">{s.title}</h3>
              <p className={`mt-2 max-w-[34ch] text-[0.95rem] leading-relaxed ${muted}`}>{s.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
