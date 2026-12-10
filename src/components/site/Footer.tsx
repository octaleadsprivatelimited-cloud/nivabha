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
  "inline-flex min-w-0 items-center py-1 text-sm leading-5 text-muted-foreground [overflow-wrap:anywhere] transition-colors hover:text-primary focus-visible:text-primary";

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
      <li>
        <a href="/sitemap.xml" className={footerLink}>
          Sitemap
        </a>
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
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-5 sm:pt-10">
        <div className="grid gap-6 pb-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 lg:pb-8">
          <div className="max-w-md">
            <Logo />
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-primary">
              Let&apos;s talk about your space
            </p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
              {settings.footerDescription}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border-b border-primary pb-1 text-sm font-semibold text-primary transition-colors hover:text-foreground"
              >
                Start a project <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <div className="flex items-center gap-2 pl-2">
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Instagram size={15} />
                </a>
                <a
                  href={whatsAppHref(settings)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                </a>
                <a
                  href={telephoneHref(settings)}
                  aria-label="Call us"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Phone size={15} />
                </a>
                <a
                  href={`mailto:${settings.email}`}
                  aria-label="Email us"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Mail size={15} />
                </a>
              </div>
            </div>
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

        <div className="flex flex-col gap-2 border-t site-footer-rule py-4 text-xs text-muted-foreground lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>
              © {new Date().getFullYear()} {settings.siteName}. All rights reserved.
            </p>
            <a
              href="https://www.octaleads.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary focus-visible:text-primary"
            >
              Developed by OctaLeads
            </a>
          </div>
          <p className="[overflow-wrap:anywhere]">{settings.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
