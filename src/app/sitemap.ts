export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/servi-plus", "/webnex", "/privacidad"].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p === "/privacidad" ? 0.2 : 0.8,
  }));
}
