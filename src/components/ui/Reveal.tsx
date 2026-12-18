"use client";
import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/** Aparición suave al entrar en pantalla. Respeta prefers-reduced-motion vía CSS. */
export function Reveal({
  as: Tag = "div", className = "", delay = 0, children, id,
}: { as?: ElementType; className?: string; delay?: number; children: ReactNode; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); } },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} id={id} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}
