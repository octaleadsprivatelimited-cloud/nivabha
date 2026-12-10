import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/site";
import { seo } from "@/lib/seo";
import { contentFromMatches } from "@/lib/cms-display";
import { ServicePage } from "@/components/site/ServicePage";

export const Route = createFileRoute("/wardrobes")({
  head: ({ matches }) => {
    const service = contentFromMatches(matches).services["wardrobes"];
    return seo(service.seoTitle, service.seoDescription, "/wardrobes", "/images/wardrobe.jpg");
  },
  component: Wardrobes,
});

function Wardrobes() {
  return (
    <ServicePage
      img="/images/wardrobes/wardrobe-1.jpg"
      crumb="Wardrobes"
      eyebrow="Wardrobes"
      title="Wardrobes, Made to Measure"
      subtitle="Storage designed around your space and your wardrobe."
      introTitle="Storage that fits perfectly"
      intro="Custom internal layouts with finishes that match your interiors."
      service="Wardrobes"
      features={[
        { t: "Sliding wardrobes", d: "Space-saving with smooth glides." },
        { t: "Hinged wardrobes", d: "Classic, versatile and accessible." },
        { t: "Walk-in wardrobes", d: "Boutique-style dressing rooms." },
        { t: "Customised storage", d: "Drawers, lofts and accessories." },
        { t: "Modern designs", d: "Glass, lacquer and wood fronts." },
        { t: "Materials & finishes", d: "Laminates, veneers and acrylics." },
      ]}
      gallery={[
        { src: "/images/wardrobes/wardrobe-1.jpg", alt: "Wardrobes project by NIVABHA" },
        { src: "/images/wardrobes/wardrobe-2.jpg", alt: "Wardrobes project by NIVABHA" },
        { src: "/images/wardrobes/wardrobe-3.jpg", alt: "Wardrobes project by NIVABHA" },
        { src: "/images/wardrobes/wardrobe-4.jpg", alt: "Wardrobes project by NIVABHA" },
        { src: "/images/wardrobes/wardrobe-5.jpg", alt: "Wardrobes project by NIVABHA" },
        { src: "/images/wardrobes/wardrobe-6.jpg", alt: "Wardrobes project by NIVABHA" },
        { src: "/images/wardrobes/wardrobe-7.jpg", alt: "Wardrobes project by NIVABHA" },
        { src: "/images/wardrobes/wardrobe-8.jpg", alt: "Wardrobes project by NIVABHA" },
        { src: "/images/wardrobes/wardrobe-9.jpg", alt: "Wardrobes project by NIVABHA" },
        { src: "/images/wardrobes/wardrobe-10.jpg", alt: "Wardrobes project by NIVABHA" },
        { src: "/images/wardrobes/wardrobe-11.jpg", alt: "Wardrobes project by NIVABHA" },
        { src: "/images/wardrobes/wardrobe-12.jpg", alt: "Wardrobes project by NIVABHA" },
      ]}
    />
  );
}
