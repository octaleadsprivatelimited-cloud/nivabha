import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowUpRight, ChevronDown, Instagram, Mail, Phone, Star } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { services } from "@/lib/site";
import { useCmsContent } from "@/lib/cms-context";
import type { CmsContent, ServiceSlug } from "@/lib/cms-content";
import { telephoneHref, whatsAppHref } from "@/lib/cms-display";

const footerLink =
  "inline-flex min-h-11 min-w-0 items-center text-sm leading-5 text-muted-foreground [overflow-wrap:anywhere] transition-colors hover:text-primary focus-visible:text-primary";

function ExploreLinks() {
  return (
    <ul className="grid grid-cols-2 gap-x-3 lg:block">
      <li>
        <Link to="/" className={footerLink}>
          Home
        </Link>
      </li>
      <li>
        <Link to="/about" className={footerLink}>
          About us
        </Link>
      </li>
      <li>
        <Link to="/gallery" className={footerLink}>
          Projects
        </Link>
      </li>
      <li>
        <Link to="/contact" className={footerLink}>
          Contact
        </Link>
      </li>
    </ul>
  );
}

function ServiceLinks({ cmsServices }: { cmsServices: CmsContent["services"] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 lg:block">
      {services.map((service) => (
        <li key={service.to}>
          <Link to={service.to} className={footerLink}>
            {cmsServices[service.to.slice(1) as ServiceSlug].title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function MobileFooterMenu({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="site-footer-disclosure border-b site-footer-rule last:border-b-0">
      <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary">
        {title}
        <ChevronDown
          size={17}
          className="site-footer-chevron shrink-0 text-primary transition-transform"
          aria-hidden="true"
        />
      </summary>
      <div className="pb-3">{children}</div>
    </details>
  );
}

export function Footer() {
  const { settings, services: cmsServices } = useCmsContent();

  return (
    <footer className="site-footer border-t" aria-label="Site footer">
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-5 sm:pt-14 lg:pt-16">
        <div className="grid gap-8 pb-8 sm:pb-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 lg:pb-12">
          <div className="max-w-md">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground sm:mt-6 sm:leading-7">
              {settings.footerDescription}
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-flex min-h-11 items-center gap-2 border-b border-primary pb-1 text-sm font-semibold text-primary transition-colors hover:text-foreground sm:mt-6"
            >
              Start a project <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="border-t site-footer-rule lg:hidden">
            <MobileFooterMenu title="Explore">
              <nav aria-label="Footer navigation">
                <ExploreLinks />
              </nav>
            </MobileFooterMenu>
            <MobileFooterMenu title="Services">
              <nav aria-label="Footer services">
                <ServiceLinks cmsServices={cmsServices} />
              </nav>
            </MobileFooterMenu>
          </div>

          <nav aria-label="Footer navigation" className="hidden lg:block">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
              Explore
            </h2>
            <ExploreLinks />
          </nav>
          <nav aria-label="Footer services" className="hidden lg:block">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
              Services
            </h2>
            <ServiceLinks cmsServices={cmsServices} />
          </nav>
        </div>

        <div className="grid gap-5 border-y site-footer-rule py-6 sm:gap-8 sm:py-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Let&apos;s talk about your space
            </p>
            <div className="mt-2 flex flex-col gap-1 sm:mt-3 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-2">
              <a
                href={telephoneHref(settings)}
                className="inline-flex min-h-11 items-center gap-3 text-sm text-foreground transition-colors hover:text-primary"
              >
                <Phone size={17} className="shrink-0" aria-hidden="true" />
                {settings.phone}
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="inline-flex min-h-11 items-center gap-3 text-sm text-foreground [overflow-wrap:anywhere] transition-colors hover:text-primary"
              >
                <Mail size={17} className="shrink-0" aria-hidden="true" />
                {settings.email}
              </a>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={whatsAppHref(settings)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="site-footer-pill inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-colors hover:border-[#25d366] hover:text-[#25d366]"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#25d366]">
                <WhatsAppIcon className="h-3.5 w-3.5" />
              </span>{" "}
              WhatsApp
            </a>
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer-pill inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-colors hover:border-primary hover:text-primary"
            >
              <Instagram size={17} aria-hidden="true" /> Instagram
            </a>
            <a
              href={settings.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer-pill inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-colors hover:border-primary hover:text-primary"
            >
              <Star size={17} aria-hidden="true" /> Review us
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 py-5 text-xs text-muted-foreground lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {settings.siteName}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <p className="[overflow-wrap:anywhere]">{settings.tagline}</p>
            <a
              href="https://www.octaleads.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary focus-visible:text-primary"
            >
              Developed by OctaLeads
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
