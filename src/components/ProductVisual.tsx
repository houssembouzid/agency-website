import Image from "next/image";
import { useTranslations } from "next-intl";
import { products, type ProductSlug } from "@/lib/site";

/** Card visual: the product's cover screenshot. */
export function ProductVisual({ slug, sizes }: { slug: ProductSlug; sizes: string }) {
  const t = useTranslations("products.items");
  const { cover } = products[slug];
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
