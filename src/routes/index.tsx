import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Instagram } from "lucide-react";
import { images, services as siteServices } from "@/lib/site";
import { useCmsContent } from "@/lib/cms-context";
import type { CmsSlide, ServiceSlug } from "@/lib/cms-content";
import { contentFromMatches, whatsAppHref } from "@/lib/cms-display";
import { seo } from "@/lib/seo";
import {
  Section,
  FeatureGrid,
  CtaBand,
  ReviewCta,
  btnGold,
  btnOutline,
} from "@/components/site/ui";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

export const Route = createFileRoute("/")({
  head: ({ matches }) => {
    const home = contentFromMatches(matches).home;
    return seo(home.seoTitle, home.seoDescription, "/");
  },
  component: Index,
});

function Slider({ slides, brand }: { slides: CmsSlide[]; brand: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);
  const go = (d: number) => setI((x) => (x + d + slides.length) % slides.length);
  return (
    <section className="relative overflow-hidden bg-background sm:min-h-[clamp(35rem,80svh,44rem)]">
      <div className="relative aspect-[3/2] w-full bg-[#15120f] sm:absolute sm:inset-0 sm:aspect-auto">
        {slides.map((s, n) => (
          <div
            key={n}
            className={`absolute inset-0 transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`}
            aria-hidden={n !== i}
          >
            <img
              src={s.image}
              alt={s.title}
              className="h-full w-full object-contain sm:object-cover"
              width={1920}
              height={1088}
              loading={n === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 hidden bg-veil sm:block" />
          </div>
        ))}
      </div>
      <div className="relative z-10 mx-auto flex w-fit max-w-full items-center gap-1 overflow-x-auto px-4 pt-2 sm:absolute sm:bottom-8 sm:left-1/2 sm:-translate-x-1/2 sm:gap-2 sm:overflow-visible sm:px-0 sm:pt-0">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous slide"
          className="grid h-11 w-11 shrink-0 place-items-center text-primary"
        >
          <ChevronLeft />
        </button>
        {slides.map((_, n) => (
          <button
            type="button"
            key={n}
            onClick={() => setI(n)}
            aria-label={`Slide ${n + 1}`}
            aria-current={n === i ? "true" : undefined}
            className="grid h-11 w-7 shrink-0 place-items-center sm:w-9"
          >
            <span
              className={`block h-0.5 w-full transition-colors ${n === i ? "bg-primary" : "bg-muted-foreground"}`}
            />
          </button>
        ))}
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next slide"
          className="grid h-11 w-11 shrink-0 place-items-center text-primary"
        >
          <ChevronRight />
        </button>
      </div>
      <div
        key={i}
        className="relative mx-auto flex max-w-7xl flex-col justify-end px-4 pt-7 pb-3 animate-rise sm:min-h-[clamp(35rem,80svh,44rem)] sm:px-5 sm:pt-24 sm:pb-28"
      >
        <p className="eyebrow">{brand}</p>
        <h1 className="mt-3 max-w-4xl text-[clamp(2.25rem,8vw,6rem)] leading-[1.04] break-words sm:mt-4">
          {slides[i]?.title}
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:mt-5 sm:text-lg sm:leading-7">
          {slides[i]?.subtitle}
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
          <Link to="/contact" className={btnGold}>
            Get a Free Consultation
          </Link>
          <Link to="/gallery" className={btnOutline}>
            Explore Our Projects
          </Link>
        </div>
      </div>
    </section>
  );
}

function BeforeAfter({ beforeImage, afterImage }: { beforeImage: string; afterImage: string }) {
  const [v, setV] = useState(50);
  return (
    <div className="relative aspect-[4/3] overflow-hidden border border-border select-none sm:aspect-[16/9]">
      <img
        src={afterImage}
        alt="After: finished NIVABHA home theater"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${v}%` }}>
        <img
          src={beforeImage}
          alt="Before: untreated room"
          className="h-full w-full max-w-none object-cover grayscale brightness-50"
          style={{ width: `${10000 / v}%` }}
          loading="lazy"
        />
      </div>
      <div className="absolute inset-y-0 w-0.5 bg-primary" style={{ left: `${v}%` }} />
      <span className="absolute left-4 top-4 eyebrow">Before</span>
      <span className="absolute right-4 top-4 eyebrow">After</span>
      <input
        type="range"
        min={5}
        max={95}
        value={v}
        onChange={(e) => setV(+e.target.value)}
        aria-label="Compare before and after"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}

function Index() {
  const { home, settings, services, projects } = useCmsContent();
  const featuredProjects = projects
    .filter((project) => project.featured)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, 3);
  const instagramImages = projects.map((project) => project.image).slice(0, 6);
  return (
    <>
      <Slider slides={home.slides} brand={`${settings.siteName} · ${settings.tagline}`} />
      <Section eyebrow={`About ${settings.siteName}`} title={home.introTitle}>
        <div className="grid gap-6 md:grid-cols-2 md:gap-10">
          <p className="text-muted-foreground">{home.intro}</p>
          <div>
            <Link to="/about" className={btnOutline}>
              Our Story
            </Link>
          </div>
        </div>
      </Section>
      <Section eyebrow="Featured" title={home.sectionTitles.featured} className="pt-0">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
          {featuredProjects.map((project, n) => (
            <Link
              key={project.id}
              to="/gallery"
              className={`group relative min-w-0 overflow-hidden border border-border ${n === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className={`aspect-square h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${n === 0 ? "lg:aspect-auto" : "lg:aspect-[4/3]"}`}
              />
              <div className="absolute inset-0 bg-veil opacity-70" />
              <span className="absolute bottom-2 left-2 right-2 font-display text-sm leading-tight [overflow-wrap:anywhere] sm:bottom-5 sm:left-5 sm:right-5 sm:text-2xl">
                {project.title}
              </span>
            </Link>
          ))}
        </div>
      </Section>
      <Section eyebrow="Our services" title={home.sectionTitles.services}>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-6">
          {siteServices.map((route) => {
            const service = services[route.to.slice(1) as ServiceSlug];
            return (
              <Link
                key={route.to}
                to={route.to}
                className="group min-w-0 border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary hover:shadow-gold"
              >
                <div className="overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 sm:p-6">
                  <h3 className="text-base leading-tight [overflow-wrap:anywhere] group-hover:text-primary sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed [overflow-wrap:anywhere] text-muted-foreground sm:text-sm">
                    {service.blurb}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>
      <Section eyebrow="Why NIVABHA" title={home.sectionTitles.why}>
        <FeatureGrid
          items={home.highlights.map((item) => ({ t: item.title, d: item.description }))}
        />
      </Section>
      <Section eyebrow="Transformation" title={home.sectionTitles.beforeAfter}>
        <BeforeAfter {...home.beforeAfter} />
      </Section>
      <Section eyebrow="Testimonials" title={home.sectionTitles.testimonials}>
        <div className="grid grid-cols-2 gap-3 sm:gap-6">
          {home.testimonials.length ? (
            home.testimonials.map((item, index) => (
              <blockquote
                key={`${item.name}-${index}`}
                className="min-w-0 border border-border p-3 text-xs leading-relaxed [overflow-wrap:anywhere] text-muted-foreground sm:p-8 sm:text-sm sm:leading-7"
              >
                <p>“{item.quote}”</p>
                <footer className="mt-3 text-primary sm:mt-4">— {item.name}</footer>
              </blockquote>
            ))
          ) : (
            <div className="min-w-0 border border-dashed border-border p-3 text-xs leading-relaxed text-muted-foreground sm:p-8 sm:text-sm">
              Client testimonials will appear here. We only publish genuine feedback from our
              customers.
            </div>
          )}
          <ReviewCta compactOnMobile />
        </div>
      </Section>
      <Section eyebrow="Instagram" title={`@${settings.instagram}`}>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {(instagramImages.length ? instagramImages : Object.values(images))
            .slice(0, 6)
            .map((src, n) => (
              <a
                key={n}
                href={settings.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group overflow-hidden"
              >
                <img
                  src={src}
                  alt="NIVABHA on Instagram"
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform group-hover:scale-110"
                />
              </a>
            ))}
        </div>
        <div className="mt-6 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
          <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className={btnOutline}>
            <Instagram size={16} /> Follow us
          </a>
          <a
            href={whatsAppHref(settings)}
            target="_blank"
            rel="noopener noreferrer"
            className={btnOutline}
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#25d366]">
              <WhatsAppIcon className="h-3.5 w-3.5" />
            </span>{" "}
            WhatsApp us
          </a>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
