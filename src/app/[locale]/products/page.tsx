import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTA } from "@/components/CTA";
import { CustomBand } from "@/components/CustomBand";
import { JsonLd } from "@/components/JsonLd";
import { FAQ } from "@/components/FAQ";
import { PageHeader } from "@/components/PageHeader";
import { ProductVisual } from "@/components/ProductVisual";
import { Link } from "@/i18n/navigation";
import { buildMetadata, type Qa } from "@/lib/seo";
import { SITE_URL, productSlugs, products } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.products" });
  return buildMetadata({ locale, path: "/products", title: t("title"), description: t("description") });
}

export default async function ProductsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("products");
  const s = await getTranslations("showcase");
  const nav = await getTranslations("nav");
  const f = await getTranslations("pageFaq.products");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: productSlugs.map((slug, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: t(`items.${slug}.headline`),
            url: `${SITE_URL}/${locale}/products/${slug}`,
          })),
        }}
      />
      <PageHeader title={t("title")} subtitle={t("subtitle")} crumbs={[{ label: nav("products"), href: "/products" }]} />
      <section className="mx-auto max-w-page px-5 py-16">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {productSlugs.map((slug) => (
            <li key={slug}>
              <Link
                href={`/products/${slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-white transition-colors hover:border-accent hover:bg-surface-2"
              >
                <div className="h-72">
                  <ProductVisual slug={slug} sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="label">{t(`items.${slug}.category`)}</span>
                  <h2 className="heading mt-1 text-2xl">{products[slug].name}</h2>
                  <p className="mt-2 flex-1 text-muted">{t(`items.${slug}.summary`)}</p>
                  <span className="mt-5 text-sm font-semibold text-accent-deep group-hover:underline">{s("viewCase")}</span>
                </div>
              </Link>
            </li>
          ))}
          {/* Full-width last row */}
          <li className="sm:col-span-2 lg:col-span-3">
            <CustomBand art className="h-full" />
          </li>
        </ul>
      </section>
      <FAQ title={f("title")} items={f.raw("items") as Qa[]} />
      <CTA />
    </>
  );
}
