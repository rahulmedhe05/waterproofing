import type { MetadataRoute } from "next";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { SEO_CONFIG } from "@/lib/seo-config";

export const dynamic = "force-static";

const excludedRoutes = new Set(["api", "admin", "private", "leads", "node_modules"]);
const pageFile = /^page\.(tsx?|jsx?|mdx)$/;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = new Set<string>();

  function scan(directory: string, route: string) {
    const entries = readdirSync(directory, { withFileTypes: true });
    if (entries.some((entry) => entry.isFile() && pageFile.test(entry.name))) {
      routes.add(route || "/");
    }

    for (const entry of entries) {
      const name = entry.name;
      if (!entry.isDirectory() || /^[._@\[]/.test(name) || excludedRoutes.has(name)) {
        continue;
      }
      const isRouteGroup = name.startsWith("(") && name.endsWith(")");
      scan(join(directory, name), isRouteGroup ? route : route + "/" + name);
    }
  }

  scan(join(process.cwd(), "app"), "");
  return [...routes].sort().map((route) => ({
    url: new URL(route, SEO_CONFIG.siteUrl).toString(),
  }));
}
