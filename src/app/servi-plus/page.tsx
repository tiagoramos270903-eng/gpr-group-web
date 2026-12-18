import type { Metadata } from "next";
import Image from "next/image";
import { Check, MapPin, ClipboardCheck, CalendarRange, UserCheck } from "lucide-react";
import { serviPlus } from "@/config/site";
import { UnitHero } from "@/components/ui/UnitHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ClosingCta } from "@/components/home/ClosingCta";
import { QuoteButton } from "@/components/quote/QuoteProvider";

export const metadata: Metadata = {
  title: "Servi Plus · Mantenimiento y servicios integrales",
  description: "Limpieza integral, jardinería, mantenimiento de piscinas, fumigación y servicios generales para empresas y hogares en Asunción y Ciudad del Este.",
  alternates: { canonical: "/servi-plus" },
  openGraph: { url: "/servi-plus", title: "Servi Plus · Mantenimiento y servicios integrales | GPR Group" },
};

const GREEN = "var(--color-servi)";

const planSteps = [
  { Icon: ClipboardCheck, title: "Relevamos el lugar", text: "Vemos el espacio, cómo se usa y qué tareas hacen falta." },
  { Icon: CalendarRange, title: "Armamos el plan", text: "Servicios, días y frecuencia según tu operación y tu presupuesto." },
  { Icon: UserCheck, title: "Coordinamos y ajustamos", text: "Un contacto para cambios, consultas y servicios extra." },
];

export default function ServiPlusPage() {
  return (
    <>
      <UnitHero
        unit="servi-plus"
        title="Mantenimiento y servicios integrales para empresas y hogares."
        text="Limpieza, jardinería, piscinas, fumigación y servicios generales. Un solo proveedor para mantener tu espacio en orden."
        image="/images/jardineria.webp"
        imageAlt="Césped recién cortado frente a un edificio corporativo"
        secondary={{ href: "#servicios", label: "Ver servicios" }}
        tint="radial-gradient(80% 70% at 85% 30%, rgba(47,143,78,0.22), transparent 60%), linear-gradient(160deg, #0f1a13 0%, #0c0d0f 55%)"
      />

      {/* Servicios */}
      <section id="servicios" className="bg-paper py-16 md:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Servicios" accent={GREEN} title="Lo que hacemos" text="Podés contratar un servicio puntual o combinar varios en un plan de mantenimiento." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {serviPlus.services.map((s, i) => (
              <Reveal as="article" key={s.id} delay={(i % 3) * 90} className="group overflow-hidden rounded-2xl bg-white shadow-[0_10px_36px_-22px_rgba(12,13,15,0.35)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.04]" />
                </div>
                <div className="p-5 md:p-6">
                  <h3 className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-ink">
                    <span className="h-4 w-1 rounded-full" style={{ background: GREEN }} />{s.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-mute">{s.text}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={180} className="flex flex-col justify-between rounded-2xl bg-servi-dark p-6 text-white md:p-7">
              <div>
                <p className="text-lg font-extrabold tracking-tight">¿Necesitás algo que no está en la lista?</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-white/70">Contanos qué tarea tenés pendiente y te decimos si podemos hacerla.</p>
              </div>
              <QuoteButton preset="servi-plus" className="btn btn-light mt-6 self-start">Consultar</QuoteButton>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Empresas y hogares */}
      <section className="bg-white py-16 md:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Para quién" accent={GREEN} title="Empresas, instituciones y hogares" />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {serviPlus.audiences.map((a, i) => (
              <Reveal as="article" key={a.id} delay={i * 110} className="overflow-hidden rounded-2xl border border-black/[0.07] bg-paper">
                <div className="relative aspect-[16/9]">
                  <Image src={a.image} alt={a.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="text-xl font-extrabold tracking-tight text-ink md:text-2xl">{a.title}</h3>
                  <p className="mt-2 leading-relaxed text-mute">{a.text}</p>
                  <ul className="mt-5 space-y-2.5">
                    {a.points.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-[0.95rem] font-semibold text-ink">
                        <span className="grid size-5 place-items-center rounded-full text-white" style={{ background: GREEN }}><Check className="size-3" strokeWidth={3} /></span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Planes */}
      <section className="bg-ink py-16 text-white md:py-24" aria-labelledby="planes">
        <div className="wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <Reveal>
            <p className="eyebrow flex items-center gap-2 text-white/50"><span className="h-3 w-1 rounded-full" style={{ background: GREEN }} />Planes de mantenimiento</p>
            <h2 id="planes" className="mt-3 text-[1.9rem] font-extrabold leading-tight tracking-[-0.03em] md:text-[2.4rem]">Un plan hecho para tu espacio, no un paquete cerrado.</h2>
            <p className="mt-4 max-w-[48ch] leading-relaxed text-white/70">
              Cada lugar es distinto. Por eso el plan se arma después de conocer el espacio: qué servicios, cada cuánto y en qué horarios.
              El precio se define en la propuesta.
            </p>
            <QuoteButton preset="servi-plus" className="btn btn-light mt-7">Pedir mi plan</QuoteButton>
          </Reveal>
          <ol className="grid gap-4">
            {planSteps.map(({ Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 100} className="flex gap-4 rounded-2xl border border-white/10 bg-coal p-5 md:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.06]"><Icon className="size-5" strokeWidth={1.6} style={{ color: "#6fcf8f" }} /></span>
                <div>
                  <p className="text-xs font-bold text-white/40">Paso {i + 1}</p>
                  <p className="mt-0.5 font-bold">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/65">{text}</p>
                </div>
              </Reveal>
            ))}
            <Reveal as="li" delay={300} className="flex flex-wrap gap-2 pt-1 text-sm text-white/70">
              <span className="font-semibold text-white">Frecuencias:</span> puntual · semanal · quincenal · mensual
            </Reveal>
          </ol>
        </div>
      </section>

      {/* Cobertura */}
      <section className="bg-paper py-16 md:py-20" aria-labelledby="cobertura">
        <div className="wrap">
          <Reveal className="grid gap-8 rounded-2xl bg-white p-6 md:grid-cols-[1fr_auto] md:items-center md:p-10">
            <div>
              <p className="eyebrow flex items-center gap-2 text-mute"><span className="h-3 w-1 rounded-full" style={{ background: GREEN }} />Cobertura</p>
              <h2 id="cobertura" className="mt-3 text-[1.7rem] font-extrabold tracking-[-0.03em] text-ink md:text-[2.1rem]">Dónde trabajamos</h2>
              <p className="mt-2 max-w-[52ch] leading-relaxed text-mute">Si estás en otra ciudad, consultanos igual: lo vemos según el servicio y la frecuencia.</p>
            </div>
            <ul className="flex flex-col gap-3 sm:flex-row">
              {serviPlus.coverage.map((c) => (
                <li key={c} className="flex min-h-[64px] items-center gap-3 rounded-xl bg-paper px-5 text-lg font-extrabold text-ink">
                  <MapPin className="size-5" style={{ color: GREEN }} /> {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <HowItWorks />
      <ClosingCta
        id="contacto-servi"
        preset="servi-plus"
        title="Contanos qué lugar hay que mantener."
        text="Completá la solicitud en un par de minutos y recibí la propuesta por WhatsApp."
      />
    </>
  );
}
