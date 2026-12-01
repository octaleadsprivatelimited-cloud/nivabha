import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/site";
import { seo } from "@/lib/seo";
import { contentFromMatches } from "@/lib/cms-display";
import { ServicePage } from "@/components/site/ServicePage";

export const Route = createFileRoute("/home-theater")({
  head: ({ matches }) => {
    const service = contentFromMatches(matches).services["home-theater"];
    return seo(service.seoTitle, service.seoDescription, "/home-theater");
  },
  component: HomeTheater,
});

function HomeTheater() {
  return (
    <ServicePage
      img={images.theater}
      crumb="Home Theater"
      eyebrow="Our signature"
      title="Custom Home Theater Design"
      subtitle="Luxury home cinema rooms designed, engineered and installed end to end."
      introTitle="Every element of your private cinema"
      intro="From the first sketch to final calibration, we handle the acoustics, technology and interiors of your theater."
      service="Home Theater Design"
      features={[
        { t: "Custom theater design", d: "Layouts tailored to your room and viewing habits." },
        { t: "Luxury cinema rooms", d: "Premium finishes, star ceilings and bespoke décor." },
        { t: "Dolby Atmos planning", d: "Speaker placement planned for immersive sound." },
        { t: "Acoustic room treatment", d: "Balanced absorption and diffusion." },
        { t: "Seating arrangements", d: "Tiered seating with ideal sightlines." },
        { t: "Projector & screen installation", d: "Correct throw, size and alignment." },
        { t: "Lighting design", d: "Scene-based ambient and accent lighting." },
        { t: "Soundproofing", d: "Keep the cinema in, the noise out." },
        { t: "Complete installation", d: "Turnkey delivery by one team." },
      ]}
      gallery={[
        { src: images.theater, alt: "Home Theater Design project by NIVABHA" },
        { src: images.theater2, alt: "Home Theater Design project by NIVABHA" },
        { src: images.av, alt: "Home Theater Design project by NIVABHA" },
      ]}
    />
  );
}
