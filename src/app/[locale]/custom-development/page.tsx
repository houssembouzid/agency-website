import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Method } from "@/components/Method";
import { SectionHeading } from "@/components/SectionHeading";
import { SolutionBuilder } from "@/components/SolutionBuilder";
import { ORGANIZATION, buildMetadata, type Qa } from "@/lib/seo";
import { CONTACT_FORM_ON, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };
type Item = { title: string; text: string };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.custom" });
  return buildMetadata({ locale, path: "/custom-development", title: t("title"), description: t("description") });
}

export default async function CustomDevelopmentPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("custom");
  const nav = await getTranslations("nav");
  const meta = await getTranslations("meta.custom");
  const build = t.raw("build") as Item[];
  const steps = t.raw("steps") as Item[];
  const head = t.raw("compareHead") as string[];
  const rows = t.raw("compare") as string[][];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: meta("title"),
          serviceType: "Custom software development",
          description: t("intro"),
          provider: ORGANIZATION,
          areaServed: ["Tunisia", "Worldwide"],
          url: `${SITE_URL}/${locale}/custom-development`,
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: t("buildTitle"),
            itemListElement: build.map((b) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: b.title, description: b.text },
            })),
          },
        }}
      />
      <PageHeader
        art="project"
        title={t("title")}
        subtitle={t("subtitle")}
        crumbs={[{ label: nav("custom"), href: "/custom-development" }]}
      />

      <section className="mx-auto max-w-page px-5 pt-16">
        <p className="max-w-3xl text-xl leading-9">{t("intro")}</p>
      </section>

      {CONTACT_FORM_ON ? (
        <section id="build" className="mx-auto max-w-page px-5 py-20">
          <SectionHeading title={t("builder.title")} intro={t("builder.intro")} />
          <SolutionBuilder />
        </section>
      ) : (
        <div className="h-20" />
      )}

      <section className="mx-auto max-w-page px-5 pb-20">
        <SectionHeading title={t("buildTitle")} />
        <ul className="joined mt-10 sm:grid-cols-2">
          {build.map((b) => (
            <li key={b.title} className="p-7">
              <h3 className="heading text-2xl">{b.title}</h3>
              <p className="mt-3 leading-7 text-muted">{b.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-page px-5 pb-20">
        <SectionHeading title={t("compareTitle")} intro={t("compareIntro")} />
        {/* Stacks into labelled rows on phones */}
        <table className="mt-10 w-full border-collapse text-start max-sm:block">
          <thead className="max-sm:sr-only">
            <tr className="border-b border-line">
              {head.map((h, i) =>
                i === 0 ? (
                  <td key={i} />
                ) : (
                  <th key={i} scope="col" className="px-3 py-4 text-start font-semibold">
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody className="max-sm:block">
            {rows.map(([label, adapt, create]) => (
              <tr key={label} className="border-b border-line align-top max-sm:block max-sm:py-4">
                <th scope="row" className="py-4 pe-3 text-start font-semibold max-sm:block max-sm:py-0">
                  {label}
                </th>
                {[adapt, create].map((cell, i) => (
                  <td key={i} className="px-3 py-4 text-fg/80 max-sm:block max-sm:px-0 max-sm:py-1.5">
                    <span className="block text-sm font-medium text-accent-deep sm:hidden">{head[i + 1]}</span>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mx-auto max-w-page px-5">
        <SectionHeading title={t("stepsTitle")} />
        <div className="mt-10">
          <Method steps={steps} />
        </div>
      </section>

      <FAQ title={t("faqTitle")} items={t.raw("faq") as Qa[]} />
      <CTA />
    </>
  );
}
