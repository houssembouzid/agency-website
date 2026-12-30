import type { Metadata } from "next";
import { locales, routing } from "@/i18n/routing";
import { SITE_NAME, SITE_URL } from "./site";

const ogLocale: Record<string, string> = {
  fr: "fr_TN",
  en: "en_US",
  ar: "ar_TN",
};

/** Builds per-page metadata with canonical + hreflang alternates. */
export function buildMetadata(opts: {
  locale: string;
  path: string; // "" or "/services/foo", no locale prefix
  title: string;
  description: string;
  type?: "website" | "article";
  image?: { path: string; alt: string }; // 1200x630, defaults to the site image
}): Metadata {
  const { locale, path, description, type = "website" } = opts;
  // Search results cut long titles, so the brand is added only where it fits.
  const branded = `${opts.title} | ${SITE_NAME}`;
  const title = opts.title.includes(SITE_NAME) || branded.length > 65 ? opts.title : branded;
  const url = `${SITE_URL}/${locale}${path}`;
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [l, `${SITE_URL}/${l}${path}`]),
  );
  languages["x-default"] = `${SITE_URL}/${routing.defaultLocale}${path}`;
  const image = {
    url: `${SITE_URL}${opts.image?.path ?? "/opengraph-image"}`,
    width: 1200,
    height: 630,
    alt: opts.image?.alt ?? SITE_NAME,
  };
  return {
    title,
    description,
    // Allow full text snippets and large image previews in search and AI answers
    robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
    alternates: { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type,
      locale: ogLocale[locale],
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export type Qa = { q: string; a: string };

export const faqSchema = (items: Qa[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
});

export const ORGANIZATION = { "@id": `${SITE_URL}/#organization` };
