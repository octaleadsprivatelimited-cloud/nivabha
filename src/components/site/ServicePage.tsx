import { PageHero, Section, FeatureGrid, ImageRow, CtaBand } from "./ui";
import { EnquiryForm } from "./EnquiryForm";
import { useRouterState } from "@tanstack/react-router";
import { useCmsContent } from "@/lib/cms-context";
import type { ServiceSlug } from "@/lib/cms-content";

type Props = {
  img: string;
  crumb: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  introTitle: string;
  intro: string;
  features: { t: string; d: string }[];
  gallery: { src: string; alt: string }[];
  service: string;
  withForm?: boolean;
  extra?: React.ReactNode;
};

export function ServicePage(p: Props) {
  const { services } = useCmsContent();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const cmsService = services[pathname.slice(1) as ServiceSlug];
  const features =
    cmsService?.features.map((item) => ({ t: item.title, d: item.description })) ?? p.features;
  const gallery =
    cmsService?.gallery.map((item) => ({ src: item.image, alt: item.alt })) ?? p.gallery;
  const service = cmsService?.title ?? p.service;
  return (
    <>
      <PageHero
        img={cmsService?.image ?? p.img}
        gallery={gallery.map((g) => g.src)}
        crumb={p.crumb}
        eyebrow={p.eyebrow}
        title={cmsService?.heroTitle ?? p.title}
        subtitle={cmsService?.heroSubtitle ?? p.subtitle}
      />
      {p.extra}
      <Section eyebrow="Project gallery" title="Recent work">
        <ImageRow imgs={gallery} />
      </Section>
      {p.withForm && (
        <Section eyebrow="Enquire" title="Request a site visit">
          <div className="max-w-3xl">
            <EnquiryForm defaultService={service} />
          </div>
        </Section>
      )}
      <CtaBand service={service} />
    </>
  );
}
