# GPR Group — sitio oficial

Sitio corporativo de GPR Group con sus dos unidades de negocio (Servi Plus y Webnex). El formulario de presupuesto está en la sección Contacto del inicio y en una ventana que se abre desde cualquier botón; las preguntas cambian según el servicio y al final abre WhatsApp con el mensaje ya escrito.

Se publica en Vercel: importar este repositorio y tocar Deploy (Vercel detecta Next.js solo, no hace falta cambiar ninguna opción).

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · lucide-react. Igual que el sitio de Webnex. Las animaciones son CSS + IntersectionObserver (sin Framer Motion) y respetan `prefers-reduced-motion`.

## Comandos

```bash
npm install
cp .env.example .env.local   # completar el WhatsApp y los datos reales
npm run dev                  # http://localhost:3000
npm run build && npm start   # producción
```

## Rutas

| Ruta | Qué es |
|---|---|
| `/` | Inicio: portada, soluciones (`#soluciones`), cómo funciona, ecosistema, nosotros (`#nosotros`), cierre (`#contacto`) |
| `/servi-plus` | Servicios, empresas y hogares, planes de mantenimiento, cobertura |
| `/webnex` | Servicios, proyectos reales, demos por rubro (enlazan al sitio de Webnex) |
| `/privacidad` | Política de privacidad (texto base, revisar antes de publicar) |

## Enlaces directos al formulario

Para mandar en propuestas comerciales; abren el formulario ya preparado:

- `https://<dominio>/#presupuesto`
- `https://<dominio>/#presupuesto-servi-plus`
- `https://<dominio>/#presupuesto-webnex`

## Dónde se edita cada cosa

- **WhatsApp, correo, redes, presentación:** variables de entorno (`.env.example`).
- **Marcas, servicios, cobertura, valores, ecosistema, demos, proyectos reales:** `src/config/site.ts`.
- **Opciones del formulario y texto del mensaje de WhatsApp:** `src/config/quote.ts`.
- **Colores y estilos:** `src/app/globals.css`.

## Cómo funciona el formulario

1. Servicio: Servi Plus, Webnex, ambos u otra consulta.
2. Detalles según lo elegido (si elige ambos, completa las dos partes).
3. Datos de contacto.
4. Resumen con «Editar» en cada bloque y vista previa del mensaje.

El botón final abre `wa.me/<número>?text=<mensaje codificado>`. El visitante revisa y envía desde WhatsApp.
No calcula precios. Guarda un borrador en `sessionStorage` para no perder lo escrito si se cierra.

El número sale de `NEXT_PUBLIC_WHATSAPP_NUMBER` o, si está vacía, del valor en `src/config/site.ts`. Si no hubiera ninguno, el formulario muestra un aviso y ofrece copiar el mensaje.

## Pendiente antes de publicar

- [x] Número de WhatsApp comercial de GPR Group (0987 122 917).
- [x] Dominio definitivo: www.gprgrupo.com (GoDaddy → Vercel).
- [ ] Logotipos oficiales de GPR Group, Servi Plus, Webnex y de las marcas del ecosistema (hoy son versiones provisorias en SVG/texto en `src/components/ui/Logo.tsx` y `src/components/home/Ecosystem.tsx`).
- [ ] Estado de cada marca del ecosistema (`status` en `src/config/site.ts`).
- [ ] Fotografías propias. Las actuales son de Unsplash (licencia libre) e ilustrativas: ninguna muestra personal, oficinas ni clientes reales de GPR Group.
- [ ] Presentación corporativa (`NEXT_PUBLIC_PRESENTATION_URL`).
- [ ] URL y captura de los proyectos reales de Webnex (`webnex.realProjects`).
- [ ] Confirmar que el sitio de Webnex con las demos esté publicado en `webnex.siteUrl`.
- [ ] Redes sociales y correo, si se quieren mostrar.
- [ ] Revisar la política de privacidad.

## Imágenes

En `public/images/`, WebP. Para reemplazar una foto, guardar otra con el mismo nombre.

| Archivo | Dónde aparece |
|---|---|
| `hero.webp` | Portada del inicio (arquitectura, conceptual) |
| `cierre.webp` | Fondo del cierre «Hablemos de tu empresa» |
| `serviplus.webp`, `webnex.webp` | Tarjetas de soluciones y portada de Webnex |
| `jardineria.webp`, `piscinas.webp`, `fumigacion.webp`, `servicios-generales.webp` | Servicios de Servi Plus |
| `empresas.webp`, `hogares.webp` | Servi Plus: empresas y hogares |
| `web-corporativa.webp`, `tienda-online.webp`, `rediseno.webp`, `personalizado.webp` | Servicios de Webnex |
| `nosotros.webp` | Sección Nosotros |
