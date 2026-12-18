import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { serviPlus } from "@/config/site";
import { UnitHero } from "@/components/ui/UnitHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ClosingCta } from "@/components/home/ClosingCta";
import { QuoteButton } from "@/components/quote/QuoteProvider";

export const metadata: Metadata = {
  title: "Servi Plus · Mantenimiento de instalaciones",
  description: "Limpieza integral, jardinería y áreas verdes, mantenimiento de piscinas, fumigación y control de plagas para empresas y hogares en Asunción y Ciudad del Este.",
  alternates: { canonical: "/servi-plus" },
  openGraph: { url: "/servi-plus", title: "Servi Plus · Mantenimiento de instalaciones | GPR Group" },
};

const GREEN = "var(--color-servi)";

const planSteps = [
  { title: "Relevamos el lugar", text: "Vemos el espacio, cómo se usa y qué tareas hacen falta." },
  { title: "Armamos el plan", text: "Servicios, días y frecuencia según tu operación y tu presupuesto." },
  { title: "Coordinamos y ajustamos", text: "Un contacto para cambios, consultas y servicios extra." },
];

export default function ServiPlusPage() {
  return (
    <>
      <UnitHero
        unit="servi-plus"
        title="Mantenimiento de instalaciones para empresas y hogares."
        text="Limpieza, jardinería, piscinas y fumigación con un solo proveedor. Vos te ocupás de tu negocio; nosotros, de que el lugar esté en orden."
        image="/images/empresas.webp"
        imageAlt="Oficina corporativa amplia y ordenada, con luz natural"
        secondary={{ href: "#servicios", label: "Ver servicios" }}
        tint="radial-gradient(70% 60% at 90% 20%, rgba(47,138,76,0.18), transparent 65%), #101113"
      />

      {/* Servicios */}
      <section id="servicios" className="bg-white py-16 md:py-28">
        <div className="wrap">
          <SectionHead eyebrow="Servicios" accent={GREEN} title="Lo que hacemos" text="Podés contratar un servicio puntual o combinar varios en un plan de mantenimiento." />
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {serviPlus.services.map((s, i) => (
              <Reveal as="article" key={s.id} delay={(i % 3) * 80}>
                <div className="relative aspect-[4/3] overflow-hidden bg-paper">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <h3 className="mt-5 flex items-center gap-3 text-[1.1rem] font-bold tracking-[-0.015em] text-ink">
                  <span className="h-4 w-[3px]" style={{ background: GREEN }} />{s.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-mute">{s.text}</p>
              </Reveal>
            ))}
            <Reveal delay={160} className="flex flex-col justify-between border-t-2 border-ink pt-6">
              <div>
                <p className="text-[1.1rem] font-bold tracking-[-0.015em] text-ink">¿Necesitás algo que no está en la lista?</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-mute">Contanos qué tarea tenés pendiente y te decimos si podemos hacerla.</p>
              </div>
              <QuoteButton preset="servi-plus" className="text-link mt-4 self-start text-sm text-ink">
                Consultar <ArrowRight className="size-4" />
              </QuoteButton>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Empresas y hogares */}
      <section className="bg-paper py-16 md:py-28">
        <div className="wrap">
          <SectionHead eyebrow="Para quién" accent={GREEN} title="Empresas, instituciones y hogares" />
          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-8">
            {serviPlus.audiences.map((a, i) => (
              <Reveal as="article" key={a.id} delay={i * 100}>
                <div className="relative aspect-[16/10] overflow-hidden bg-white">
                  <Image src={a.image} alt={a.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <h3 className="mt-6 text-[1.35rem] font-bold tracking-[-0.02em] text-ink">{a.title}</h3>
                <p className="mt-2 max-w-[52ch] leading-relaxed text-mute">{a.text}</p>
                <ul className="mt-5 border-t border-black/10">
                  {a.points.map((p) => (
                    <li key={p} className="flex min-h-[48px] items-center gap-3 border-b border-black/10 text-[0.95rem] font-medium text-ink">
                      <span className="size-1.5 rounded-full" style={{ background: GREEN }} />{p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Planes */}
      <section className="bg-ink py-16 text-white md:py-28" aria-labelledby="planes">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="kicker text-white/50" style={{ ["--kicker-line" as string]: GREEN }}>Planes de mantenimiento</p>
            <h2 id="planes" className="h2 mt-4">Un plan hecho para tu espacio, no un paquete cerrado.</h2>
            <p className="lead mt-5 max-w-[46ch] text-white/65">
              Cada lugar es distinto. El plan se arma después de conocer el espacio: qué servicios, cada cuánto y en qué horarios.
              El precio se define en la propuesta.
            </p>
            <QuoteButton preset="servi-plus" className="btn btn-light mt-8">Pedir mi plan <ArrowRight className="arrow size-4" /></QuoteButton>
          </Reveal>
          <div className="lg:col-span-7">
            <ol className="border-t border-white/10">
              {planSteps.map(({ title, text }, i) => (
                <Reveal as="li" key={title} delay={i * 80} className="grid grid-cols-[40px_1fr] gap-2 border-b border-white/10 py-6">
                  <span className="text-sm font-semibold tabular-nums text-white/40">0{i + 1}</span>
                  <div>
                    <p className="font-bold">{title}</p>
                    <p className="mt-1 text-[0.95rem] leading-relaxed text-white/60">{text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <p className="mt-5 text-sm text-white/55">
              <span className="font-semibold text-white/80">Frecuencias:</span> puntual · semanal · quincenal · mensual
            </p>
          </div>
        </div>
      </section>

      {/* Cobertura */}
      <section className="bg-white py-16 md:py-24" aria-labelledby="cobertura">
        <Reveal className="wrap grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="kicker text-mute" style={{ ["--kicker-line" as string]: GREEN }}>Cobertura</p>
            <h2 id="cobertura" className="h2 mt-4 text-ink">Dónde trabajamos</h2>
            <p className="mt-3 max-w-[52ch] leading-relaxed text-mute">Si estás en otra ciudad, consultanos igual: lo vemos según el servicio y la frecuencia.</p>
          </div>
          <ul className="flex flex-col border-t border-line sm:flex-row sm:border-t-0">
            {serviPlus.coverage.map((c) => (
              <li key={c} className="flex min-h-[56px] items-center gap-3 border-b border-line text-lg font-bold text-ink sm:border-b-0 sm:border-l sm:px-8 sm:first:border-l-0 sm:first:pl-0">
                <MapPin className="size-5" strokeWidth={1.6} style={{ color: GREEN }} /> {c}
              </li>
            ))}
          </ul>
        </Reveal>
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
