import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { seo } from "@/lib/seo";
import { Section, FeatureGrid, CtaBand, btnGold, btnOutline } from "@/components/site/ui";
import { useCmsContent } from "@/lib/cms-context";
import { contentFromMatches } from "@/lib/cms-display";

export const Route = createFileRoute("/about")({
  head: ({ matches }) => {
    const about = contentFromMatches(matches).about;
    return seo(about.seoTitle, about.seoDescription, "/about", "/images/interior.jpg");
  },
  component: About,
});

function About() {
  const { about, services } = useCmsContent();
  const heroGallery = [
    about.heroImage,
    "/images/home-theater/theater-1.jpg",
    "/images/kitchens/kitchen-1.jpg",
    "/images/wardrobes/wardrobe-1.jpg",
  ];
  const [heroIdx, setHeroIdx] = useState(0);
  const prevHero = () => setHeroIdx((i) => (i - 1 + heroGallery.length) % heroGallery.length);
  const nextHero = () => setHeroIdx((i) => (i + 1) % heroGallery.length);
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <img
          src={heroGallery[heroIdx]}
          alt={about.heroTitle}
          className="absolute inset-0 h-full w-full object-cover transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/60" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12 lg:py-10">
          <div className="space-y-6 lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              About us
            </p>
            <h1 className="font-display text-xl font-bold uppercase leading-[1.15] text-white sm:text-3xl">
              {about.heroTitle}
            </h1>
            <p className="max-w-xl text-sm leading-6 text-white/80 sm:text-base sm:leading-7">
              {about.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/gallery" className={`${btnGold} rounded-full`}>
                Explore Projects
              </Link>
              <Link to="/contact" className={`${btnOutline} rounded-full border-white/30 text-white hover:border-primary`}>
                Book a Consultation
              </Link>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2.5 lg:col-span-5 lg:items-end">
            <div className="relative w-full max-w-xs overflow-hidden rounded-2xl border border-white/20 bg-black/40 shadow-2xl">
              <img
                src={heroGallery[heroIdx]}
                alt={`NIVABHA showcase ${heroIdx + 1}`}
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
          </div>
        </div>
      </section>
      <Section eyebrow="Who we are" title={about.introTitle}>
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-9">
            <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              {about.intro}
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="border border-border bg-card/40 p-6">
                <h3 className="font-display text-xl text-foreground">Our vision</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {about.vision}
                </p>
              </div>
              <div className="border border-primary/50 bg-primary/15 p-6">
                <h3 className="font-display text-xl text-foreground">Our mission</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                  {about.mission}
                </p>
              </div>
              <div className="border border-border bg-card p-6">
                <h3 className="font-display text-xl text-foreground">Design philosophy</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {about.philosophy}
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3">
            <img
              src={services["acoustic-soundproofing"].image}
              alt="NIVABHA acoustic fabric craftsmanship"
              loading="lazy"
              className="h-full min-h-[280px] w-full border border-border object-cover"
            />
          </div>
        </div>
      </Section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-3 lg:col-span-4">
            <p className="eyebrow">Our expertise</p>
            <h2 className="text-3xl leading-tight sm:text-4xl">Disciplines under one roof</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {about.expertise.map((item, i) => (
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
      <Section eyebrow="Process" title="How we work">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {about.process.map((s, n) => (
            <li
              key={s}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-primary/50 font-display text-xs text-primary">
                0{n + 1}
              </span>
              <p className="mt-4 font-display text-base leading-snug [overflow-wrap:anywhere] text-foreground">
                {s}
              </p>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBand />
    </>
  );
}
