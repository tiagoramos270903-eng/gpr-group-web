import { ecosystem, type EcoBrand } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";

/** Otras marcas del grupo, en monocromo y en segundo plano. */
export function Ecosystem() {
  if (!ecosystem.length) return null;
  return (
    <Reveal className="wrap mt-16 md:mt-24">
      <div className="border-t border-line pt-6 lg:grid lg:grid-cols-[220px_1fr] lg:items-center lg:gap-10">
        <p className="eyebrow text-mute">Otras marcas del grupo</p>
        <ul className="snap-row -mx-[var(--gutter)] mt-4 flex gap-8 overflow-x-auto px-[var(--gutter)] pb-1 [scroll-padding-inline:var(--gutter)] lg:mx-0 lg:mt-0 lg:justify-between lg:overflow-visible lg:px-0" aria-label="Otras marcas del grupo">
          {ecosystem.map((b) => (
            <li key={b.id} className="flex shrink-0 flex-col items-start justify-center gap-1.5 opacity-70 transition-opacity hover:opacity-100">
              <Wordmark brand={b} />
              {b.status !== "por-confirmar" && (
                <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.1em] text-mute">
                  {b.status === "operativa" ? "Operativa" : "En desarrollo"}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

/** Logotipo provisorio en texto. PENDIENTE: reemplazar por los logos oficiales. */
function Wordmark({ brand }: { brand: EcoBrand }) {
  const base = "text-[#3a3d43] leading-none select-none whitespace-nowrap";
  switch (brand.style) {
    case "spaced":
      return <span className={`${base} text-[11px] font-semibold uppercase tracking-[0.3em]`}>{brand.name}</span>;
    case "italic":
      return <span className={`${base} text-[15px] font-extrabold uppercase italic tracking-[-0.03em]`}>{brand.name}</span>;
    case "stack":
      return <span className={`${base} text-[14px] font-extrabold uppercase tracking-[-0.01em]`}>{brand.name}</span>;
    default:
      return <span className={`${base} text-[15px] font-extrabold uppercase tracking-[0.02em]`}>{brand.name}</span>;
  }
}
