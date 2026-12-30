import Image from "next/image";
import { useTranslations } from "next-intl";
import { products, type ProductSlug } from "@/lib/site";

/** Drawn payslip, used for a product that has no screenshot yet. */
function PayslipMock() {
  const t = useTranslations("products.mock");
  const rows = [
    [t("gross"), "2 500,00 €"],
    [t("contributions"), "− 545,30 €"],
    [t("social"), "1 954,70 €"],
    [t("tax"), "− 92,10 €"],
  ];
  return (
    <div className="relative flex h-full min-h-64 flex-col justify-center overflow-hidden bg-surface-2 p-5">
      <div className="rounded bg-white p-4 text-sm shadow-[0_16px_40px_-24px_rgb(6_36_90/0.35)]">
        <p className="font-semibold">{t("title")}</p>
        <dl className="mt-3 space-y-2">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-3 border-b border-line pb-2">
              <dt className="text-muted">{label}</dt>
              <dd dir="ltr" className="whitespace-nowrap">
                {value}
              </dd>
            </div>
          ))}
          <div className="flex justify-between gap-3 font-semibold text-accent-deep">
            <dt>{t("net")}</dt>
            <dd dir="ltr" className="whitespace-nowrap">
              1 862,60 €
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-[11px] text-muted">{t("note")}</p>
      </div>
    </div>
  );
}

/** Card visual: the product's cover screenshot, or a drawing when there is none. */
export function ProductVisual({ slug, sizes }: { slug: ProductSlug; sizes: string }) {
  const t = useTranslations("products.items");
  const { cover } = products[slug];
  if (!cover) return <PayslipMock />;
  return (
    <div className="relative h-full min-h-64 overflow-hidden bg-surface-2">
      <Image
        src={`/products/${slug}/${cover}.webp`}
        alt={t(`${slug}.shots.${cover}`)}
        fill
        sizes={sizes}
        className="object-cover object-left-top"
      />
    </div>
  );
}
