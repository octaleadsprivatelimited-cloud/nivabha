import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/site";
import { seo } from "@/lib/seo";
import { contentFromMatches } from "@/lib/cms-display";
import { ServicePage } from "@/components/site/ServicePage";

export const Route = createFileRoute("/interior-design")({
  head: ({ matches }) => {
    const service = contentFromMatches(matches).services["interior-design"];
    return seo(
      service.seoTitle,
      service.seoDescription,
      "/interior-design",
      "/images/interior.jpg",
    );
  },
  component: Interior,
});

function Interior() {
  return (
    <ServicePage
      img={images.interior}
      crumb="Interiors"
      eyebrow="Interior design"
      title="Interiors with Quiet Luxury"
      subtitle="Residential spaces shaped by light, texture and comfort."
      introTitle="Complete residential interiors"
      intro="Thoughtful layouts and premium materials for every room of your home."
      service="Interior Design"
      features={[
        { t: "Residential interiors", d: "Whole-home design and execution." },
        { t: "Living rooms", d: "Warm, social spaces built around you." },
        { t: "Bedrooms", d: "Calm, restful and well-organised." },
        { t: "Luxury interiors", d: "Rich materials and bespoke detailing." },
        { t: "False ceilings", d: "Layered ceilings with cove lighting." },
        { t: "Lighting design", d: "Ambient, task and accent layers." },
        { t: "Wall panels", d: "Wood, fabric and textured panels." },
      ]}
      gallery={[
        { src: "/images/tv-units/tv-unit-1.jpg", alt: "TV Unit project by NIVABHA" },
        { src: "/images/tv-units/tv-unit-2.jpg", alt: "TV Unit project by NIVABHA" },
        { src: images.interior, alt: "Interior Design project by NIVABHA" },
        { src: images.theater2, alt: "Interior Design project by NIVABHA" },
        { src: images.wardrobe, alt: "Interior Design project by NIVABHA" },
      ]}
    />
  );
}
