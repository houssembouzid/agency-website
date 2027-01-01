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
  { name: string; tags: string[]; /** Main screen: cards, share image, and first on the product page. */ cover: string; shots: { id: string; width: number; height: number }[] }
> = {
  caissa: {
    name: "Caissa",
    cover: "sale",
    tags: ["Odoo", "POS", "TND"],
    shots: [
      { id: "sale", width: 1366, height: 850 },
      { id: "payment", width: 1366, height: 850 },
      { id: "credit-limit", width: 1366, height: 850 },
      { id: "customers", width: 1366, height: 850 },
      { id: "receipt", width: 640, height: 832 },
    ],
  },
  quincaillerie: {
    name: "Ma Quincaillerie",
    cover: "dashboard",
    tags: ["Odoo", "POS", "TND"],
    shots: [
      { id: "dashboard", width: 1366, height: 768 },
      { id: "articles", width: 1366, height: 768 },
      { id: "stock", width: 1366, height: 850 },
      { id: "sales", width: 1366, height: 850 },
      { id: "cheques", width: 1366, height: 768 },
      { id: "phone", width: 390, height: 844 },
    ],
  },
  "cabinet-medical": {
    name: "Cabinet Médical",
    cover: "home",
    tags: ["Odoo", "CNAM", "FR / AR"],
    shots: [
      { id: "home", width: 1366, height: 850 },
      { id: "agenda", width: 1366, height: 850 },
      { id: "record", width: 1366, height: 850 },
      { id: "prescriptions", width: 1366, height: 850 },
      { id: "fees", width: 1366, height: 850 },
      { id: "activity", width: 1366, height: 850 },
    ],
  },
  "salle-de-sport": {
    name: "Ma Salle",
    cover: "dashboard",
    tags: ["Odoo", "QR code", "TND"],
    shots: [
      { id: "dashboard", width: 1366, height: 850 },
      { id: "planning", width: 1366, height: 850 },
      { id: "arrears", width: 1366, height: 850 },
      { id: "reminders", width: 1366, height: 850 },
      { id: "member-pass", width: 780, height: 1688 },
    ],
  },
  paieo: {
    name: "Paieo",
    cover: "payslip",
    tags: ["Odoo", "Urssaf", "SEPA"],
    shots: [
      { id: "payslip", width: 1366, height: 850 },
      { id: "run", width: 1366, height: 850 },
      { id: "payslips", width: 1366, height: 850 },
      { id: "rates", width: 1366, height: 850 },
      { id: "exports", width: 1366, height: 850 },
    ],
  },
  paietn: {
    name: "PaieTN",
    cover: "overview",
    tags: ["Odoo", "CNSS", "TEIF"],
    shots: [
      { id: "overview", width: 1366, height: 850 },
      { id: "payslip", width: 1366, height: 850 },
      { id: "run", width: 1366, height: 850 },
      { id: "declarations", width: 1366, height: 850 },
      { id: "rates", width: 1366, height: 850 },
      { id: "payslip-pdf", width: 910, height: 765 },
    ],
  },
};

/** Value sent by the contact form for a custom build (not a service page slug). */
export const CUSTOM_REQUEST = "custom-development";

/** Date of the last real change to page copy. Update it when the content changes: it feeds the sitemap. */
export const CONTENT_UPDATED = "2027-01-01";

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
