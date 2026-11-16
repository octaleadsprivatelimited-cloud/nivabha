import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/site";
import { seo } from "@/lib/seo";
import { PageHero, Section, FeatureGrid, CtaBand } from "@/components/site/ui";

export const Route = createFileRoute("/about")({
  head: () => seo("About NIVABHA – Home Theater & Interior Designers", "Our vision, expertise, design philosophy and installation process for premium home theaters and interiors."),
  component: About,
});

function About() {
  return (
    <>
      <PageHero img={images.theater2} crumb="About" eyebrow="About us" title="Where sound meets craftsmanship" subtitle="A design studio devoted to home cinemas, acoustics and refined interiors." />
      <Section eyebrow="Who we are" title="NIVABHA – Home Theater Acoustic Designers & Interiors">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-6 text-muted-foreground">
            <p>We create home theaters that deliver true cinematic performance, and interiors that carry the same attention to detail into every room of the home.</p>
            <div><h3 className="text-2xl text-foreground">Our vision</h3><p className="mt-2">To make world-class cinema experiences and thoughtfully crafted interiors accessible to every home.</p></div>
            <div><h3 className="text-2xl text-foreground">Our mission</h3><p className="mt-2">To design, engineer and install spaces that sound right, look timeless and last for years.</p></div>
            <div><h3 className="text-2xl text-foreground">Design philosophy</h3><p className="mt-2">Acoustics first, aesthetics always — every material earns its place.</p></div>
          </div>
          <img src={images.acoustic} alt="NIVABHA acoustic fabric craftsmanship" loading="lazy" className="h-full w-full border border-border object-cover" />
        </div>
      </Section>
      <Section eyebrow="Our expertise" title="Disciplines under one roof">
        <FeatureGrid items={[
          { t: "Home theater design", d: "Room layout, screen sizing and seating sightlines." },
          { t: "Acoustic engineering", d: "Absorption, diffusion and soundproofing." },
          { t: "AV integration", d: "Projection, surround sound and calibration." },
          { t: "Interior design", d: "Living, bedroom and luxury interiors." },
          { t: "Modular kitchens", d: "Functional layouts in premium finishes." },
          { t: "Wardrobes", d: "Custom storage designed to fit." },
        ]} />
      </Section>
      <Section eyebrow="Process" title="How we work">
        <ol className="grid gap-6 md:grid-cols-5">
          {["Consultation", "Site survey", "Design & quote", "Installation", "Calibration & handover"].map((s, n) => (
            <li key={s} className="border-t border-primary pt-4"><span className="font-display text-4xl text-gold">{n + 1}</span><p className="mt-2 text-lg">{s}</p></li>
          ))}
        </ol>
      </Section>
      <CtaBand />
    </>
  );
}
