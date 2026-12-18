// Vista previa estática: `npm run preview:export` → carpeta preview/
// Renombra _next → nx (algunos hosts reservan el prefijo "_") y vuelve relativas las rutas.
import { execSync } from "node:child_process";
import { cpSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync, renameSync } from "node:fs";
import { join, extname } from "node:path";

execSync("next build", { stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1", NEXT_PUBLIC_STATIC_EXPORT: "1" } });
rmSync("preview", { recursive: true, force: true });
cpSync("out", "preview", { recursive: true });
rmSync("preview/opengraph-image", { force: true });
renameSync("preview/_next", "preview/nx");

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
for (const f of walk("preview")) {
  const ext = extname(f);
  if (![".html", ".txt", ".js", ".css"].includes(ext)) continue;
  let s = readFileSync(f, "utf8");
  if (ext === ".css") s = s.replaceAll("/_next/static/media/", "../media/");
  else s = s.replaceAll("/_next/", "./nx/").replaceAll('"/images/', '"images/').replaceAll('\\"/images/', '\\"images/').replaceAll('"/icon.svg', '"icon.svg');
  if (f.endsWith("preview/index.html"))
    s = s.replace("</title>", '</title><meta name="claude:search" content="Sitio corporativo de GPR Group, grupo empresarial paraguayo, con sus unidades Servi Plus (mantenimiento) y Webnex (desarrollo web). Incluye un formulario de presupuesto en cuatro pasos que arma un mensaje para WhatsApp. Diseño negro, blanco y plata."/>');
  writeFileSync(f, s);
}
console.log("Vista previa lista en preview/");
