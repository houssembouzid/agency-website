import { useTranslations } from "next-intl";
import { WHATSAPP_NUMBER } from "@/lib/site";

export function WhatsAppButton() {
  const t = useTranslations("topbar");
  if (!WHATSAPP_NUMBER) return null;
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsappLabel")}
      className="fixed bottom-5 end-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg transition hover:scale-105"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.2 14.8l-.3-.2-2.5.7.7-2.4-.2-.3A8 8 0 0 1 12 4zm-3 4c-.3 0-.7.4-.9 1-.3 1 .1 2.300 1.400 3.800 1.500 1.700 3 2.400 4.200 2.500.8.1 1.500-.5 1.700-1.100.1-.3 0-.5-.2-.6l-1.600-.8c-.2-.1-.4 0-.6.200l-.5.600c-.1.100-.3.100-.5 0-.6-.3-1.600-.9-2.200-1.900-.1-.2-.1-.4 0-.5l.4-.5c.1-.2.1-.4 0-.6l-.7-1.600c-.1-.3-.3-.4-.5-.4z" />
      </svg>
    </a>
  );
}
