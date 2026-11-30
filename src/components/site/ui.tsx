import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Star } from "lucide-react";
import { useCmsContent } from "@/lib/cms-context";
import { whatsAppHref } from "@/lib/cms-display";
import { WhatsAppIcon } from "./WhatsAppIcon";

export const btnGold =
  "inline-flex min-h-11 items-center justify-center gap-2 bg-gold px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground shadow-gold transition-transform hover:-translate-y-0.5 sm:px-7 sm:tracking-[0.2em]";
export const btnOutline =
  "inline-flex min-h-11 items-center justify-center gap-2 border border-primary px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:px-7 sm:tracking-[0.2em]";

export function PageHero({
  img,
  eyebrow,
  title,
  subtitle,
  crumb,
}: {
  img: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  crumb: string;
}) {
  return (
    <section className="relative flex min-h-[28rem] items-end overflow-hidden pt-20 sm:min-h-[34rem] sm:pt-24 lg:min-h-[70vh]">
      <img
        src={img}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover"
        width={1600}
        height={1072}
      />
      <div className="absolute inset-0 bg-veil" />
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-9 animate-rise sm:px-5 sm:pb-16">
        <nav aria-label="Breadcrumb" className="mb-3 text-xs text-muted-foreground sm:mb-4">
          <Link to="/" className="hover:text-primary">
            Home
          </Link>{" "}
          / <span className="text-primary">{crumb}</span>
        </nav>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-2 max-w-3xl text-[clamp(2.3rem,7.5vw,4.5rem)] leading-[1.05] break-words sm:mt-3">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:mt-4 sm:text-lg sm:leading-7">
          {subtitle}
        </p>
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
    <section className="border-y border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-4 py-10 sm:px-5 sm:py-16 lg:flex-row lg:items-center">
        <div>
          <p className="eyebrow">Free consultation</p>
          <h2 className="mt-2 text-[clamp(2rem,6vw,2.75rem)] leading-tight">{title}</h2>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
          <Link to="/contact" className={btnGold}>
            Get a Free Consultation
          </Link>
          <a
            href={whatsAppHref(settings, msg)}
            target="_blank"
            rel="noopener noreferrer"
            className={btnOutline}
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
