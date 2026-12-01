import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/site";
import { seo } from "@/lib/seo";
import { contentFromMatches } from "@/lib/cms-display";
import { ServicePage } from "@/components/site/ServicePage";

export const Route = createFileRoute("/audio-video")({
  head: ({ matches }) => {
    const service = contentFromMatches(matches).services["audio-video"];
    return seo(service.seoTitle, service.seoDescription, "/audio-video", "/images/av.jpg");
  },
  component: AudioVideo,
});

function AudioVideo() {
  return (
    <ServicePage
      img={images.av}
      crumb="Audio & Video"
      eyebrow="AV integration"
      title="Audio & Video Solutions"
      subtitle="Picture and sound, selected and tuned for your room."
      introTitle="Complete audio-video integration"
      intro="We recommend, install and calibrate systems to suit your space and budget."
      service="Audio & Video Solutions"
      features={[
        { t: "Projectors", d: "Selected for room size and light control." },
        { t: "Projection screens", d: "Fixed, motorised and acoustically transparent." },
        { t: "Surround sound systems", d: "Immersive multi-channel setups." },
        { t: "AV receivers", d: "The heart of your system, correctly configured." },
        { t: "Speakers", d: "In-wall, in-ceiling and floor-standing." },
        { t: "Audio calibration", d: "Room-tuned for balanced sound." },
        { t: "Video installation", d: "Clean mounting and cable management." },
        { t: "Full integration", d: "One remote, one seamless experience." },
      ]}
      gallery={[
        { src: images.av, alt: "Audio & Video Solutions project by NIVABHA" },
        { src: images.theater, alt: "Audio & Video Solutions project by NIVABHA" },
        { src: images.theater2, alt: "Audio & Video Solutions project by NIVABHA" },
      ]}
    />
  );
}
