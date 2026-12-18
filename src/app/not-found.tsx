import Link from "@/components/ui/AppLink";

export default function NotFound() {
  return (
    <section className="grid min-h-[70svh] place-items-center bg-ink px-6 pt-[var(--nav-h)] text-center text-white">
      <div>
        <p className="eyebrow text-white/50">Error 404</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight">No encontramos esta página</h1>
        <Link href="/" className="btn btn-light mt-8">Volver al inicio</Link>
      </div>
    </section>
  );
}
