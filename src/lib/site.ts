export const SITE_NAME = "Emberhive Studio";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://emberhive.studio"
).replace(/\/$/, "");
/** Contact form and the project boxes that feed it. Off until NEXT_PUBLIC_CONTACT_FORM is "on". */
export const CONTACT_FORM_ON = process.env.NEXT_PUBLIC_CONTACT_FORM === "on";
/** Online calendar. While unset, booking buttons lead to the contact page instead. */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL ?? "";

export const serviceSlugs = [
  "web-development",
  "product-development",
  "product-launch",
  "consulting",
  "freelance",
] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export const productSlugs = [
  "caissa",
  "quincaillerie",
  "cabinet-medical",
  "salle-de-sport",
  "paietn",
  "paieo",
] as const;
export type ProductSlug = (typeof productSlugs)[number];

export const products: Record<
  ProductSlug,
  { name: string; tags: string[]; /** Clearest screenshot, used on cards. */ cover?: string; shots: { id: string; width: number; height: number }[] }
> = {
  caissa: {
    name: "Caissa",
    cover: "sale",
    tags: ["Odoo", "POS", "TND"],
    shots: [
      { id: "sale", width: 1366, height: 850 },
      { id: "credit-limit", width: 1366, height: 850 },
      { id: "customers", width: 1366, height: 850 },
      { id: "receipt", width: 640, height: 1019 },
    ],
  },
  quincaillerie: {
    name: "Ma Quincaillerie",
    cover: "articles",
    tags: ["Odoo", "POS", "TND"],
    shots: [
      { id: "articles", width: 1280, height: 796 },
      { id: "sales", width: 1280, height: 796 },
    ],
  },
  "cabinet-medical": {
    name: "Cabinet Médical",
    cover: "agenda",
    tags: ["Odoo", "CNAM", "FR / AR"],
    shots: [
      { id: "home", width: 1280, height: 590 },
      { id: "agenda", width: 1280, height: 796 },
      { id: "fees", width: 1280, height: 796 },
    ],
  },
  "salle-de-sport": {
    name: "Ma Salle",
    cover: "dashboard",
    tags: ["Odoo", "QR code", "TND"],
    shots: [
      { id: "dashboard", width: 1280, height: 796 },
      { id: "planning", width: 1280, height: 796 },
    ],
  },
  paieo: { name: "Paieo", tags: ["Odoo", "Urssaf", "SEPA"], shots: [] },
  paietn: {
    name: "PaieTN",
    cover: "payslip",
    tags: ["Odoo", "CNSS", "TEIF"],
    shots: [
      { id: "payslip-pdf", width: 910, height: 765 },
      { id: "payslip", width: 1262, height: 535 },
      { id: "rates", width: 1262, height: 565 },
    ],
  },
};

/** Value sent by the contact form for a custom build (not a service page slug). */
export const CUSTOM_REQUEST = "custom-development";

/** Date of the last real change to page copy. Update it when the content changes: it feeds the sitemap. */
export const CONTENT_UPDATED = "2026-12-30";

export const staticPaths = [
  "",
  "/services",
  "/products",
  "/custom-development",
  "/about",
  "/blog",
  "/contact",
] as const;

/** Digits only, international format, e.g. "21612345678". Leave unset to hide phone/WhatsApp UI. */
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP ?? "";
export const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "";
