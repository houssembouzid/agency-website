import { getTranslations, setRequestLocale } from "next-intl/server";
import { FAQ } from "@/components/FAQ";
import { SeeAlso } from "@/components/SeeAlso";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { ORGANIZATION, buildMetadata, type Qa } from "@/lib/seo";
import { BOOKING_URL, CONTACT_FORM_ON, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.contact" });
  return buildMetadata({ locale, path: "/contact", title: t("title"), description: t("description") });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const nav = await getTranslations("nav");
  const f = await getTranslations("pageFaq.contact");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/${locale}/contact`,
          name: t("title"),
          inLanguage: locale,
          mainEntity: ORGANIZATION,
        }}
      />
      <PageHeader
        art="project"
        title={t("title")}
        subtitle={t(CONTACT_FORM_ON ? "subtitle" : "offSubtitle")}
        crumbs={[{ label: nav("contact"), href: "/contact" }]}
      />
      {CONTACT_FORM_ON ? (
        <div className="mx-auto grid max-w-page gap-4 px-5 py-16 md:grid-cols-[1.4fr_1fr]">
          <div className="rounded-md border border-line bg-white p-6 shadow-[0_16px_40px_-24px_rgb(6_36_90/0.35)] md:p-9">
            <ContactForm />
          </div>
          <aside className="h-fit rounded-md bg-navy p-7 text-ice md:p-9">
            <h2 className="heading text-2xl">{t("bookTitle")}</h2>
            <p className="mt-3 leading-7 text-ice/80">{t(BOOKING_URL ? "bookText" : "callText")}</p>
            {BOOKING_URL && (
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block rounded bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-deep"
              >
                {t("book")}
              </a>
            )}
          </aside>
        </div>
      ) : (
        <section className="mx-auto max-w-page px-5 py-16">
          <div className="rounded-md bg-navy p-7 text-ice md:p-12">
            <h2 className="heading text-3xl">{t("offTitle")}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-ice/80">{t("offText")}</p>
          </div>
        </section>
      )}
      <SeeAlso targets={["products", "custom", "about"]} />
      {CONTACT_FORM_ON && <FAQ title={f("title")} items={f.raw("items") as Qa[]} />}
    </>
  );
}
