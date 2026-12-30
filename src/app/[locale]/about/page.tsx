import { getTranslations, setRequestLocale } from "next-intl/server";
import { FAQ } from "@/components/FAQ";
import { SeeAlso } from "@/components/SeeAlso";
import { PageHeader } from "@/components/PageHeader";
import { CTA } from "@/components/CTA";
import { SectionHeading } from "@/components/SectionHeading";
import { JsonLd } from "@/components/JsonLd";
import { ORGANIZATION, buildMetadata, type Qa } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.about" });
  return buildMetadata({ locale, path: "/about", title: t("title"), description: t("description") });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const nav = await getTranslations("nav");
  const f = await getTranslations("pageFaq.about");
  const body = t.raw("body") as string[];
  const values = t.raw("values") as { title: string; text: string }[];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: `${SITE_URL}/${locale}/about`,
          name: t("title"),
          inLanguage: locale,
          mainEntity: ORGANIZATION,
        }}
      />
      <PageHeader title={t("title")} subtitle={t("subtitle")} crumbs={[{ label: nav("about"), href: "/about" }]} />
      <section className="mx-auto grid max-w-page gap-8 px-5 py-16 md:py-28 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <p className="heading text-2xl md:text-[2.25rem]">{body[0]}</p>
        <div className="space-y-5 text-lg leading-8 text-muted">
          {body.slice(1).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-page px-5 pb-8">
        <SectionHeading title={t("valuesTitle")} />
        <div className="joined mt-10 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="p-7">
              <h3 className="heading text-2xl">{v.title}</h3>
              <p className="mt-3 leading-7 text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
      <SeeAlso targets={["products", "services", "custom"]} />
      <FAQ title={f("title")} items={f.raw("items") as Qa[]} />
      <CTA />
    </>
  );
}
