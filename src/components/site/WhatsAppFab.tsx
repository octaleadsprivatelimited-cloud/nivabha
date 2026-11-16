import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";
export function WhatsAppFab() {
  return (
    <a href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-background shadow-lg transition-transform hover:scale-110">
      <MessageCircle size={28} />
    </a>
  );
}
