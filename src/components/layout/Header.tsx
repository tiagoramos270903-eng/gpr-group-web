"use client";
import Link from "@/components/ui/AppLink";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { nav, units } from "@/config/site";
import { GprLogo, UnitLogo } from "@/components/ui/Logo";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";
import { QuoteButton } from "@/components/quote/QuoteProvider";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const isHome = pathname === "/" || pathname.endsWith("/index.html");
  const isActive = (href: string) => (href === "/" ? isHome : false);

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-50 bg-ink/95 backdrop-blur-md transition-shadow duration-300 ${scrolled ? "shadow-[0_1px_0_rgba(255,255,255,0.08)]" : ""}`}>
      <div className="wrap flex h-[var(--nav-h)] items-center justify-between gap-6">
        <Link href="/" className="flex min-h-11 items-center text-[1.45rem] md:text-[1.6rem]" aria-label="GPR Group, ir al inicio">
          <GprLogo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {nav.map((n) => (
            <Link
              key={n.href} href={n.href}
              className={`relative px-3.5 py-2 text-[0.92rem] font-medium transition-colors ${isActive(n.href) ? "text-white" : "text-white/70 hover:text-white"}`}
              aria-current={isActive(n.href) ? "page" : undefined}
            >
              {n.label}
              {isActive(n.href) && <span className="absolute inset-x-3.5 -bottom-0.5 h-[1.5px] bg-white" />}
            </Link>
          ))}
          <QuoteButton className="btn btn-light ml-4 min-h-[42px] px-4 text-[0.88rem]">
            <WhatsappIcon className="size-[18px]" /> Solicitar presupuesto <ArrowRight className="arrow size-4" />
          </QuoteButton>
        </nav>

        <button
          type="button" className="-mr-2 grid size-11 place-items-center text-white md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
    </header>

      {/* Fuera del <header>: su backdrop-filter atraparía un panel fijo dentro de la barra */}
      {open && (
        <div id="mobile-menu" className="fade-in fixed inset-x-0 bottom-0 top-[var(--nav-h)] z-50 overflow-y-auto bg-ink md:hidden">
          <nav className="wrap flex min-h-full flex-col pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4" aria-label="Menú móvil">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {nav.map((n, i) => (
                <li key={n.href} className="rise" style={{ animationDelay: `${i * 50}ms` }}>
                  <Link href={n.href} onClick={() => setOpen(false)} className="flex min-h-[60px] items-center justify-between text-[1.35rem] font-bold text-white">
                    {n.label} <ArrowRight className="size-5 text-white/40" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="eyebrow mt-8 text-white/45">Unidades de negocio</p>
            <div className="mt-3 grid gap-2.5">
              {units.map((u) => (
                <Link key={u.id} href={u.href} onClick={() => setOpen(false)} className="flex min-h-[64px] items-center justify-between rounded-xl bg-coal px-4">
                  <span>
                    <UnitLogo unit={u.id} tone="light" className="text-lg" />
                    <span className="mt-1 block text-[13px] text-white/55">{u.short}</span>
                  </span>
                  <ArrowRight className="size-5 text-white/60" />
                </Link>
              ))}
            </div>
            <div className="mt-auto pt-8">
              <QuoteButton className="btn btn-light w-full min-h-[54px]">
                <WhatsappIcon className="size-5" /> Solicitar presupuesto
              </QuoteButton>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
