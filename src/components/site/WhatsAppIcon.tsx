import glyph from "./whatsapp-glyph.svg";

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return <img src={glyph} alt="" aria-hidden="true" className={className} />;
}
