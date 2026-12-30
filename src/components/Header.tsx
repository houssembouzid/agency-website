import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

const links = [
  ["services", "/services"],
  ["products", "/products"],
  ["custom", "/custom-development"],
  ["about", "/about"],
  ["blog", "/blog"],
  ["contact", "/contact"],
] as const;

export function Header() {
  const t = useTranslations("nav");
  const items = links.map(([k, href]) => ({ href, label: t(k) }));
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-page items-center gap-4 px-5">
        <Link href="/" aria-label="Emberhive Studio">
          <Logo />
        </Link>
        <nav aria-label="Main" className="ms-6 hidden items-center gap-6 text-[15px] font-medium lg:flex">
          <NavLinks items={items} />
        </nav>
        <div className="ms-auto flex items-center gap-2">
          <LanguageSwitcher />
          <Link
            href="/contact"
            className="hidden whitespace-nowrap rounded bg-accent px-4 py-2 text-[15px] font-medium text-white transition-colors hover:bg-accent-deep lg:inline-block"
          >
            {t("cta")}
          </Link>
          <MobileMenu items={items} label={t("menu")} cta={t("cta")} />
        </div>
      </div>
    </header>
  );
}
