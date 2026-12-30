"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { locales } from "@/i18n/routing";

const labels: Record<string, string> = {
  fr: "FR",
  en: "EN",
  ar: "عربي",
};
const names: Record<string, string> = {
  fr: "Français",
  en: "English",
  ar: "العربية",
};

export function LanguageSwitcher() {
  const current = useLocale();
  const pathname = usePathname();
  return (
    <div className="flex items-center gap-0.5 text-xs">
      {locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          hrefLang={l}
          lang={l}
          aria-label={names[l]}
          aria-current={l === current ? "true" : undefined}
          className={`rounded px-2.5 py-1 transition ${l === current ? "bg-surface-2 font-semibold" : "text-muted hover:text-fg"}`}
        >
          {labels[l]}
        </Link>
      ))}
    </div>
  );
}
