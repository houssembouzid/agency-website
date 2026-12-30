"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { saveBrief } from "@/lib/brief";
import { serviceSlugs, type ServiceSlug } from "@/lib/site";

/** Hero box: describe a project, then finish the request on the contact page. */
export function BriefBox() {
  const t = useTranslations("hero");
  const s = useTranslations("services.items");
  const locale = useLocale();
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [service, setService] = useState<ServiceSlug | null>(null);

  return (
    // `action` is the no-JavaScript fallback; the textarea has no name, so nothing lands in the URL.
    <form
      action={`/${locale}/contact`}
      onSubmit={(e) => {
        e.preventDefault();
        saveBrief({ message: message.trim(), service });
        router.push("/contact");
      }}
      className="text-fg"
    >
      <div className="rounded-md bg-white p-3 text-start shadow-[0_16px_40px_-24px_rgb(6_36_90/0.35)] focus-within:ring-2 focus-within:ring-sky">
        <label htmlFor="brief" className="sr-only">
          {t("brief.label")}
        </label>
        <textarea
          id="brief"
          rows={3}
          maxLength={5000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t("brief.placeholder")}
          className="w-full resize-none bg-transparent px-4 pt-3 text-base outline-none placeholder:text-muted max-sm:h-32 sm:text-lg"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="rounded bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-deep max-sm:w-full"
          >
            {t("cta1")}
          </button>
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="sr-only">{t("brief.services")}</legend>
        <div className="flex flex-wrap gap-2">
          {serviceSlugs.map((slug) => (
            <button
              key={slug}
              type="button"
              aria-pressed={service === slug}
              onClick={() => setService((v) => (v === slug ? null : slug))}
              className="rounded border border-white/25 px-3.5 text-white py-1.5 text-[13px] font-medium transition hover:border-sky aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-fg"
            >
              {s(`${slug}.title`)}
            </button>
          ))}
        </div>
      </fieldset>
    </form>
  );
}
