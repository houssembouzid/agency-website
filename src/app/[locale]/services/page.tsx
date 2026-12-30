import { getTranslations, setRequestLocale } from "next-intl/server";
import { FAQ } from "@/components/FAQ";
import { PageHeader } from "@/components/PageHeader";
import { ServiceList } from "@/components/ServiceList";
import { CTA } from "@/components/CTA";
import { CustomBand } from "@/components/CustomBand";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, type Qa } from "@/lib/seo";
import { SITE_URL, serviceSlugs } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.services" });
  return buildMetadata({ locale, path: "/services", title: t("title"), description: t("description") });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const s = await getTranslations("services");
  const nav = await getTranslations("nav");
  const f = await getTranslations("pageFaq.services");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: serviceSlugs.map((slug, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s(`items.${slug}.title`),
            url: `${SITE_URL}/${locale}/services/${slug}`,
          })),
        }}
      />
      <PageHeader title={s("title")} subtitle={s("subtitle")} crumbs={[{ label: nav("services"), href: "/services" }]} />
      <section className="mx-auto max-w-page px-5 pb-16 pt-10">
        <ServiceList headingLevel="h2" />
        <CustomBand className="mt-16" />
      </section>
      <FAQ title={f("title")} items={f.raw("items") as Qa[]} />
      <CTA />
    </>
  );
}
