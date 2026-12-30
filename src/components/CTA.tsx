import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BOOKING_URL } from "@/lib/site";
import { Wireframe } from "./Wireframe";

const primary = "rounded bg-white px-5 py-3 font-medium text-fg transition-colors hover:bg-ice focus-visible:outline-white";

export function CTA() {
  const t = useTranslations("cta");
  return (
    <section className="mt-16 overflow-hidden bg-accent text-white">
      <div className="mx-auto grid max-w-page items-center gap-10 px-5 md:grid-cols-[1.4fr_1fr]">
        <div className="py-14 md:py-20">
          <h2 className="heading text-4xl md:text-[3.25rem]">{t("title")}</h2>
          <p className="mt-4 max-w-md text-lg leading-8">{t("text")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {BOOKING_URL ? (
              <>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={primary}>
                  {t("book")}
                </a>
                <Link
                  href="/contact"
                  className="rounded border border-white/60 px-5 py-3 font-medium transition-colors hover:bg-white/10 focus-visible:outline-white"
                >
                  {t("contact")}
                </Link>
              </>
            ) : (
              <Link href="/contact" className={primary}>
                {t("book")}
              </Link>
            )}
          </div>
        </div>
        <Wireframe name="live" tone="blue" className="mx-auto hidden h-64 w-full md:block" />
      </div>
    </section>
  );
}
