"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { saveBrief } from "@/lib/brief";
import { CUSTOM_REQUEST, products, type ProductSlug } from "@/lib/site";

const sectors = ["retail", "hardware", "health", "sport", "hr", "services", "industry", "other"] as const;
const needs = ["sales", "stock", "booking", "customers", "billing", "portal", "mobile", "reports", "connect"] as const;
const starts = ["idea", "excel", "tool", "extend"] as const;
const whens = ["soon", "quarter", "later", "unsure"] as const;

type Sector = (typeof sectors)[number];
type Need = (typeof needs)[number];

/** Product that already covers part of a sector's needs. */
const match: Partial<Record<Sector, ProductSlug>> = {
  retail: "caissa",
  hardware: "quincaillerie",
  health: "cabinet-medical",
  sport: "salle-de-sport",
  hr: "paietn",
};

function Choices<T extends string>({
  legend,
  hint,
  options,
  isOn,
  onPick,
}: {
  legend: string;
  hint?: string;
  options: { value: T; label: string }[];
  isOn: (v: T) => boolean;
  onPick: (v: T) => void;
}) {
  return (
    <fieldset className="border-t border-line pt-6">
      <legend className="float-start w-full text-lg font-semibold">{legend}</legend>
      {hint && <p className="clear-both text-sm text-muted">{hint}</p>}
      <div className="clear-both flex flex-wrap gap-2 pt-3">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={isOn(o.value)}
            onClick={() => onPick(o.value)}
            className="rounded border border-line bg-white px-4 py-2 text-sm font-medium transition hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-white"
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Four questions that become a ready-to-edit message in the contact form. */
export function SolutionBuilder() {
  const t = useTranslations("custom.builder");
  const locale = useLocale();
  const router = useRouter();
  const [sector, setSector] = useState<Sector | null>(null);
  const [picked, setPicked] = useState<Need[]>([]);
  const [start, setStart] = useState<(typeof starts)[number] | null>(null);
  const [when, setWhen] = useState<(typeof whens)[number] | null>(null);

  const product = sector ? match[sector] : undefined;
  const list = new Intl.ListFormat(locale, { type: "conjunction" });
  const lines: [string, string][] = [];
  if (sector) lines.push([t("msg.sector"), t(`sectors.${sector}`)]);
  if (picked.length) lines.push([t("msg.needs"), list.format(needs.filter((n) => picked.includes(n)).map((n) => t(`needsList.${n}`)))]);
  if (start) lines.push([t("msg.start"), t(`starts.${start}`)]);
  if (when) lines.push([t("msg.when"), t(`whens.${when}`)]);

  return (
    <form
      action={`/${locale}/contact`} // no-JavaScript fallback
      onSubmit={(e) => {
        e.preventDefault();
        const message = lines.length ? `${lines.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${t("msg.more")} ` : "";
        saveBrief({ message, service: CUSTOM_REQUEST });
        router.push("/contact");
      }}
      className="mt-10 grid gap-8 lg:grid-cols-[1.7fr_1fr]"
    >
      <div className="grid gap-8">
        <Choices
          legend={t("sector")}
          options={sectors.map((v) => ({ value: v, label: t(`sectors.${v}`) }))}
          isOn={(v) => v === sector}
          onPick={(v) => setSector((c) => (c === v ? null : v))}
        />
        <Choices
          legend={t("needs")}
          hint={t("needsHint")}
          options={needs.map((v) => ({ value: v, label: t(`needsList.${v}`) }))}
          isOn={(v) => picked.includes(v)}
          onPick={(v) => setPicked((c) => (c.includes(v) ? c.filter((x) => x !== v) : [...c, v]))}
        />
        <Choices
          legend={t("start")}
          options={starts.map((v) => ({ value: v, label: t(`starts.${v}`) }))}
          isOn={(v) => v === start}
          onPick={(v) => setStart((c) => (c === v ? null : v))}
        />
        <Choices
          legend={t("when")}
          options={whens.map((v) => ({ value: v, label: t(`whens.${v}`) }))}
          isOn={(v) => v === when}
          onPick={(v) => setWhen((c) => (c === v ? null : v))}
        />
      </div>

      <div className="h-fit rounded-md bg-navy p-7 text-ice lg:sticky lg:top-24">
        <h3 className="heading text-2xl">{t("summary")}</h3>
        <div aria-live="polite">
          {lines.length === 0 ? (
            <p className="mt-3 leading-7 text-ice/75">{t("empty")}</p>
          ) : (
            <dl className="mt-4 space-y-3">
              {lines.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm text-ice/70">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          )}
          {product && (
            <p className="mt-5 border-t border-white/15 pt-4 text-sm leading-6 text-ice/85">
              {t("match", { name: products[product].name })}{" "}
              <Link href={`/products/${product}`} className="font-semibold text-sky underline">
                {t("matchLink", { name: products[product].name })}
              </Link>
            </p>
          )}
        </div>
        <button type="submit" className="mt-6 w-full rounded bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-deep">
          {t("cta")}
        </button>
      </div>
    </form>
  );
}
