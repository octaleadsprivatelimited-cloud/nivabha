import { PageHero, Section, FeatureGrid, ImageRow, CtaBand } from "./ui";
import { EnquiryForm } from "./EnquiryForm";

type Props = {
  img: string; crumb: string; eyebrow: string; title: string; subtitle: string;
  introTitle: string; intro: string; features: { t: string; d: string }[];
  gallery: { src: string; alt: string }[]; service: string; withForm?: boolean; extra?: React.ReactNode;
};

export function ServicePage(p: Props) {
  return (
    <>
      <PageHero img={p.img} crumb={p.crumb} eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />
      <Section eyebrow="What we offer" title={p.introTitle}>
        <p className="mb-12 max-w-3xl text-muted-foreground">{p.intro}</p>
        <FeatureGrid items={p.features} />
      </Section>
      {p.extra}
      <Section eyebrow="Project gallery" title="Recent work">
        <ImageRow imgs={p.gallery} />
      </Section>
      {p.withForm && (
        <Section eyebrow="Enquire" title="Request a site visit">
          <div className="max-w-3xl"><EnquiryForm defaultService={p.service} /></div>
        </Section>
      )}
      <CtaBand service={p.service} />
    </>
  );
}
