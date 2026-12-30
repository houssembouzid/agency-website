import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <section className="mx-auto max-w-xl px-5 py-32 text-center">
      <h1 className="display text-4xl md:text-5xl">{t("title")}</h1>
      <p className="mt-4 text-muted">{t("text")}</p>
      <Link href="/" className="mt-8 inline-block rounded bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-deep">
        {t("home")}
      </Link>
    </section>
  );
}
