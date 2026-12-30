import { useTranslations } from "next-intl";
import { faqSchema, type Qa } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { SectionHeading } from "./SectionHeading";

/** Questions with their structured data. Without props, shows the general questions of the home page. */
export function FAQ({ title, items }: { title?: string; items?: Qa[] }) {
  const t = useTranslations("faq");
  const list = items ?? (t.raw("items") as Qa[]);
  return (
    <section className="mx-auto grid max-w-page gap-10 px-5 py-20 md:py-28 lg:grid-cols-[2fr_3fr]">
      <JsonLd data={{ "@context": "https://schema.org", ...faqSchema(list) }} />
      <SectionHeading title={title ?? t("title")} intro={title ? undefined : t("intro")} />
      <div className="border-t border-line">
        {list.map((i) => (
          <details key={i.q} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold [&::-webkit-details-marker]:hidden">
              {i.q}
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                className="shrink-0 transition-transform group-open:rotate-180"
              >
                <path d="M3 6l5 5 5-5" />
              </svg>
            </summary>
            <p className="pb-5 leading-7 text-muted">{i.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
