import Image from "next/image";
import { values } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="nosotros" className="bg-paper py-16 md:py-24">
      <div className="wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-[4/5]">
          <Image src="/images/nosotros.webp" alt="Oficina moderna con ventanales y mesa de reuniones" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
          <p className="absolute bottom-4 left-4 text-xs font-medium text-white/80">Imagen ilustrativa</p>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow text-mute">Nosotros</p>
            <h2 className="mt-3 max-w-[20ch] text-[2rem] font-extrabold leading-tight tracking-[-0.03em] text-ink md:text-[2.5rem]">
              Un grupo paraguayo que trabaja para que las empresas funcionen mejor.
            </h2>
            <p className="mt-4 max-w-[58ch] text-[1.02rem] leading-relaxed text-[#45484e]">
              GPR Group reúne distintas unidades de negocio bajo una misma forma de trabajar: escuchar qué necesita cada
              cliente, proponer algo concreto y cumplir lo acordado. Nuestras dos unidades principales son Servi Plus, para
              mantenimiento y servicios integrales, y Webnex, para páginas web y soluciones digitales.
            </p>
          </Reveal>

          <ul className="mt-9 grid grid-cols-2 gap-x-5 gap-y-5 sm:gap-x-8 sm:gap-y-6">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={(i % 2) * 80} className="border-t border-black/10 pt-4">
                <p className="font-extrabold text-ink">{v.title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-mute sm:text-sm">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
