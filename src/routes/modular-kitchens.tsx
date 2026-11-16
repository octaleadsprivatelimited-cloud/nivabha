import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/site";
import { seo } from "@/lib/seo";
import { ServicePage } from "@/components/site/ServicePage";

export const Route = createFileRoute("/modular-kitchens")({
  head: () => seo("Modular Kitchens – L, U & Island Kitchens | NIVABHA", "Modern modular kitchens in L-shaped, U-shaped and island layouts with smart storage and premium finishes."),
  component: Kitchens,
});

function Kitchens() {
  return (
    <ServicePage img={images.kitchen} crumb="Kitchens" eyebrow="Modular kitchens" title="Kitchens Made for Living" subtitle="Modern modular kitchens that balance beauty and everyday use."
      introTitle="Layouts for every home" intro="Ergonomic planning, durable materials and finishes that last." service="Modular Kitchens"
      features={[
        { t: "Modern modular kitchens", d: "Clean lines and smart fittings." },
        { t: "L-shaped kitchens", d: "Efficient corner layouts." },
        { t: "U-shaped kitchens", d: "Maximum counter and storage." },
        { t: "Island kitchens", d: "A social centre for the home." },
        { t: "Contemporary designs", d: "Matte, gloss and wood finishes." },
        { t: "Storage solutions", d: "Tall units, pull-outs and corner systems." },
      ]}
      gallery={[{ src: images.kitchen, alt: "Modular Kitchens project by NIVABHA" }, { src: images.interior, alt: "Modular Kitchens project by NIVABHA" }, { src: images.wardrobe, alt: "Modular Kitchens project by NIVABHA" }]}
    />
  );
}
