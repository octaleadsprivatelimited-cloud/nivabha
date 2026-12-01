import { useCmsContent } from "@/lib/cms-context";
import { whatsAppHref } from "@/lib/cms-display";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFab() {
  const { settings } = useCmsContent();
  return (
    <a
      href={whatsAppHref(settings)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${settings.siteName} on WhatsApp`}
      className="whatsapp-fab fixed z-50 grid h-12 w-12 place-items-center rounded-full bg-[#25d366] shadow-[0_8px_28px_rgba(0,0,0,.38)] ring-2 ring-white/20 transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25d366] active:scale-95 sm:h-14 sm:w-14"
    >
      <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
    </a>
  );
}
