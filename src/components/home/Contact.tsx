import { site } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { QuoteForm } from "@/components/quote/QuoteForm";

const notes = [
  "Respondemos por WhatsApp, en el mismo chat.",
  "El presupuesto se arma según tu caso: no hay paquetes cerrados.",
  "Pedir una propuesta no te compromete a contratar.",
];

export function Contact() {
  return (
    <section id="contacto" className="bg-ink py-16 text-white md:py-28" aria-labelledby="contacto-titulo">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="min-w-0 lg:col-span-5 lg:pt-2">
          <p className="kicker text-silver">Contacto</p>
          <h2 id="contacto-titulo" className="h2 mt-4 max-w-[16ch]">Solicitá tu presupuesto.</h2>
          <p className="lead mt-5 max-w-[42ch] text-white/65">
            Elegí qué necesitás, dejá tu nombre y se abre WhatsApp con el mensaje listo.
          </p>
          <ul className="mt-8 border-t border-white/10">
            {notes.map((n) => (
              <li key={n} className="border-b border-white/10 py-3.5 text-[0.95rem] text-white/75">{n}</li>
            ))}
          </ul>
          {site.email && (
            <p className="mt-6 text-sm text-white/55">
              También podés escribirnos a{" "}
              <a className="font-semibold text-white underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          )}
        </Reveal>

        <Reveal delay={100} className="min-w-0 lg:col-span-7">
          <div className="-mx-[var(--gutter)] bg-white text-ink sm:mx-0 sm:rounded-[6px]">
            <QuoteForm variant="inline" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
