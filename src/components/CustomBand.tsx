import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Wireframe } from "./Wireframe";

/** Points visitors who found no matching product to the custom development page. */
export function CustomBand({ className = "mt-4", art }: { className?: string; art?: boolean }) {
  const t = useTranslations("band");
  return (
    <div className={`${className} flex flex-wrap items-center justify-between gap-5 rounded-md bg-navy p-7 text-white md:px-9`}>
      {art && <Wireframe name="project" tone="navy" className="h-52 w-full max-md:hidden" />}
      <div>
        <p className="heading text-2xl">{t("title")}</p>
        <p className="mt-1 text-ice/80">{t("text")}</p>
      </div>
      <Link href="/custom-development" className="rounded bg-accent px-5 py-3 font-medium transition-colors hover:bg-white hover:text-fg">
        {t("cta")}
      </Link>
    </div>
  );
}
