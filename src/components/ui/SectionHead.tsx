import { Reveal } from "./Reveal";

export function SectionHead({ eyebrow, title, text, center, accent }: { eyebrow?: string; title: string; text?: string; center?: boolean; accent?: string }) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className={`eyebrow flex items-center gap-2 text-mute ${center ? "justify-center" : ""}`}>
          {accent && <span className="h-3 w-1 rounded-full" style={{ background: accent }} />}
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-[1.9rem] font-extrabold leading-tight tracking-[-0.03em] text-ink md:text-[2.4rem]">{title}</h2>
      {text && <p className="mt-3 text-[1.02rem] leading-relaxed text-mute md:text-lg">{text}</p>}
    </Reveal>
  );
}
