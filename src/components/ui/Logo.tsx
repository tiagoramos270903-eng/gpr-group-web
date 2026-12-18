/**
 * Logotipos provisorios en SVG/texto, inspirados en la referencia.
 * PENDIENTE: reemplazar por los archivos oficiales cuando estén disponibles.
 */
type SlashProps = { color?: string; className?: string; gradient?: boolean };

export function Slashes({ color = "currentColor", className = "h-[0.9em] w-auto", gradient = false }: SlashProps) {
  const id = gradient ? "gpr-silver" : undefined;
  const fill = gradient ? `url(#${id})` : color;
  return (
    <svg viewBox="0 0 30 24" className={className} aria-hidden="true">
      {gradient && (
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#9da2aa" />
          </linearGradient>
        </defs>
      )}
      <path d="M10 0h6.5L7 24H0.5z" fill={fill} />
      <path d="M22.5 0H29l-9.5 24H13z" fill={fill} />
    </svg>
  );
}

export function GprLogo({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span className={`inline-flex items-center gap-2 leading-none ${tone === "light" ? "text-white" : "text-ink"} ${className}`}>
      <Slashes gradient={tone === "light"} color="#0c0d0f" className="h-[0.95em] w-auto" />
      <span className="font-extrabold tracking-[-0.02em]">GPR</span>
      <span className="-ml-1 font-normal tracking-[-0.01em]">GROUP</span>
    </span>
  );
}

export function UnitLogo({ unit, className = "", tone = "dark" }: { unit: "servi-plus" | "webnex"; className?: string; tone?: "light" | "dark" }) {
  const color = unit === "servi-plus" ? "var(--color-servi)" : "var(--color-webnex)";
  const name = unit === "servi-plus" ? "SERVI PLUS" : "WEBNEX";
  return (
    <span className={`inline-flex items-center gap-2 leading-none font-black tracking-[-0.03em] ${tone === "light" ? "text-white" : "text-ink"} ${className}`}>
      <Slashes color={color} className="h-[0.85em] w-auto" />
      {name}
    </span>
  );
}
