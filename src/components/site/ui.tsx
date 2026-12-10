import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCmsContent } from "@/lib/cms-context";
import { whatsAppHref } from "@/lib/cms-display";
import { WhatsAppIcon } from "./WhatsAppIcon";

export const btnGold =
  "inline-flex min-h-11 items-center justify-center gap-2 bg-gold px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground shadow-gold transition-transform hover:-translate-y-0.5 sm:px-7 sm:tracking-[0.2em]";
export const btnOutline =
  "inline-flex min-h-11 items-center justify-center gap-2 border border-primary px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:px-7 sm:tracking-[0.2em]";

export function PageHero({
  img,
  gallery,
  eyebrow,
  title,
  subtitle,
  crumb,
}: {
  img: string;
  gallery?: string[];
  eyebrow: string;
  title: string;
  subtitle: string;
  crumb: string;
}) {
  const heroGallery = Array.from(
    new Set([img, ...(gallery ?? [])].filter(Boolean)),
  ).slice(0, 4);
  const [heroIdx, setHeroIdx] = useState(0);
  const prevHero = () => setHeroIdx((i) => (i - 1 + heroGallery.length) % heroGallery.length);
  const nextHero = () => setHeroIdx((i) => (i + 1) % heroGallery.length);

  return (
    <section className="relative overflow-hidden border-b border-border pt-14 sm:pt-16">
      <img
        src={heroGallery[heroIdx]}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover transition-all duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/60" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12 lg:py-10">
        <div className="space-y-5 lg:col-span-7">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>{" "}
            / <span className="text-primary">{crumb}</span>
          </nav>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            {eyebrow}
          </p>
          <h1 className="font-display text-xl font-bold uppercase leading-[1.15] text-white sm:text-3xl">
            {title}
          </h1>
          <p className="max-w-xl text-sm leading-6 text-white/80 sm:text-base sm:leading-7">
            {subtitle}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link to="/gallery" className={`${btnGold} rounded-full`}>
              Explore Projects
            </Link>
            <Link
              to="/contact"
              className={`${btnOutline} rounded-full border-white/30 text-white hover:border-primary`}
            >
              Book a Consultation
            </Link>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2.5 lg:col-span-5 lg:items-end">
          <div className="relative w-full max-w-xs overflow-hidden rounded-2xl border border-white/20 bg-black/40 shadow-2xl">
            <img
              src={heroGallery[heroIdx]}
              alt={`${title} showcase ${heroIdx + 1}`}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-black/70 px-2.5 py-1 backdrop-blur-sm">
              <button
                type="button"
                onClick={prevHero}
                aria-label="Previous showcase"
                className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <span className="text-xs font-medium text-white">
                {heroIdx + 1}/{heroGallery.length}
              </span>
              <button
                type="button"
                onClick={nextHero}
                aria-label="Next showcase"
                className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          {heroGallery.length > 1 && (
            <div className="flex w-full max-w-xs flex-col gap-1.5">
              {heroGallery.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setHeroIdx(i)}
                  className={`h-7 w-full overflow-hidden rounded-full border transition-all ${
                    i === heroIdx
                      ? "border-primary ring-2 ring-primary/40"
                      : "border-white/20 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={src}
                    alt={`Thumbnail ${i + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Section({
  eyebrow,
  title,
  children,
  className = "",
}: {
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`mx-auto max-w-7xl px-4 py-10 sm:px-5 sm:py-16 lg:py-20 ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {title && (
        <h2 className="mt-2 mb-6 max-w-3xl text-[clamp(1.85rem,6vw,3rem)] leading-tight [overflow-wrap:anywhere] sm:mt-3 sm:mb-10">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}

export function FeatureGrid({ items }: { items: { t: string; d: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden border border-border bg-border lg:grid-cols-3">
      {items.map((i, n) => (
        <div
          key={i.t}
          className="group min-w-0 bg-background p-3 transition-colors hover:bg-card sm:p-8"
        >
          <span className="font-display text-2xl text-gold sm:text-3xl">
            {String(n + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-2 text-base leading-tight [overflow-wrap:anywhere] transition-colors group-hover:text-primary sm:mt-3 sm:text-2xl">
            {i.t}
          </h3>
          <p className="mt-2 text-xs leading-relaxed [overflow-wrap:anywhere] text-muted-foreground sm:text-sm">
            {i.d}
          </p>
        </div>
      ))}
    </div>
  );
}

export function ImageRow({ imgs }: { imgs: { src: string; alt: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-3">
      {imgs.map((i, index) => (
        <div
          key={`${i.alt}-${index}`}
          className="group min-w-0 overflow-hidden border border-border"
        >
          <img
            src={i.src}
            alt={i.alt}
            loading="lazy"
            width={1600}
            height={1072}
            className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105 md:aspect-[4/3]"
          />
        </div>
      ))}
    </div>
  );
}

export function CtaBand({
  title = "Let's design your dream space",
  service,
}: {
  title?: string;
  service?: string;
}) {
  const { settings } = useCmsContent();
  const msg = service
    ? `Hello ${settings.siteName}, I am interested in your ${service} services. Please share more details.`
    : undefined;
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="flex flex-col items-center rounded-3xl border border-primary/30 bg-gradient-to-br from-card via-card to-primary/10 px-6 py-10 text-center sm:px-12 sm:py-14">
        <p className="eyebrow">Free consultation</p>
        <h2 className="mt-2 max-w-2xl text-[clamp(1.75rem,5vw,2.75rem)] leading-tight">
          {title}
        </h2>
        <div className="mt-6 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
          <Link to="/contact" className={`${btnGold} rounded-full`}>
            Get a Free Consultation
          </Link>
          <a
            href={whatsAppHref(settings, msg)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnOutline} rounded-full`}
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#25d366]">
              <WhatsAppIcon className="h-3.5 w-3.5" />
            </span>{" "}
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export function ReviewCta({ compactOnMobile = false }: { compactOnMobile?: boolean } = {}) {
  const { settings } = useCmsContent();
  return (
    <div
      className={
        compactOnMobile
          ? "flex min-w-0 flex-col items-center gap-2 border border-border p-3 text-center sm:gap-4 sm:p-10"
          : "flex flex-col items-center gap-4 border border-border p-6 text-center sm:p-10"
      }
    >
      <div className="flex gap-1 text-primary">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} size={18} fill="currentColor" />
        ))}
      </div>
      <h3 className={compactOnMobile ? "text-base leading-tight sm:text-3xl" : "text-3xl"}>
        Share Your Experience
      </h3>
      <p
        className={
          compactOnMobile
            ? "max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm"
            : "max-w-md text-sm text-muted-foreground"
        }
      >
        Worked with us? Your feedback helps other families find the right team.
      </p>
      <a
        href={settings.googleReviewUrl}
        target="_blank"
        rel="noreferrer"
        className={
          compactOnMobile
            ? "inline-flex min-h-11 w-full min-w-0 items-center justify-center bg-gold px-2 py-2 text-center text-[0.7rem] font-semibold uppercase leading-snug tracking-[0.04em] [overflow-wrap:anywhere] text-primary-foreground shadow-gold transition-transform hover:-translate-y-0.5 sm:w-auto sm:px-7 sm:py-3 sm:text-xs sm:tracking-[0.2em]"
            : btnGold
        }
      >
        Review Us on Google
      </a>
    </div>
  );
}
