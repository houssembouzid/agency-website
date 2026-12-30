"use client";

import { Link, usePathname } from "@/i18n/navigation";

/** Desktop menu links; the current section is underlined. */
export function NavLinks({ items }: { items: { href: string; label: string }[] }) {
  const path = usePathname();
  return items.map((i) => (
    <Link
      key={i.href}
      href={i.href}
      aria-current={path === i.href ? "page" : path.startsWith(`${i.href}/`) ? "true" : undefined}
      className="flex h-16 items-center whitespace-nowrap border-b-2 border-transparent pt-0.5 transition-colors hover:text-accent-deep aria-[current]:border-accent aria-[current]:text-accent-deep"
    >
      {i.label}
    </Link>
  ));
}
