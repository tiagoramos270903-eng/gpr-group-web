import Link from "@/components/ui/AppLink";
import { nav, site, units } from "@/config/site";
import { GprLogo } from "@/components/ui/Logo";
import { QuoteButton } from "@/components/quote/QuoteProvider";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-20">
        <div className="col-span-2 md:col-span-1">
          <GprLogo className="text-[1.4rem]" />
          <p className="mt-5 max-w-[30ch] text-sm leading-relaxed text-white/50">
            Grupo empresarial paraguayo. {site.tagline}
          </p>
        </div>

        <FooterCol title="Navegación">
          {nav.map((n) => <FooterLink key={n.href} href={n.href}>{n.label}</FooterLink>)}
        </FooterCol>

        <FooterCol title="Unidades">
          {units.map((u) => <FooterLink key={u.id} href={u.href}>{u.name}</FooterLink>)}
        </FooterCol>

        <FooterCol title="Contacto">
          <li>
            <QuoteButton className="inline-flex min-h-10 items-center text-sm text-white/65 transition-colors hover:text-white">
              Solicitar presupuesto
            </QuoteButton>
          </li>
          {site.email && <FooterLink href={`mailto:${site.email}`}>{site.email}</FooterLink>}
          {site.social.map((s) => (
            <FooterLink key={s.id} href={s.url} external>{s.label}</FooterLink>
          ))}
        </FooterCol>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-1 py-5 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} GPR Group · {site.country}</p>
          <Link href="/privacidad" className="inline-flex min-h-10 items-center hover:text-white">Política de privacidad</Link>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow text-white/35">{title}</p>
      <ul className="mt-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  const cls = "inline-flex min-h-10 items-center text-sm text-white/65 transition-colors hover:text-white";
  return (
    <li>
      {external
        ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>
        : <Link href={href} className={cls}>{children}</Link>}
    </li>
  );
}
