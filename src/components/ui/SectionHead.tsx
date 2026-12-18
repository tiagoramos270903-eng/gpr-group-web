import { Reveal } from "./Reveal";

export function SectionHead({ eyebrow, title, text, accent, dark }: { eyebrow?: string; title: string; text?: string; accent?: string; dark?: boolean }) {
  return (
    <Reveal className="max-w-2xl">
      {eyebrow && (
        <p className={`kicker ${dark ? "text-white/50" : "text-mute"}`} style={accent ? ({ "--kicker-line": accent } as React.CSSProperties) : undefined}>
          {eyebrow}
        </p>
      )}
      <h2 className={`h2 mt-4 ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      {text && <p className={`lead mt-4 ${dark ? "text-white/65" : "text-mute"}`}>{text}</p>}
    </Reveal>
  );
}
