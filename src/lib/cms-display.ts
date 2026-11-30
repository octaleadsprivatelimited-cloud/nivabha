import { defaultContent, type CmsContent } from "./cms-content";

export function contentFromMatches(
  matches: Array<{ routeId: string; loaderData?: unknown }>,
): CmsContent {
  const content = matches.find((match) => match.routeId === "__root__")?.loaderData;
  return (content as CmsContent | undefined) ?? defaultContent;
}

export function phoneDigits(settings: CmsContent["settings"]) {
  const digits = settings.phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
}

export function whatsAppHref(settings: CmsContent["settings"], message = settings.whatsappMessage) {
  return `https://wa.me/${phoneDigits(settings)}?text=${encodeURIComponent(message)}`;
}

export function telephoneHref(settings: CmsContent["settings"]) {
  return `tel:+${phoneDigits(settings)}`;
}
