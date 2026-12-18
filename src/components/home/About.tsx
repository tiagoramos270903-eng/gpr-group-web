import Image from "next/image";
import { values } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { PresentationButton } from "./PresentationButton";
import { Ecosystem } from "./Ecosystem";

export function About() {
  return (
    <section id="nosotros" className="bg-white py-16 md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[16/11] overflow-hidden bg-paper lg:aspect-[4/5]">
            <Image src="/images/nosotros.webp" alt="Pasillo de oficina con paredes de vidrio" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-4">
          <Reveal>
            <p className="kicker text-mute">Sobre GPR Group</p>
            <h2 className="h2 mt-4 max-w-[20ch] text-ink">Un grupo paraguayo que trabaja para que las empresas funcionen mejor.</h2>
            <p className="mt-5 max-w-[60ch] text-[1.02rem] leading-relaxed text-[#45484e]">
              GPR Group reúne unidades de negocio bajo una misma forma de trabajar: escuchar qué necesita cada cliente,
              proponer algo concreto y cumplir lo acordado. Hoy operamos con Servi Plus, para el mantenimiento de
              instalaciones, y Webnex, para páginas web y soluciones digitales.
            </p>
            <PresentationButton className="text-link mt-4 text-sm text-ink" />
          </Reveal>

          <ul className="mt-9 grid grid-cols-2 gap-x-5 sm:gap-x-8">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={(i % 2) * 70} className="border-t border-line py-4">
                <p className="font-bold text-ink">{v.title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-mute sm:text-sm">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <Ecosystem />
    </section>
  );
}
