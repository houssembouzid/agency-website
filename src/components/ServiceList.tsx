import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { serviceSlugs } from "@/lib/site";
import { Wireframe } from "./Wireframe";

/** The five services as full-width rows: drawing, name and summary, what is included. */
export function ServiceList({ headingLevel: Heading = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const t = useTranslations("services");
  return (
    <ul className="border-t border-line">
      {serviceSlugs.map((slug) => (
        <li key={slug} className="border-b border-line">
          <Link
            href={`/services/${slug}`}
            className="group grid items-center gap-x-10 gap-y-6 py-9 sm:grid-cols-[9rem_1fr] md:py-10 lg:grid-cols-[11rem_1.1fr_1fr]"
          >
            <Wireframe name={slug} className="h-28 w-36 transition-transform duration-300 group-hover:-translate-y-1.5 sm:w-full" />
            <div>
              <Heading className="heading text-2xl transition-colors group-hover:text-accent-deep md:text-[1.75rem]">
                {t(`items.${slug}.title`)}
              </Heading>
              <p className="mt-3 max-w-md leading-7 text-muted">{t(`items.${slug}.short`)}</p>
              <span className="mt-4 inline-block text-[15px] font-medium text-accent-deep underline decoration-sky underline-offset-4 group-hover:decoration-accent">
                {t("learnMore")}
              </span>
            </div>
            <ul className="grid gap-2 text-[15px] leading-6 sm:col-start-2 lg:col-start-3">
              {(t.raw(`items.${slug}.points`) as string[]).map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Link>
        </li>
      ))}
    </ul>
  );
}
