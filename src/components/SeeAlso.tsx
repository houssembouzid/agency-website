import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Wireframe, type Drawing } from "./Wireframe";
import { productSlugs, products, serviceSlugs, type ProductSlug, type ServiceSlug } from "@/lib/site";

type Target = ProductSlug | ServiceSlug | "products" | "services" | "custom" | "about";

const isProduct = (s: string): s is ProductSlug => (productSlugs as readonly string[]).includes(s);
const isService = (s: string): s is ServiceSlug => (serviceSlugs as readonly string[]).includes(s);

/** Links to related pages, so every page is reachable from the content of others. */
export function SeeAlso({ targets }: { targets: Target[] }) {
  const t = useTranslations();
  const drawing = (k: Target): Drawing => (k === "custom" ? "project" : k === "products" || k === "services" || k === "about" ? "hive" : k);
  const card = (k: Target) => {
    if (isProduct(k)) return { href: `/products/${k}`, title: products[k].name, text: t(`products.items.${k}.summary`) };
    if (isService(k)) return { href: `/services/${k}`, title: t(`services.items.${k}.title`), text: t(`services.items.${k}.short`) };
    if (k === "custom") return { href: "/custom-development", title: t("meta.custom.title"), text: t("band.text") };
    if (k === "about") return { href: "/about", title: t("nav.aboutLink"), text: t("about.subtitle") };
    return { href: `/${k}`, title: t(`${k}.title`), text: t(`${k}.subtitle`) };
  };
  return (
    <section className="mx-auto max-w-page px-5 py-12">
      <h2 className="heading text-3xl md:text-4xl">{t("nav.seeAlso")}</h2>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {targets.map((k) => {
          const c = card(k);
          return (
            <li key={k}>
              <Link
                href={c.href}
                className="block h-full rounded-md border border-line bg-white p-6 transition-colors hover:border-accent hover:bg-surface-2"
              >
                <Wireframe name={drawing(k)} className="mb-6 h-24 w-28" />
                <h3 className="heading text-xl">{c.title}</h3>
                <p className="mt-2 text-sm text-muted">{c.text}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
