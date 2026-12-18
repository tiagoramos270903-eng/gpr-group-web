import Image from "next/image";
import Link from "@/components/ui/AppLink";
import { ArrowRight, Circle } from "lucide-react";
import { units } from "@/config/site";
import { UnitLogo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { Laptop, Phone } from "@/components/ui/Devices";
import { serviceIcon } from "@/components/ui/icons";
import { QuoteButton } from "@/components/quote/QuoteProvider";

const [servi, web] = units;

function ServiceList({ items, accent, dark }: { items: string[]; accent: string; dark?: boolean }) {
  return (
    <ul className={`mt-7 border-t ${dark ? "border-white/10" : "border-line"}`}>
      {items.map((s) => {
        const Icon = serviceIcon[s] ?? Circle;
        return (
          <li key={s} className={`flex min-h-[52px] items-center gap-3.5 border-b text-[0.95rem] font-medium ${dark ? "border-white/10 text-white" : "border-line text-ink"}`}>
            <Icon className="size-[18px] shrink-0" strokeWidth={1.6} style={{ color: accent }} />
            {s}
          </li>
        );
      })}
    </ul>
  );
}

export function Solutions() {
  return (
    <section id="soluciones" className="bg-white">
      <div className="wrap pb-12 pt-16 md:pb-16 md:pt-28">
        <Reveal className="grid gap-4 md:grid-cols-[1fr_1fr] md:items-end md:gap-12">
          <div>
            <p className="kicker text-mute">Nuestras soluciones</p>
            <h2 className="h2 mt-4 max-w-[18ch] text-ink">Dos unidades especializadas, un solo interlocutor.</h2>
          </div>
          <p className="lead max-w-[46ch] text-mute md:justify-self-end">
            Servi Plus se ocupa de que tus instalaciones funcionen. Webnex, de que tu empresa se vea y trabaje bien en internet.
          </p>
        </Reveal>
      </div>

      {/* 01 · Servi Plus */}
      <article className="wrap grid gap-9 pb-16 md:pb-28 lg:grid-cols-12 lg:items-center lg:gap-12" aria-labelledby="sol-servi">
        <Reveal className="grid grid-cols-2 gap-2 sm:gap-3 lg:col-span-7">
          <div className="relative col-span-2 aspect-[16/10] overflow-hidden bg-paper">
            <Image src={servi.image} alt={servi.imageAlt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-paper">
            <Image src="/images/jardineria.webp" alt="Jardín corporativo con césped recién cortado" fill sizes="(min-width: 1024px) 27vw, 50vw" className="object-cover" />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-paper">
            <Image src="/images/piscinas.webp" alt="Piscina moderna con agua limpia" fill sizes="(min-width: 1024px) 27vw, 50vw" className="object-cover" />
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-5">
          <p className="flex items-center gap-3 text-sm font-semibold text-mute">
            <span className="tabular-nums text-ink">01</span>
            <span className="h-px w-8 bg-line" />
            Mantenimiento de instalaciones
          </p>
          <h3 id="sol-servi" className="mt-5">
            <UnitLogo unit="servi-plus" className="text-[1.7rem] md:text-[2rem]" />
          </h3>
          <p className="mt-4 max-w-[44ch] text-[1.02rem] leading-relaxed text-[#45484e]">{servi.summary}</p>
          <ServiceList items={servi.services} accent={servi.accent} />
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href={servi.href} className="btn btn-dark">
              Conocer Servi Plus <ArrowRight className="arrow size-4" />
            </Link>
            <QuoteButton preset="servi-plus" className="text-link text-sm text-ink">Pedir presupuesto</QuoteButton>
          </div>
        </Reveal>
      </article>

      {/* 02 · Webnex */}
      <article className="relative isolate overflow-hidden bg-ink text-white" aria-labelledby="sol-web">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_80%_40%,rgba(123,108,246,0.16),transparent_70%)]" />
        <div className="wrap grid gap-12 py-16 md:py-28 lg:grid-cols-12 lg:items-center lg:gap-12">
          <Reveal className="lg:order-2 lg:col-span-7">
            <figure>
              <div className="relative pb-[9%] pr-[12%] sm:pr-[14%]">
                <Laptop src={web.image} alt="Sitio web de Webnex abierto en una laptop" sizes="(min-width: 1024px) 50vw, 90vw" />
                <div className="absolute bottom-0 right-0 w-[26%] min-w-[96px] max-w-[190px]">
                  <Phone src="/images/webnex-phone.webp" alt="Demo de página web para una empresa de limpieza, vista en celular" sizes="190px" />
                </div>
              </div>
              <figcaption className="mt-5 text-xs leading-relaxed text-white/45">
                Laptop: sitio de Webnex. Celular: demo de diseño para el rubro limpieza (marca ficticia).
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={100} className="lg:order-1 lg:col-span-5">
            <p className="flex items-center gap-3 text-sm font-semibold text-white/55">
              <span className="tabular-nums text-white">02</span>
              <span className="h-px w-8 bg-white/20" />
              Desarrollo web y soluciones digitales
            </p>
            <h3 id="sol-web" className="mt-5">
              <UnitLogo unit="webnex" tone="light" className="text-[1.7rem] md:text-[2rem]" />
            </h3>
            <p className="mt-4 max-w-[44ch] text-[1.02rem] leading-relaxed text-white/70">{web.summary}</p>
            <ServiceList items={web.services} accent="var(--color-webnex-light)" dark />
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href={web.href} className="btn btn-light">
                Conocer Webnex <ArrowRight className="arrow size-4" />
              </Link>
              <QuoteButton preset="webnex" className="text-link text-sm text-white">Pedir presupuesto</QuoteButton>
            </div>
          </Reveal>
        </div>
      </article>
    </section>
  );
}
