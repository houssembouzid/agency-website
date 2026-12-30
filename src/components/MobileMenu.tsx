"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";

export function MobileMenu({ items, label, cta }: { items: { href: string; label: string }[]; label: string; cta: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={label}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded border border-line"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
        </svg>
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-b border-line bg-white p-3 shadow-[0_24px_40px_-20px_rgb(6_36_90/0.3)]"
        >
          <ul className="flex flex-col gap-1">
            {items.map((i) => (
              <li key={i.href}>
                <Link href={i.href} onClick={() => setOpen(false)} className="block rounded px-4 py-3 font-medium hover:bg-surface-2">
                  {i.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 block rounded bg-accent px-4 py-3 text-center font-semibold text-white"
              >
                {cta}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
