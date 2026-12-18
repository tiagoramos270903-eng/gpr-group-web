import { ClipboardList, LayoutTemplate, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";
import { QuoteButton } from "@/components/quote/QuoteProvider";

const steps = [
  { n: "01", title: "Completá tu solicitud", text: "Contanos qué necesita tu empresa.", Icon: ClipboardList },
  { n: "02", title: "Armamos tu propuesta", text: "Diseñamos una solución y un presupuesto a medida.", Icon: LayoutTemplate },
  { n: "03", title: "Recibila por WhatsApp", text: "Te enviamos todos los detalles para evaluar y avanzar.", Icon: WhatsappIcon },
];

export function HowItWorks({ top = false }: { top?: boolean }) {
  return (
    <section className={`bg-paper ${top ? "pt-16 md:pt-24" : ""} pb-16 md:pb-24`} aria-labelledby="como-funciona">
      <div className="wrap">
        <Reveal className="rounded-2xl border border-black/[0.06] bg-white p-6 md:p-8 lg:grid lg:grid-cols-[250px_1fr] lg:items-center lg:gap-10">
          <div className="lg:border-r lg:border-black/[0.08] lg:pr-8">
            <h2 id="como-funciona" className="text-2xl font-extrabold tracking-[-0.02em] text-ink">¿Cómo funciona?</h2>
            <p className="mt-1.5 text-[0.95rem] text-mute">Te ayudamos a transformar tu idea en una solución real.</p>
          </div>
          <ol className="mt-7 grid gap-6 md:grid-cols-3 md:gap-4 lg:mt-0">
            {steps.map(({ n, title, text, Icon }, i) => (
              <li key={n} className="relative flex items-start gap-4 md:pr-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-sm font-extrabold text-white">{n}</span>
                <div className="min-w-0">
                  <p className="flex items-center gap-2 font-bold text-ink">
                    <Icon className="size-[18px] shrink-0 text-mute" strokeWidth={1.6} /> {title}
                  </p>
                  <p className="mt-1 text-sm leading-snug text-mute">{text}</p>
                </div>
                {i < steps.length - 1 && <ChevronRight className="absolute right-0 top-3 hidden size-5 text-black/25 md:block" />}
              </li>
            ))}
          </ol>
        </Reveal>
        <div className="mt-6 flex justify-center">
          <QuoteButton className="btn btn-dark px-6">
            <WhatsappIcon className="size-5" /> Empezar mi solicitud
          </QuoteButton>
        </div>
      </div>
    </section>
  );
}
