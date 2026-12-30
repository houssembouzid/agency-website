import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/PageHeader";
import { Wireframe } from "@/components/Wireframe";
import { JsonLd } from "@/components/JsonLd";
import { ORGANIZATION, buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { getPosts } from "@/lib/blog";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.blog" });
  return buildMetadata({ locale, path: "/blog", title: t("title"), description: t("description") });
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const nav = await getTranslations("nav");
  const posts = getPosts(locale);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          url: `${SITE_URL}/${locale}/blog`,
          name: t("title"),
          inLanguage: locale,
          publisher: ORGANIZATION,
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            datePublished: p.date,
            url: `${SITE_URL}/${locale}/blog/${p.slug}`,
          })),
        }}
      />
      <PageHeader art="pages" title={t("title")} subtitle={t("subtitle")} crumbs={[{ label: nav("blog"), href: "/blog" }]} />
      <div className="mx-auto max-w-page px-5 py-16">
        {posts.length === 0 && <p className="text-muted">{t("empty")}</p>}
        <ul className="joined md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug} className={posts.length % 3 === 2 ? "lg:first:col-span-2" : ""}>
              <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col p-6 transition-colors hover:bg-surface-2 md:p-8">
                <Wireframe
                  name={p.product ?? (p.slug === "launch-checklist" ? "product-launch" : "web-development")}
                  className="h-32 w-full transition-transform duration-300 group-hover:-translate-y-1.5"
                />
                <h2 className="heading mt-8 text-[1.375rem] transition-colors group-hover:text-accent-deep">{p.title}</h2>
                <p className="mt-3 flex-1 text-[15px] leading-6 text-muted">{p.description}</p>
                <time dateTime={p.date} className="mt-6 text-sm text-muted">
                  {new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(new Date(p.date))}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
