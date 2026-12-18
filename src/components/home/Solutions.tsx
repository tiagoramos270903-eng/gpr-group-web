import Image from "next/image";
import Link from "@/components/ui/AppLink";
import { ArrowRight, Circle } from "lucide-react";
import { units } from "@/config/site";
import { UnitLogo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { serviceIcon } from "@/components/ui/icons";

export function Solutions() {
  return (
    <section id="soluciones" className="bg-paper py-16 md:py-24">
      <div className="wrap">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-[2rem] font-extrabold leading-tight tracking-[-0.03em] text-ink md:text-[2.6rem]">Soluciones para tu empresa</h2>
          <p className="mt-3 text-[1.02rem] leading-relaxed text-mute md:text-lg">
            Dos unidades de negocio, un mismo compromiso: potenciar el crecimiento de tu organización.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-2 lg:gap-6">
          {units.map((u, i) => (
            <Reveal key={u.id} delay={i * 120} as="article" className="group overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(12,13,15,0.04),0_12px_40px_-20px_rgba(12,13,15,0.25)] sm:grid sm:grid-cols-[0.95fr_1.05fr]">
              <div className="relative aspect-[16/9] overflow-hidden sm:aspect-auto sm:min-h-[340px]">
                <Image src={u.image} alt={u.imageAlt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.04]" />
              </div>
              <div className="flex flex-col p-6 md:p-7">
                <UnitLogo unit={u.id} className="text-[1.75rem]" />
                <p className="mt-3 text-[0.95rem] leading-snug text-[#3b3e44]">{u.summary}</p>
                <ul className="mt-4 space-y-2.5 sm:mb-7">
                  {u.services.map((s) => {
                    const Icon = serviceIcon[s] ?? Circle;
                    return (
                      <li key={s} className="flex items-center gap-3 text-[0.92rem] font-medium text-ink">
                        <Icon className="size-[18px] shrink-0" strokeWidth={1.6} style={{ color: u.accent }} />
                        {s}
                      </li>
                    );
                  })}
                </ul>
                <Link href={u.href} className="btn btn-dark mt-7 self-start px-5 sm:mt-auto">
                  Conocer {u.name} <ArrowRight className="arrow size-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
