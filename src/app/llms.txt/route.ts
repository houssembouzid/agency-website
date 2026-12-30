import { getTranslations } from "next-intl/server";
import { locales } from "@/i18n/routing";
import { getPosts } from "@/lib/blog";
import type { Qa } from "@/lib/seo";
import { CONTACT_FORM_ON, SITE_NAME, SITE_URL, productSlugs, products, serviceSlugs } from "@/lib/site";

export const dynamic = "force-static";

/** Plain-text summary of the site for AI assistants (llmstxt.org), built from the same copy as the pages. */
export async function GET() {
  const t = await getTranslations({ locale: "en" });
  const url = (path: string) => `${SITE_URL}/en${path}`;
  const out: string[] = [
    `# ${SITE_NAME}`,
    `> ${t("meta.home.description")}`,
    `Based in Tunisia, working remotely worldwide. Languages: French, English, Arabic.${CONTACT_FORM_ON ? ` Contact form: ${SITE_URL}/en/contact.` : ""} Pages exist in three languages: replace /en/ with /fr/ or /ar/ in any link.`,
    "## Software products",
  ];
  for (const slug of productSlugs) {
    const k = `products.items.${slug}` as const;
    out.push(
      `### [${products[slug].name}](${url(`/products/${slug}`)})`,
      t(`${k}.description`),
      [
        `- For: ${t(`${k}.audience`)}`,
        `- Country: ${t(`${k}.country`)}`,
        `- Interface: ${t(`${k}.languages`)}`,
        `- Runs on: ${t(`${k}.platform`)}`,
        `- Price: ${t("products.priceValue")}`,
        ...(t.raw(`${k}.limits`) as string[]).map((l) => `- Limitation: ${l}`),
      ].join("\n"),
      ...(t.raw(`${k}.faq`) as Qa[]).map((i) => `**${i.q}** ${i.a}`),
    );
  }
  out.push("## Common questions");
  for (const page of ["products", "services", "about", "contact"] as const) {
    out.push(...(t.raw(`pageFaq.${page}.items`) as Qa[]).map((i) => `**${i.q}** ${i.a}`));
  }
  out.push(
    "## Custom development",
    `[${t("meta.custom.title")}](${url("/custom-development")}): ${t("custom.intro")}`,
    ...(t.raw("custom.faq") as Qa[]).map((i) => `**${i.q}** ${i.a}`),
    "## Services",
    serviceSlugs
      .map((s) => `- [${t(`services.items.${s}.title`)}](${url(`/services/${s}`)}): ${t(`services.items.${s}.description`)}`)
      .join("\n"),
    "## Articles",
    getPosts("en").map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)}): ${p.description}`).join("\n"),
  );
  // Every page, in every language
  for (const locale of locales) {
    const l = await getTranslations({ locale });
    const row = (title: string, path: string) => `- [${title}](${SITE_URL}/${locale}${path})`;
    out.push(
      `## All pages (${locale})`,
      [
        row(l("meta.home.title"), ""),
        row(l("meta.products.title"), "/products"),
        ...productSlugs.map((s) => row(l(`products.items.${s}.headline`), `/products/${s}`)),
        row(l("meta.custom.title"), "/custom-development"),
        row(l("meta.services.title"), "/services"),
        ...serviceSlugs.map((s) => row(l(`services.items.${s}.metaTitle`), `/services/${s}`)),
        row(l("meta.about.title"), "/about"),
        row(l("meta.blog.title"), "/blog"),
        ...getPosts(locale).map((p) => row(p.title, `/blog/${p.slug}`)),
        row(l("meta.contact.title"), "/contact"),
      ].join("\n"),
    );
  }
  return new Response(out.join("\n\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
