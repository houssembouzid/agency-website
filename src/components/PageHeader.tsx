import type { ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SITE_URL } from "@/lib/site";
import { JsonLd } from "./JsonLd";
import { Wireframe, type Drawing } from "./Wireframe";

export type Crumb = { label: string; href: string };

/** Visible breadcrumb plus its structured data. "Home" is added for you; the last item is the current page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const all = [{ label: t("home"), href: "" }, ...items];
  return (
    <nav aria-label={t("breadcrumb")} className="mb-5 text-sm text-fg/70">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: `${SITE_URL}/${locale}${c.href}`,
          })),
        }}
      />
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {all.map((c, i) => (
          <li key={c.href} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === all.length - 1 ? (
              <span aria-current="page">{c.label}</span>
            ) : (
              <Link href={c.href || "/"} className="hover:text-accent-deep hover:underline">
                {c.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({
  title,
  subtitle,
  crumbs,
  long,
  art = "hive",
  children,
}: {
  title: string;
  subtitle?: string;
  crumbs: Crumb[];
  /** Smaller type for descriptive, sentence-length titles. */
  long?: boolean;
  art?: Drawing;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-line bg-surface-2">
      <div className="mx-auto grid max-w-page items-center gap-10 px-5 py-12 md:grid-cols-[1fr_16rem] md:py-16 lg:grid-cols-[1fr_20rem]">
        <div>
          <Breadcrumbs items={crumbs} />
          <h1 className={`display max-w-3xl ${long ? "text-3xl md:text-[2.75rem]" : "text-4xl md:text-5xl"}`}>{title}</h1>
          {subtitle && <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{subtitle}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        <Wireframe name={art} className="hidden h-56 w-full md:block" />
      </div>
    </div>
  );
}
