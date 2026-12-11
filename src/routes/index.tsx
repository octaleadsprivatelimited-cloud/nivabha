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
    <section className="relative flex min-h-[32rem] flex-col justify-between overflow-hidden border-b border-border bg-background sm:min-h-[82svh]">
      <div className="absolute inset-0">
        {slides.map((s, n) => (
          <div
            key={n}
            className={`absolute inset-0 transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`}
            aria-hidden={n !== i}
          >
            <img
              src={s.image}
              alt={s.title}
              className="h-full w-full object-cover"
              width={1920}
              height={1088}
              loading={n === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30" />
          </div>
        ))}
      </div>

      <div
        key={i}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-20 pb-8 animate-rise sm:px-6 sm:pt-24"
      >
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">{brand}</p>
        <h1 className="mt-3 max-w-4xl font-display text-[clamp(1.75rem,4.5vw,3.5rem)] font-bold uppercase leading-[1.08] text-white break-words sm:mt-4">
          {slides[i]?.title}
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-white/80 sm:mt-5 sm:text-lg sm:leading-7">
          {slides[i]?.subtitle}
        </p>
        <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
          <Link to="/contact" className={`${btnGold} rounded-full`}>
            Get a Free Consultation
          </Link>
          <Link
            to="/gallery"
            className={`${btnOutline} rounded-full border-white/30 text-white hover:border-primary`}
          >
            Explore Our Projects
          </Link>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 border-t border-white/10 bg-black/40 px-4 py-3 backdrop-blur-md sm:px-6">
        <div className="flex items-center gap-2 overflow-x-auto">
          {slides.map((s, n) => (
            <button
              key={n}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Slide ${n + 1}`}
              aria-current={n === i ? "true" : undefined}
              className={`group relative h-10 w-16 shrink-0 overflow-hidden rounded-lg border transition-all sm:h-12 sm:w-20 ${
                n === i
                  ? "border-primary ring-2 ring-primary/40"
                  : "border-white/20 opacity-60 hover:opacity-100"
              }`}
            >
              <img src={s.image} alt={s.title} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous slide"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:border-primary hover:text-primary"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-xs font-medium text-white/80">
            {i + 1}/{slides.length}
          </span>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next slide"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:border-primary hover:text-primary"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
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
  const featuredProjects = [
    ...projects.filter((project) => project.featured).sort((a, b) => a.sortOrder - b.sortOrder),
    ...projects.filter((project) => !project.featured).sort((a, b) => a.sortOrder - b.sortOrder),
  ].slice(0, 6);
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [featuredPaused, setFeaturedPaused] = useState(false);
  useEffect(() => {
    if (featuredPaused || featuredProjects.length <= 1) return;
    const id = setInterval(() => {
      setFeaturedIdx((i) => (i + 1) % featuredProjects.length);
    }, 4000);
    return () => clearInterval(id);
  }, [featuredPaused, featuredProjects.length]);
  const prevFeatured = () => {
    setFeaturedPaused(true);
    setFeaturedIdx((i) => (i - 1 + featuredProjects.length) % featuredProjects.length);
  };
  const nextFeatured = () => {
    setFeaturedPaused(true);
    setFeaturedIdx((i) => (i + 1) % featuredProjects.length);
  };
  const instagramImages = projects.map((project) => project.image).slice(0, 6);
  return (
    <>
      <Slider slides={home.slides} brand={`${settings.siteName} · ${settings.tagline}`} />
      <Section eyebrow="Recent work" title="Kitchens, Wardrobes & TV Units">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {[
            { src: "/images/kitchens/kitchen-1.jpg", label: "Modular Kitchen", to: "/modular-kitchens" },
            { src: "/images/kitchens/kitchen-2.jpg", label: "Modular Kitchen", to: "/modular-kitchens" },
            { src: "/images/wardrobes/wardrobe-1.jpg", label: "Custom Wardrobe", to: "/wardrobes" },
            { src: "/images/wardrobes/wardrobe-2.jpg", label: "Custom Wardrobe", to: "/wardrobes" },
            { src: "/images/tv-units/tv-unit-1.jpg", label: "TV Unit", to: "/interior-design" },
            { src: "/images/tv-units/tv-unit-2.jpg", label: "Living Room Media Wall", to: "/interior-design" },
            { src: "/images/wardrobes/wardrobe-3.jpg", label: "Sliding Wardrobe", to: "/wardrobes" },
            { src: "/images/kitchens/kitchen-3.jpg", label: "L-Shaped Kitchen", to: "/modular-kitchens" },
          ].map((item) => (
            <Link
              key={item.src}
              to={item.to}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card"
            >
              <img
                src={item.src}
                alt={item.label}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 text-xs font-medium text-white sm:text-sm">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </Section>
      <Section eyebrow="Craftsmanship" title="Materials Used">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5">
          {[
            { src: "/images/materials/basetraps-1.jpg", label: "Bass Traps" },
            { src: "/images/materials/basetraps-2.jpg", label: "Bass Traps" },
            { src: "/images/materials/basetraps-3.jpg", label: "Bass Traps" },
            { src: "/images/materials/basetraps-4.jpg", label: "Bass Traps" },
            { src: "/images/materials/carpets-1.jpg", label: "Acoustic Carpets" },
            { src: "/images/materials/carpets-2.jpg", label: "Acoustic Carpets" },
            { src: "/images/materials/carpets-3.jpg", label: "Acoustic Carpets" },
            { src: "/images/materials/diffusers-1.jpg", label: "Sound Diffusers" },
            { src: "/images/materials/diffusers-2.jpg", label: "Sound Diffusers" },
            { src: "/images/materials/diffusers-3.jpg", label: "Sound Diffusers" },
            { src: "/images/materials/diffusers-4.jpg", label: "Sound Diffusers" },
            { src: "/images/materials/diffusers-5.jpg", label: "Sound Diffusers" },
            { src: "/images/materials/petpanels-1.jpg", label: "PET Acoustic Panels" },
            { src: "/images/materials/petpanels-2.jpg", label: "PET Acoustic Panels" },
            { src: "/images/materials/petpanels-3.jpg", label: "PET Acoustic Panels" },
            { src: "/images/materials/polywool-1.jpg", label: "Polywool Insulation" },
            { src: "/images/materials/polywool-2.jpg", label: "Polywool Insulation" },
            { src: "/images/materials/polywool-3.jpg", label: "Polywool Insulation" },
            { src: "/images/materials/polywool-4.jpg", label: "Polywool Insulation" },
            { src: "/images/materials/wood-wool-board-1.jpg", label: "Wood Wool Board" },
            { src: "/images/materials/wood-wool-board-2.jpg", label: "Wood Wool Board" },
            { src: "/images/materials/wood-wool-board-3.jpg", label: "Wood Wool Board" },
            { src: "/images/materials/wood-wool-board-4.jpg", label: "Wood Wool Board" },
            { src: "/images/materials/wood-wool-board-5.jpg", label: "Wood Wool Board" },
            { src: "/images/materials/wooden-flooring-1.jpg", label: "Wooden Flooring" },
            { src: "/images/materials/wooden-flooring-2.jpg", label: "Wooden Flooring" },
            { src: "/images/materials/wooden-flooring-3.jpg", label: "Wooden Flooring" },
            { src: "/images/materials/wooden-flooring-4.jpg", label: "Wooden Flooring" },
            { src: "/images/materials/wooden-flooring-5.jpg", label: "Wooden Flooring" },
          ].map((item) => (
            <div
              key={item.src}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card"
            >
              <img
                src={item.src}
                alt={item.label}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 text-xs font-medium text-white sm:text-sm">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </Section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="eyebrow">{`About ${settings.siteName}`}</p>
            <h2 className="text-3xl leading-tight sm:text-5xl">{home.introTitle}</h2>
            <p className="text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {home.intro}
            </p>
            <div className="pt-2">
              <Link to="/about" className={`${btnOutline} rounded-full`}>
                Our Story
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border bg-card lg:col-span-5">
            <img
              src="/images/home-theater/theater-1.jpg"
              alt={`About ${settings.siteName}`}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>
      <Section eyebrow="Featured" title={home.sectionTitles.featured} className="pt-0">
        {featuredProjects.length > 0 && (
          <div
            className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10"
            onMouseEnter={() => setFeaturedPaused(true)}
            onMouseLeave={() => setFeaturedPaused(false)}
          >
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card lg:col-span-7">
              <Link to="/gallery" className="group block">
                <img
                  src={featuredProjects[featuredIdx]?.image}
                  alt={featuredProjects[featuredIdx]?.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-24">
                  <span className="text-xs uppercase tracking-widest text-primary">
                    Featured Project
                  </span>
                  <h3 className="mt-1 font-display text-xl text-white sm:text-2xl">
                    {featuredProjects[featuredIdx]?.title}
                  </h3>
                </div>
              </Link>
              <div className="absolute bottom-5 right-5 flex items-center gap-2 rounded-full bg-black/70 px-2.5 py-1 backdrop-blur-sm">
                <button
                  type="button"
                  onClick={prevFeatured}
                  aria-label="Previous featured project"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span className="text-xs font-medium text-white">
                  {featuredIdx + 1}/{featuredProjects.length}
                </span>
                <button
                  type="button"
                  onClick={nextFeatured}
                  aria-label="Next featured project"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div className="divide-y divide-border border-y border-border lg:col-span-5">
              {featuredProjects.map((project, i) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    setFeaturedPaused(true);
                    setFeaturedIdx(i);
                  }}
                  className={`flex w-full items-center justify-between gap-4 px-3 py-3.5 text-left transition-colors ${
                    i === featuredIdx
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-card hover:text-foreground"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-display text-xs tracking-widest opacity-70">
                      0{i + 1}
                    </span>
                    <span className="font-display text-base">{project.title}</span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 opacity-60" />
                </button>
              ))}
            </div>
          </div>
        )}
      </Section>
      <Section eyebrow="Our services" title={home.sectionTitles.services}>
        <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
          {siteServices.map((route) => {
            const service = services[route.to.slice(1) as ServiceSlug];
            return (
              <Link
                key={route.to}
                to={route.to}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:border-primary sm:flex-row"
              >
                <div className="overflow-hidden sm:w-2/5">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="font-display text-lg leading-snug text-foreground group-hover:text-primary sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {service.blurb}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-primary">
                    Explore <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-4">
            <p className="eyebrow">Why NIVABHA</p>
            <h2 className="text-3xl leading-tight sm:text-4xl">{home.sectionTitles.why}</h2>
            <div className="pt-2">
              <Link to="/about" className={`${btnOutline} rounded-full`}>
                About our process
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {home.highlights.map((item, i) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-primary/50 font-display text-xs text-primary">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-lg text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Section eyebrow="Transformation" title={home.sectionTitles.beforeAfter}>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Private Home Theater",
              beforeImage: home.beforeAfter.beforeImage,
              afterImage: home.beforeAfter.afterImage,
            },
            {
              title: "Modular Kitchen",
              beforeImage: "/images/kitchen.jpg",
              afterImage: "/images/kitchens/kitchen-1.jpg",
            },
            {
              title: "Custom Wardrobe",
              beforeImage: "/images/wardrobe.jpg",
              afterImage: "/images/wardrobes/wardrobe-1.jpg",
            },
          ].map((item) => (
            <div key={item.title} className="space-y-3">
              <BeforeAfter beforeImage={item.beforeImage} afterImage={item.afterImage} />
              <h3 className="font-display text-base text-foreground">{item.title}</h3>
            </div>
          ))}
        </div>
      </Section>
      <Section eyebrow="Testimonials" title={home.sectionTitles.testimonials}>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {home.testimonials.length ? (
            home.testimonials.map((item, index) => (
              <blockquote
                key={`${item.name}-${index}`}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-card p-6 text-sm leading-7 [overflow-wrap:anywhere] text-muted-foreground transition-colors hover:border-primary"
              >
                <div>
                  <div className="text-xs tracking-widest text-primary">★★★★★</div>
                  <p className="mt-3">“{item.quote}”</p>
                </div>
                <footer className="mt-6 border-t border-border/60 pt-3 font-display text-sm text-foreground">
                  {item.name}
                </footer>
              </blockquote>
            ))
          ) : (
            <div className="flex min-w-0 items-center rounded-2xl border border-dashed border-border bg-card/50 p-6 text-sm leading-relaxed text-muted-foreground md:col-span-2">
              Client testimonials will appear here. We only publish genuine feedback from our
              customers.
            </div>
          )}
          <ReviewCta />
        </div>
      </Section>
      <Section eyebrow="Instagram" title={`@${settings.instagram}`}>
        <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:grid-cols-6">
          {(instagramImages.length ? instagramImages : Object.values(images))
            .slice(0, 6)
            .map((src, n) => (
              <a
                key={n}
                href={settings.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden border border-border bg-card"
              >
                <img
                  src={src}
                  alt="NIVABHA on Instagram"
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-background/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Instagram size={20} className="text-primary" />
                </div>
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
