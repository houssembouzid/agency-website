import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { BriefBox } from "@/components/BriefBox";
import { CTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { HiveScene } from "@/components/HiveScene";
import { JsonLd } from "@/components/JsonLd";
import { Method } from "@/components/Method";
import { ProductExplorer } from "@/components/ProductExplorer";
import { ProductVisual } from "@/components/ProductVisual";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceList } from "@/components/ServiceList";
import { Wireframe } from "@/components/Wireframe";
import { ORGANIZATION, buildMetadata } from "@/lib/seo";
import { CONTACT_FORM_ON, CONTENT_UPDATED, SITE_URL, productSlugs, products, type ProductSlug } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };
type Item = { title: string; text: string };

// Order of the product switcher.
const demos: ProductSlug[] = ["salle-de-sport", "quincaillerie", "cabinet-medical", "caissa", "paietn", "paieo"];

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.home" });
  return buildMetadata({ locale, path: "", title: t("title"), description: t("description") });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("hero");
  const meta = await getTranslations("meta.home");
  const s = await getTranslations("services");
  const p = await getTranslations("process");
  const pr = await getTranslations("promises");
  const st = await getTranslations("stack");
  const sh = await getTranslations("showcase");
  const c = await getTranslations("custom");
  const b = await getTranslations("band");
  const items = await getTranslations("products.items");
  const steps = p.raw("steps") as Item[];
  const promises = pr.raw("items") as Item[];
  const build = (c.raw("build") as Item[]).slice(0, 2);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          url: `${SITE_URL}/${locale}`,
          name: meta("title"),
          description: meta("description"),
          inLanguage: locale,
          dateModified: CONTENT_UPDATED,
          about: ORGANIZATION,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: productSlugs.map((slug, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: items(`${slug}.headline`),
              url: `${SITE_URL}/${locale}/products/${slug}`,
            })),
          },
        }}
      />

      <section className="overflow-hidden border-b border-line bg-surface-2">
        <div className="mx-auto grid max-w-page items-center gap-x-6 gap-y-8 px-5 pt-12 lg:grid-cols-[1fr_1.12fr] lg:pt-8">
          <div>
            <h1 className="display text-[2.625rem] sm:text-6xl lg:text-[3.75rem] xl:text-[4.125rem]">{t("title")}</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">{t("subtitle")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="rounded bg-accent px-6 py-3.5 font-medium text-white transition-colors hover:bg-accent-deep">
                {t("cta1")}
              </Link>
              <Link
                href="/products"
                className="rounded border border-[#c3cfe6] bg-white px-6 py-3.5 font-medium transition-colors hover:border-accent"
              >
                {t("cta2")}
              </Link>
            </div>
          </div>
          <HiveScene className="mx-auto h-auto w-full max-w-[42rem]" />
        </div>
        <div className="mx-auto mt-6 max-w-page px-5">
          <ul className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
            {promises.map((i) => (
              <li key={i.title} className="py-5 pe-4 lg:py-7">
                <p className="font-medium md:text-lg">{i.title}</p>
                <p className="mt-1 text-sm text-muted">{i.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-page px-5 py-20 md:py-28">
        <SectionHeading title={sh("title")} intro={`${sh("subtitle")} ${t("demoNote")}`} />
        <div className="mt-10 md:mt-14">
          <ProductExplorer
            label={t("pick")}
            items={demos.map((slug) => ({
              id: slug,
              name: products[slug].name,
              panel: (
                <>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-line bg-surface-2 shadow-[0_30px_70px_-36px_rgb(6_36_90/0.45)] max-sm:aspect-auto max-sm:h-72">
                    <div className={products[slug].cover ? "h-full" : "mx-auto h-full max-w-lg"}>
                      <ProductVisual slug={slug} sizes="(min-width: 1024px) 940px, 100vw" />
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap items-start justify-between gap-x-10 gap-y-4">
                    <div className="max-w-xl">
                      <p className="label">{items(`${slug}.category`)}</p>
                      <p className="mt-1.5 text-lg leading-7">{items(`${slug}.summary`)}</p>
                    </div>
                    <Link
                      href={`/products/${slug}`}
                      className="rounded border border-line px-5 py-2.5 font-medium transition-colors hover:border-accent hover:bg-surface-2"
                    >
                      {sh("viewCase")}
                    </Link>
                  </div>
                </>
              ),
            }))}
          />
        </div>
      </section>

      <section className="mx-auto max-w-page px-5 pb-20 md:pb-28">
        <SectionHeading title={s("title")} intro={s("subtitle")} />
        <div className="mt-10 md:mt-14">
          <ServiceList />
        </div>
      </section>

      <section className="border-y border-line bg-surface-2">
        <div className="mx-auto max-w-page px-5 py-20 md:py-28">
          <SectionHeading title={p("title")} />
          <div className="mt-6">
            <Method steps={steps} />
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-page px-5 py-20 md:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 className="heading text-3xl md:text-[2.75rem]">{b("title")}</h2>
              <p className="mt-4 text-lg text-sky">{b("text")}</p>
              {CONTACT_FORM_ON && (
                <div className="mt-10">
                  <BriefBox />
                </div>
              )}
            </div>
            <Wireframe name="project" tone="navy" className="mx-auto hidden h-80 w-full lg:block" />
          </div>
          <div className="mt-14 grid gap-x-12 gap-y-8 border-t border-white/20 pt-10 md:grid-cols-[1fr_1fr_auto]">
            {build.map((i) => (
              <div key={i.title}>
                <h3 className="text-lg font-medium">{i.title}</h3>
                <p className="mt-2 leading-7 text-ice/80">{i.text}</p>
              </div>
            ))}
            <Link
              href="/custom-development"
              className="self-start rounded border border-white/40 px-5 py-3 font-medium transition-colors hover:bg-white hover:text-fg focus-visible:outline-white"
            >
              {b("cta")}
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-page items-center gap-x-12 gap-y-6 px-5 py-14 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="heading text-xl">{st("title")}</h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-lg font-medium text-muted lg:justify-end" dir="ltr">
            {(st.raw("items") as string[]).map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </section>

      <FAQ />
      <CTA />
    </>
  );
}
