import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/site";
import { seo } from "@/lib/seo";
import { contentFromMatches } from "@/lib/cms-display";
import { ServicePage } from "@/components/site/ServicePage";

export const Route = createFileRoute("/acoustic-soundproofing")({
  head: ({ matches }) => {
    const service = contentFromMatches(matches).services["acoustic-soundproofing"];
    return seo(
      service.seoTitle,
      service.seoDescription,
      "/acoustic-soundproofing",
      "/images/acoustic.jpg",
    );
  },
  component: Acoustic,
});

function Acoustic() {
  return (
    <ServicePage
      img={images.acoustic}
      crumb="Acoustics"
      eyebrow="Acoustic solutions"
      title="Acoustic Fabric & Soundproofing"
      subtitle="Beautiful fabric finishes that quietly control sound."
      introTitle="Treatment that looks as good as it sounds"
      intro="We design acoustic surfaces that blend into your interiors while taming echo and outside noise."
      service="Acoustic Fabric & Soundproofing"
      withForm
      features={[
        { t: "Acoustic fabric panels", d: "Stretched fabric systems in custom sizes." },
        { t: "Wall treatment", d: "Absorption and diffusion for clarity." },
        { t: "Ceiling treatment", d: "Control reflections from above." },
        { t: "Sound absorption", d: "Reduce echo in theaters and living spaces." },
        { t: "Soundproof room design", d: "Isolation for walls, doors and floors." },
        { t: "Fabric colours & materials", d: "A wide palette of textures and tones." },
      ]}
      gallery={[
        { src: images.acoustic, alt: "Acoustic Fabric & Soundproofing project by NIVABHA" },
        { src: images.theater2, alt: "Acoustic Fabric & Soundproofing project by NIVABHA" },
        { src: images.theater, alt: "Acoustic Fabric & Soundproofing project by NIVABHA" },
      ]}
    />
  );
}
