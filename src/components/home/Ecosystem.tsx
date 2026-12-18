import { ecosystem, type EcoBrand } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";

/** Marcas del grupo en monocromo. Sección secundaria: no compite con Servi Plus y Webnex. */
export function Ecosystem() {
  return (
    <section className="border-t border-black/[0.06] bg-white py-12 md:py-14" aria-labelledby="ecosistema">
      <div className="wrap lg:grid lg:grid-cols-[300px_1fr] lg:items-center lg:gap-10">
        <Reveal>
          <h2 id="ecosistema" className="text-xl font-extrabold tracking-[-0.02em] text-ink md:text-2xl">Un grupo. Múltiples oportunidades.</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-mute">Conocé las marcas que forman parte de nuestro ecosistema empresarial.</p>
        </Reveal>
        <Reveal delay={100} className="-mx-[var(--gutter)] mt-6 lg:mx-0 lg:mt-0">
          <ul className="snap-row flex gap-3 overflow-x-auto px-[var(--gutter)] pb-1 lg:grid lg:grid-cols-7 lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0 lg:[&>li+li]:border-l lg:[&>li+li]:border-black/[0.08]" aria-label="Marcas del grupo">
            {ecosystem.map((b) => (
              <li key={b.id} className="flex h-[92px] w-[132px] shrink-0 flex-col items-center justify-center gap-2 rounded-xl border border-black/[0.07] bg-paper/60 px-2 lg:w-auto lg:rounded-none lg:border-0 lg:bg-transparent">
                <Wordmark brand={b} />
                {b.status !== "por-confirmar" && (
                  <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em] ${b.status === "operativa" ? "bg-ink text-white" : "bg-black/[0.06] text-mute"}`}>
                    {b.status === "operativa" ? "Operativa" : "En desarrollo"}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/** Logotipo provisorio en texto. PENDIENTE: reemplazar por los logos oficiales. */
function Wordmark({ brand }: { brand: EcoBrand }) {
  const base = "text-[#3a3d43] leading-none text-center select-none";
  const [a, ...rest] = brand.name.split(" ");
  switch (brand.style) {
    case "spaced":
      return (
        <span className={`${base} text-[11px] font-semibold uppercase tracking-[0.32em]`} aria-label={brand.name}>
          {a}<br /><span className="mt-1 inline-block">{rest.join(" ")}</span>
        </span>
      );
    case "stack":
      return (
        <span className={`${base} text-[15px] font-black uppercase tracking-[-0.01em]`} aria-label={brand.name}>
          {a}<br />{rest.join(" ")}
        </span>
      );
    case "italic":
      return <span className={`${base} text-[17px] font-black uppercase italic tracking-[-0.03em]`}>{brand.name}</span>;
    default:
      return <span className={`${base} text-[18px] font-extrabold uppercase tracking-[0.02em]`}>{brand.name}</span>;
  }
}
