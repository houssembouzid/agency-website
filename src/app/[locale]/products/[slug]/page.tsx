import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTA } from "@/components/CTA";
import { CustomBand } from "@/components/CustomBand";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Wireframe } from "@/components/Wireframe";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getPosts } from "@/lib/blog";
import { ORGANIZATION, buildMetadata, type Qa } from "@/lib/seo";
import { CONTENT_UPDATED, SITE_URL, productSlugs, products, type ProductSlug } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };
type Group = { title: string; points: string[] };

const isProduct = (s: string): s is ProductSlug => (productSlugs as readonly string[]).includes(s);

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => productSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isProduct(slug)) return {};
  const t = await getTranslations({ locale, namespace: "products.items" });
  return buildMetadata({
    locale,
    path: `/products/${slug}`,
    title: t(`${slug}.metaTitle`),
    description: t(`${slug}.metaDescription`),
    image: { path: `/products/${slug}/og.jpg`, alt: t(`${slug}.headline`) },
  });
}

/** A product screen that opens full size. Phone screens and receipts sit narrow on a tinted panel. */
function Shot(p: { slug: string; id: string; width: number; height: number; caption: string; sizes: string }) {
  const src = `/products/${p.slug}/${p.id}.webp`;
  const tall = p.height > p.width;
  return (
    <figure className="mt-8 break-inside-avoid">
      <a href={src} target="_blank" className={`block ${tall ? "rounded-md bg-mist px-6 py-8" : ""}`}>
        <Image
          src={src}
          alt={p.caption}
          width={p.width}
          height={p.height}
          sizes={tall ? "288px" : p.sizes}
          className={`h-auto rounded border border-line shadow-[0_16px_40px_-24px_rgb(6_36_90/0.35)] ${tall ? "mx-auto w-full max-w-72" : "w-full"}`}
        />
      </a>
      <figcaption className="mt-2 text-sm text-muted">{p.caption}</figcaption>
    </figure>
  );
}

export default async function ProductPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isProduct(slug)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("products");
  const { name, tags, shots } = products[slug];
  const groups = t.raw(`items.${slug}.groups`) as Group[];
  const limits = t.raw(`items.${slug}.limits`) as string[];
  const facts = ["audience", "country", "languages", "platform"] as const;
  // Three other products, starting with the next one in the list.
  const at = productSlugs.indexOf(slug);
  const related = [1, 2, 3].map((n) => productSlugs[(at + n) % productSlugs.length]);
  const nav = await getTranslations("nav");
  const guide = getPosts(locale).find((p) => p.product === slug);
  const url = `${SITE_URL}/${locale}/products/${slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "@id": `${url}#software`,
          name,
          headline: t(`items.${slug}.headline`),
          description: t(`items.${slug}.description`),
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          url,
          inLanguage: locale,
          dateModified: CONTENT_UPDATED,
          featureList: groups.flatMap((g) => g.points),
          audience: { "@type": "BusinessAudience", audienceType: t(`items.${slug}.audience`) },
          countriesSupported: slug === "paieo" ? "FR" : "TN",
          screenshot: shots.map((x) => `${SITE_URL}/products/${slug}/${x.id}.webp`),
          publisher: ORGANIZATION,
        }}
      />
      <PageHeader
        long
        art={slug}
        title={t(`items.${slug}.headline`)}
        subtitle={t(`items.${slug}.summary`)}
        crumbs={[
          { label: nav("products"), href: "/products" },
          { label: name, href: `/products/${slug}` },
        ]}
      >
        <Link
          href={{ pathname: "/contact", query: { product: slug } }}
          className="inline-block rounded bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-deep"
        >
          {t("demo")}
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-page px-5 py-16">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <div>
            <span className="label">{t(`items.${slug}.category`)}</span>
            <p className="mt-3 text-xl leading-9">{t(`items.${slug}.description`)}</p>
            <ul className="mt-5 flex flex-wrap gap-2" dir="ltr">
              {tags.map((tag) => (
                <li key={tag} className="rounded border border-line bg-white px-3 py-1 text-xs font-medium">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="heading text-2xl">{t("facts")}</h2>
            <dl className="mt-6 border-t border-line">
              {facts.map((k) => (
                <div key={k} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[11rem_1fr]">
                  <dt className="font-semibold">{t(`factLabels.${k}`)}</dt>
                  <dd className="text-fg/80">{t(`items.${slug}.${k}`)}</dd>
                </div>
              ))}
              <div className="grid gap-1 border-b border-line py-4 sm:grid-cols-[11rem_1fr]">
                <dt className="font-semibold">{t("factLabels.price")}</dt>
                <dd className="text-fg/80">{t("priceValue")}</dd>
              </div>
            </dl>
          </div>
        </div>

        <h2 className="heading mt-20 text-3xl md:text-4xl">{t("features")}</h2>
        <div className={`joined mt-8 ${groups.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
          {groups.map((group) => (
            <div key={group.title} className="p-6 md:p-8">
              <h3 className="text-xl font-semibold">{group.title}</h3>
              <ul className="mt-4 grid gap-2 text-sm">
                {group.points.map((point) => (
                  <li key={point} className="border-t border-line pt-2.5 leading-6">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="heading mt-20 text-3xl md:text-4xl">{t("screenshots")}</h2>
        <p className="mt-2 text-sm text-muted">{t("screenshotsNote")}</p>
        <Shot {...shots[0]} slug={slug} caption={t(`items.${slug}.shots.${shots[0].id}`)} sizes="(min-width: 1240px) 1200px, 100vw" />
        <div className="gap-6 md:columns-2">
          {shots.slice(1).map((shot) => (
            <Shot
              key={shot.id}
              {...shot}
              slug={slug}
              caption={t(`items.${slug}.shots.${shot.id}`)}
              sizes="(min-width: 768px) 590px, 100vw"
            />
          ))}
        </div>

        <div className="mt-20 rounded-md bg-mist p-7 md:p-10">
          <h2 className="heading text-2xl">{t("limits")}</h2>
          <ul className="mt-4 list-disc space-y-2 ps-5 text-fg/80 marker:text-accent">
            {limits.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </div>

        <p className="mt-10 text-muted">{t("demoText", { name })}</p>
        <div className="mt-4 flex flex-wrap items-center gap-5">
          <Link
            href={{ pathname: "/contact", query: { product: slug } }}
            className="rounded bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-deep"
          >
            {t("demo")}
          </Link>
          <Link href="/products" className="text-sm font-semibold text-accent-deep hover:underline">
            {t("back")}
          </Link>
        </div>
      </section>

      <FAQ title={t("faqTitle", { name })} items={t.raw(`items.${slug}.faq`) as Qa[]} />

      {guide && (
        <section className="mx-auto max-w-page px-5 pb-16">
          <Link
            href={`/blog/${guide.slug}`}
            className="group block rounded-md bg-mist p-7 transition-colors hover:border-accent hover:bg-surface-2 md:px-9"
          >
            <span className="label">{t("guide")}</span>
            <h2 className="heading mt-1 text-2xl group-hover:underline md:text-3xl">{guide.title}</h2>
            <p className="mt-2 max-w-2xl text-fg/80">{guide.description}</p>
          </Link>
        </section>
      )}

      <section className="mx-auto max-w-page px-5 pb-8">
        <h2 className="heading text-3xl md:text-4xl">{t("related")}</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {related.map((x) => (
            <li key={x}>
              <Link
                href={`/products/${x}`}
                className="block h-full rounded-md border border-line bg-white p-6 transition-colors hover:border-accent hover:bg-surface-2"
              >
                <Wireframe name={x} className="mb-6 h-24 w-28" />
                <span className="label">{t(`items.${x}.category`)}</span>
                <h3 className="heading mt-1 text-2xl">{products[x].name}</h3>
                <p className="mt-2 text-sm text-muted">{t(`items.${x}.summary`)}</p>
              </Link>
            </li>
          ))}
        </ul>
        <CustomBand />
      </section>
      <CTA />
    </>
  );
}
