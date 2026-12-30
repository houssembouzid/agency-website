"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { takeBrief } from "@/lib/brief";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { CUSTOM_REQUEST, productSlugs, products, serviceSlugs } from "@/lib/site";

const field =
  "w-full rounded border border-line bg-bg px-4 py-3 outline-none transition focus:border-accent aria-[invalid=true]:border-red-600";

export function ContactForm() {
  const t = useTranslations("contact");
  const s = useTranslations("services.items");
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { service: "web-development", website: "" },
  });

  // Read in an effect (not useSearchParams) so the page stays statically rendered.
  useEffect(() => {
    const brief = takeBrief(); // typed in the home page box
    if (brief?.message) setValue("message", brief.message);
    const asked = brief?.service ?? new URLSearchParams(window.location.search).get("product");
    const slug = [CUSTOM_REQUEST, ...serviceSlugs, ...productSlugs].find((x) => x === asked);
    if (slug) setValue("service", slug);
  }, [setValue]);

  async function onSubmit(values: ContactInput) {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
          {t("name")}
        </label>
        <input id="name" autoComplete="name" aria-invalid={!!errors.name} className={field} {...register("name")} />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
          {t("email")}
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          dir="ltr"
          aria-invalid={!!errors.email}
          className={field}
          {...register("email")}
        />
      </div>
      <div>
        <label htmlFor="company" className="mb-1.5 block text-sm font-medium">
          {t("company")}
        </label>
        <input id="company" autoComplete="organization" className={field} {...register("company")} />
      </div>
      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm font-medium">
          {t("service")}
        </label>
        <select id="service" className={field} {...register("service")}>
          <option value={CUSTOM_REQUEST}>{t("custom")}</option>
          {serviceSlugs.map((slug) => (
            <option key={slug} value={slug}>
              {s(`${slug}.title`)}
            </option>
          ))}
          {productSlugs.map((slug) => (
            <option key={slug} value={slug}>
              {products[slug].name}
            </option>
          ))}
          <option value="other">{t("other")}</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          {t("message")}
        </label>
        <textarea id="message" rows={6} aria-invalid={!!errors.message} className={field} {...register("message")} />
      </div>
      {/* Honeypot: hidden from humans, bots tend to fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>
      {Object.keys(errors).length > 0 && (
        <p role="alert" className="text-sm text-red-700">
          {t("invalid")}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded bg-accent px-7 py-3 font-semibold text-white transition hover:bg-accent-deep disabled:opacity-60"
      >
        {isSubmitting ? t("sending") : t("send")}
      </button>
      <div aria-live="polite">
        {status === "ok" && <p className="text-sm text-green-700">{t("success")}</p>}
        {status === "error" && <p className="text-sm text-red-700">{t("error")}</p>}
      </div>
    </form>
  );
}
