import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/site";
import { seo } from "@/lib/seo";
import { contentFromMatches } from "@/lib/cms-display";
import { ServicePage } from "@/components/site/ServicePage";

export const Route = createFileRoute("/modular-kitchens")({
  head: ({ matches }) => {
    const service = contentFromMatches(matches).services["modular-kitchens"];
    return seo(
      service.seoTitle,
      service.seoDescription,
      "/modular-kitchens",
      "/images/kitchen.jpg",
    );
  },
  component: Kitchens,
});

function Kitchens() {
  return (
    <ServicePage
      img="/images/kitchens/kitchen-1.jpg"
      crumb="Kitchens"
      eyebrow="Modular kitchens"
      title="Kitchens Made for Living"
      subtitle="Modern modular kitchens that balance beauty and everyday use."
      introTitle="Layouts for every home"
      intro="Ergonomic planning, durable materials and finishes that last."
      service="Modular Kitchens"
      features={[
        { t: "Modern modular kitchens", d: "Clean lines and smart fittings." },
        { t: "L-shaped kitchens", d: "Efficient corner layouts." },
        { t: "U-shaped kitchens", d: "Maximum counter and storage." },
        { t: "Island kitchens", d: "A social centre for the home." },
        { t: "Contemporary designs", d: "Matte, gloss and wood finishes." },
        { t: "Storage solutions", d: "Tall units, pull-outs and corner systems." },
      ]}
      gallery={[
        { src: "/images/kitchens/kitchen-1.jpg", alt: "Modular Kitchens project by NIVABHA" },
        { src: "/images/kitchens/kitchen-2.jpg", alt: "Modular Kitchens project by NIVABHA" },
        { src: "/images/kitchens/kitchen-3.jpg", alt: "Modular Kitchens project by NIVABHA" },
        { src: "/images/kitchens/kitchen-4.jpg", alt: "Modular Kitchens project by NIVABHA" },
        { src: "/images/kitchens/kitchen-5.jpg", alt: "Modular Kitchens project by NIVABHA" },
      ]}
    />
  );
}
