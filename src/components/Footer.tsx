import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "./Logo";
import { CONTACT_FORM_ON, PHONE_DISPLAY, WHATSAPP_NUMBER, productSlugs, products, serviceSlugs } from "@/lib/site";

export function Footer() {
  const t = useTranslations("footer");
  const n = useTranslations("nav");
  const s = useTranslations("services.items");
  const w = useTranslations("topbar");

  const columns = [
    {
      title: n("services"),
      links: serviceSlugs.map((slug) => ({ href: `/services/${slug}`, label: s(`${slug}.title`) })),
    },
    {
      title: n("products"),
      links: productSlugs.map((slug) => ({ href: `/products/${slug}`, label: products[slug].name })),
    },
    {
      title: t("company"),
      links: [
        { href: "/custom-development", label: n("custom") },
        ...(["about", "blog", "contact"] as const).map((k) => ({ href: `/${k}`, label: n(k) })),
      ],
    },
  ];

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-page gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-white/70">{t("tagline")}</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="mb-4 text-sm font-medium text-white">{column.title}</h2>
            <ul className="space-y-2.5 text-sm text-white/70">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="text-sm text-white/70">
          <h2 className="mb-4 text-sm font-medium text-white">{t("contact")}</h2>
          {CONTACT_FORM_ON && (
            <p>
              <Link href="/contact" className="hover:text-white">
                {t("write")}
              </Link>
            </p>
          )}
          {WHATSAPP_NUMBER && (
            <p className="mt-2.5">
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {w("whatsapp")} <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
            </p>
          )}
          <p className="mt-2.5">{t("location")}</p>
        </div>
      </div>
      <div className="border-t border-white/15 py-5 text-center text-xs text-white/70">
        © {new Date().getFullYear()} Emberhive Studio. {t("rights")}
      </div>
    </footer>
  );
}
