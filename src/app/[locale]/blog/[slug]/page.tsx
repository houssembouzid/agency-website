import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { SeeAlso } from "@/components/SeeAlso";
import { Breadcrumbs } from "@/components/PageHeader";
import { Wireframe } from "@/components/Wireframe";
import { ORGANIZATION, buildMetadata } from "@/lib/seo";
import { getPost, getPosts } from "@/lib/blog";
import { SITE_NAME, SITE_URL, products } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getPosts(locale).map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const post = getPost(locale, slug);
  if (!post) return {};
  return buildMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.meta.title,
    description: post.meta.description,
    type: "article",
    ...(post.meta.product &&
      products[post.meta.product].shots.length > 0 && {
        image: { path: `/products/${post.meta.product}/og.jpg`, alt: post.meta.title },
      }),
  });
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params;
  const post = getPost(locale, slug);
  if (!post) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const nav = await getTranslations("nav");
  const { product } = post.meta;
  const url = `${SITE_URL}/${locale}/blog/${slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              headline: post.meta.title,
              description: post.meta.description,
              datePublished: post.meta.date,
              dateModified: post.meta.date,
              inLanguage: locale,
              mainEntityOfPage: url,
              image: `${SITE_URL}/opengraph-image`,
              author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
              publisher: ORGANIZATION,
            },
          ],
        }}
      />
      <article>
        <header className="border-b border-line bg-surface-2">
          <div className="mx-auto grid max-w-page items-center gap-10 px-5 py-12 md:grid-cols-[1fr_14rem] md:py-16">
            <div>
              <Breadcrumbs
                items={[
                  { label: nav("blog"), href: "/blog" },
                  { label: post.meta.title, href: `/blog/${slug}` },
                ]}
              />
              <time dateTime={post.meta.date} className="text-sm text-muted">
                {new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(new Date(post.meta.date))}
              </time>
              <h1 className="display mt-3 max-w-3xl text-3xl md:text-5xl">{post.meta.title}</h1>
            </div>
            <Wireframe
              name={product ?? (slug === "launch-checklist" ? "product-launch" : "web-development")}
              className="hidden h-48 w-full md:block"
            />
          </div>
        </header>
        <div className="mx-auto max-w-[44rem] px-5 pb-16">
          <div className="prose-ember mt-12 text-lg">
            <MDXRemote source={post.content} />
          </div>
          <Link href="/blog" className="mt-10 inline-block text-sm font-semibold text-accent-deep hover:underline">
            <span aria-hidden="true" className="inline-block rtl:rotate-180">
              ←
            </span>{" "}
            {t("back")}
          </Link>
        </div>
      </article>
      <SeeAlso targets={product ? [product, "products", "custom"] : ["web-development", "product-launch", "products"]} />
      <CTA />
    </>
  );
}
