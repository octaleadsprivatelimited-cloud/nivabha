import { createFileRoute } from "@tanstack/react-router";
import { Clock, Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { contact, images, waLink } from "@/lib/site";
import { seo } from "@/lib/seo";
import { PageHero, Section, ReviewCta } from "@/components/site/ui";
import { EnquiryForm } from "@/components/site/EnquiryForm";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact NIVABHA – Free Home Theater Consultation", "Call, WhatsApp or email NIVABHA for a free home theater, acoustic or interior design consultation."),
  component: Contact,
});

function Contact() {
  const rows = [
    { icon: Phone, label: "Call", value: `+91 ${contact.phone}`, href: `tel:+91${contact.phone}` },
    { icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: waLink() },
    { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: Instagram, label: "Instagram", value: `@${contact.instagram}`, href: contact.instagramUrl },
    { icon: Clock, label: "Hours", value: contact.hours },
  ];
  return (
    <>
      <PageHero img={images.interior} crumb="Contact" eyebrow="Contact us" title="Let's talk about your space" subtitle="Book a free consultation for your home theater or interiors." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            {rows.map(({ icon: I, label, value, href }) => {
              const inner = (<><I className="text-primary" size={22} /><div><p className="eyebrow">{label}</p><p className="mt-1 text-lg">{value}</p></div></>);
              return href
                ? <a key={label} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-4 border border-border p-5 transition-colors hover:border-primary">{inner}</a>
                : <div key={label} className="flex items-center gap-4 border border-border p-5">{inner}</div>;
            })}
          </div>
          <div>
            <h2 className="mb-6 text-4xl">Consultation request</h2>
            <EnquiryForm />
          </div>
        </div>
      </Section>
      <Section eyebrow="Find us" title="Visit our studio" className="pt-0">
        <iframe title="NIVABHA location" src="https://www.google.com/maps?q=NIVABHA%20Home%20Theaters&output=embed" loading="lazy" className="h-96 w-full border border-border grayscale" />
      </Section>
      <Section className="pt-0"><ReviewCta /></Section>
    </>
  );
}
