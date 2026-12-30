import type { ComponentProps } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { SeeAlso } from "@/components/SeeAlso";
import { PageHeader } from "@/components/PageHeader";
import { CTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/JsonLd";
import { ORGANIZATION, buildMetadata, type Qa } from "@/lib/seo";
import { SITE_URL, serviceSlugs, type ServiceSlug } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

const isService = (s: string): s is ServiceSlug => (serviceSlugs as readonly string[]).includes(s);

/** Pages worth reading next, by service. */
const related: Record<ServiceSlug, ComponentProps<typeof SeeAlso>["targets"]> = {
  "web-development": ["custom", "product-launch", "consulting"],
  "product-development": ["custom", "product-launch", "products"],
  "product-launch": ["product-development", "web-development", "consulting"],
  consulting: ["web-development", "custom", "freelance"],
  freelance: ["product-development", "consulting", "about"],
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => serviceSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isService(slug)) return {};
  const t = await getTranslations({ locale, namespace: "services.items" });
  return buildMetadata({
    locale,
    path: `/services/${slug}`,
    title: t(`${slug}.metaTitle`),
    description: t(`${slug}.metaDescription`),
  });
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isService(slug)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("services");
  const points = t.raw(`items.${slug}.points`) as string[];
  const title = t(`items.${slug}.title`);
  const nav = await getTranslations("nav");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: title,
              description: t(`items.${slug}.description`),
              provider: ORGANIZATION,
              areaServed: ["Tunisia", "Worldwide"],
              url: `${SITE_URL}/${locale}/services/${slug}`,
            },
          ],
        }}
      />
      <PageHeader
        art={slug}
        title={title}
        subtitle={t(`items.${slug}.short`)}
        crumbs={[
          { label: nav("services"), href: "/services" },
          { label: title, href: `/services/${slug}` },
        ]}
      />
      <section className="mx-auto max-w-page px-5 py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <p className="text-xl leading-9">{t(`items.${slug}.description`)}</p>
          <ul className="joined content-start">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 px-5 py-4 font-medium">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                  className="shrink-0 text-accent"
                >
                  <path d="M3 8.5l3.5 3.5L13 4.5" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <Link href="/services" className="mt-10 inline-block text-sm font-semibold text-accent-deep hover:underline">
          <span aria-hidden="true" className="inline-block rtl:rotate-180">
            ←
          </span>{" "}
          {nav("services")}
        </Link>
      </section>
      <FAQ title={t("faqTitle")} items={t.raw(`items.${slug}.faq`) as Qa[]} />
      <SeeAlso targets={related[slug]} />
      <CTA />
    </>
  );
}
