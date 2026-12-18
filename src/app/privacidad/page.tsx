import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo usa GPR Group los datos que completás en el formulario de presupuesto.",
  alternates: { canonical: "/privacidad" },
};

// PENDIENTE: texto base. Revisarlo con un asesor antes de publicar.
export default function Privacidad() {
  return (
    <section className="bg-paper pt-[var(--nav-h)]">
      <div className="wrap max-w-3xl py-14 md:py-20">
        <p className="eyebrow text-mute">GPR Group</p>
        <h1 className="mt-3 text-[2.2rem] font-extrabold tracking-[-0.03em] text-ink">Política de privacidad</h1>
        <div className="mt-8 space-y-6 leading-relaxed text-[#3b3e44] [&_h2]:mt-10 [&_h2]:text-lg [&_h2]:font-extrabold [&_h2]:text-ink">
          <p>Esta página explica qué datos recibimos cuando usás este sitio y para qué los usamos.</p>
          <h2>Qué datos recibimos</h2>
          <p>
            El formulario de presupuesto no guarda tus datos en nuestros servidores. La información que completás se usa para armar
            un mensaje que vos mismo enviás por WhatsApp. Recibimos esos datos solo si decidís enviar el mensaje.
          </p>
          <p>
            Mientras completás el formulario, tu navegador guarda un borrador temporal para que no pierdas lo escrito si cerrás la
            ventana. Ese borrador se borra al cerrar la pestaña o al empezar una solicitud nueva.
          </p>
          <h2>Para qué los usamos</h2>
          <p>Para responder tu consulta, preparar la propuesta comercial y coordinar el servicio. No vendemos ni cedemos tus datos a terceros.</p>
          <h2>WhatsApp</h2>
          <p>Los mensajes enviados por WhatsApp quedan sujetos también a las condiciones y la política de privacidad de WhatsApp.</p>
          <h2>Tus derechos</h2>
          <p>
            Podés pedirnos que corrijamos o eliminemos tus datos en cualquier momento
            {site.email ? <> escribiendo a <a className="font-semibold text-ink underline" href={`mailto:${site.email}`}>{site.email}</a></> : " por el mismo canal en el que nos contactaste"}.
          </p>
        </div>
      </div>
    </section>
  );
}
