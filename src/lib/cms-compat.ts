import { defaultContent, type CmsContent } from "./cms-content";
import { cmsContentSchema } from "./cms-schema";

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

/** Fill fields introduced after a document was published without replacing edited values. */
export function parseCmsContent(value: unknown): CmsContent | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const stored = record(value);
  const home = record(stored["home"]);
  const merged = {
    ...defaultContent,
    ...stored,
    settings: { ...defaultContent.settings, ...record(stored["settings"]) },
    home: {
      ...defaultContent.home,
      ...home,
      sectionTitles: { ...defaultContent.home.sectionTitles, ...record(home["sectionTitles"]) },
      beforeAfter: { ...defaultContent.home.beforeAfter, ...record(home["beforeAfter"]) },
    },
    about: { ...defaultContent.about, ...record(stored["about"]) },
    services: { ...defaultContent.services, ...record(stored["services"]) },
    gallery: { ...defaultContent.gallery, ...record(stored["gallery"]) },
    contact: { ...defaultContent.contact, ...record(stored["contact"]) },
  };
  const parsed = cmsContentSchema.safeParse(merged);
  return parsed.success ? (parsed.data as CmsContent) : null;
}
