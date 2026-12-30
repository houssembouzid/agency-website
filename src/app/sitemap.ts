import type { MetadataRoute } from "next";
import { locales, routing } from "@/i18n/routing";
import { getPosts } from "@/lib/blog";
import { CONTENT_UPDATED, SITE_URL, productSlugs, products, serviceSlugs, staticPaths } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: { path: string; lastModified?: string; images?: string[] }[] = [
    ...staticPaths.map((p) => ({ path: p })),
    ...serviceSlugs.map((s) => ({ path: `/services/${s}` })),
    ...productSlugs.map((s) => ({
      path: `/products/${s}`,
      images: products[s].shots.map((x) => `${SITE_URL}/products/${s}/${x.id}.webp`),
    })),
    ...getPosts("en").map((p) => ({ path: `/blog/${p.slug}`, lastModified: p.date })),
  ];

  return paths.flatMap(({ path, lastModified, images }) =>
    locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: lastModified ?? CONTENT_UPDATED,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : path.startsWith("/blog/") ? 0.6 : 0.8,
      ...(images?.length && { images }),
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [l, `${SITE_URL}/${l}${path}`])),
          "x-default": `${SITE_URL}/${routing.defaultLocale}${path}`,
        },
      },
    })),
  );
}
