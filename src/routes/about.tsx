import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { PageHero, Section, FeatureGrid, CtaBand } from "@/components/site/ui";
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
  return (
    <>
      <PageHero
        img={about.heroImage}
        crumb="About"
        eyebrow="About us"
        title={about.heroTitle}
        subtitle={about.heroSubtitle}
      />
      <Section eyebrow="Who we are" title={about.introTitle}>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-6 text-muted-foreground">
            <p>{about.intro}</p>
            <div>
              <h3 className="text-2xl text-foreground">Our vision</h3>
              <p className="mt-2">{about.vision}</p>
            </div>
            <div>
              <h3 className="text-2xl text-foreground">Our mission</h3>
              <p className="mt-2">{about.mission}</p>
            </div>
            <div>
              <h3 className="text-2xl text-foreground">Design philosophy</h3>
              <p className="mt-2">{about.philosophy}</p>
            </div>
          </div>
          <img
            src={services["acoustic-soundproofing"].image}
            alt="NIVABHA acoustic fabric craftsmanship"
            loading="lazy"
            className="h-full w-full border border-border object-cover"
          />
        </div>
      </Section>
      <Section eyebrow="Our expertise" title="Disciplines under one roof">
        <FeatureGrid
          items={about.expertise.map((item) => ({ t: item.title, d: item.description }))}
        />
      </Section>
      <Section eyebrow="Process" title="How we work">
        <ol className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-5">
          {about.process.map((s, n) => (
            <li key={s} className="min-w-0 border-t border-primary pt-3 sm:pt-4">
              <span className="font-display text-3xl text-gold sm:text-4xl">{n + 1}</span>
              <p className="mt-2 text-base leading-snug [overflow-wrap:anywhere] sm:text-lg">{s}</p>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBand />
    </>
  );
}
