import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * En producción es next/link. En la vista previa estática (STATIC_EXPORT=1)
 * usa enlaces relativos a archivos .html para que funcione fuera de un dominio propio.
 */
const isExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";

function toFile(href: string) {
  const [path, hash] = href.split("#");
  const file = path === "/" || path === "" ? "index.html" : `${path.replace(/^\//, "")}.html`;
  return hash ? `${file}#${hash}` : file;
}

export default function AppLink({ href, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  if (isExport && href.startsWith("/")) return <a href={toFile(href)} {...(rest as ComponentProps<"a">)} />;
  return <Link href={href} {...rest} />;
}
