"use client";
import Link from "@/components/ui/AppLink";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { nav, units } from "@/config/site";
import { GprLogo, UnitLogo } from "@/components/ui/Logo";
import { QuoteButton } from "@/components/quote/QuoteProvider";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
  const solid = scrolled || open || !isHome;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
          solid ? "border-b border-white/[0.08] bg-ink/90 backdrop-blur-md" : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="wrap flex h-[var(--nav-h)] items-center justify-between gap-6">
          <Link href="/" className="flex min-h-11 items-center text-[1.3rem] md:text-[1.5rem]" aria-label="GPR Group, ir al inicio">
            <GprLogo />
          </Link>

          <nav className="hidden items-center lg:flex" aria-label="Principal">
            {nav.map((n) => (
              <Link
                key={n.href} href={n.href}
                className="px-4 py-2 text-[0.9rem] font-medium text-white/70 transition-colors hover:text-white"
                aria-current={n.href === "/" && isHome ? "page" : undefined}
              >
                {n.label}
              </Link>
            ))}
            <QuoteButton className="btn btn-light ml-5 min-h-[42px] px-5 text-[0.86rem]">
              Solicitar presupuesto
            </QuoteButton>
          </nav>

          <button
            type="button" className="-mr-2.5 flex size-11 flex-col items-center justify-center gap-[6px] text-white lg:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`block h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "translate-y-[3.75px] rotate-45" : ""}`} />
            <span className={`block h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "-translate-y-[3.75px] -rotate-45" : ""}`} />
          </button>
        </div>
      </header>

      {/* Fuera del <header>: su backdrop-filter atraparía un panel fijo dentro de la barra */}
      {open && (
        <div id="mobile-menu" className="fade-in fixed inset-x-0 bottom-0 top-[var(--nav-h)] z-50 overflow-y-auto bg-ink lg:hidden">
          <nav className="wrap flex min-h-full flex-col pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-6" aria-label="Menú móvil">
            <ul>
              {nav.map((n, i) => (
                <li key={n.href} className="rise border-b border-white/[0.08]" style={{ animationDelay: `${i * 45}ms` }}>
                  <Link href={n.href} onClick={() => setOpen(false)} className="flex min-h-[58px] items-center justify-between text-[1.25rem] font-semibold tracking-[-0.02em] text-white">
                    {n.label} <ArrowRight className="size-4 text-white/35" />
                  </Link>
                </li>
              ))}
            </ul>

            <p className="kicker mt-9 text-white/45">Unidades de negocio</p>
            <div className="mt-3 grid grid-cols-2 gap-px bg-white/[0.08]">
              {units.map((u) => (
                <Link key={u.id} href={u.href} onClick={() => setOpen(false)} className="flex min-h-[88px] flex-col justify-between bg-ink p-3.5 pl-0 first:pl-0 [&:nth-child(2)]:pl-4">
                  <UnitLogo unit={u.id} tone="light" className="text-[0.95rem]" />
                  <span className="mt-2 flex items-center gap-1 text-[12px] text-white/55">
                    {u.short} <ArrowUpRight className="size-3.5 shrink-0" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-auto pt-10">
              <QuoteButton className="btn btn-light w-full min-h-[52px]">
                Solicitar presupuesto <ArrowRight className="arrow size-4" />
              </QuoteButton>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
